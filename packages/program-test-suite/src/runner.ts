import { readFileSync } from "node:fs";
import { glob } from "node:fs/promises";
import { describe, it } from "node:test";
import {
  AstBuilder,
  compile,
  GherkinClassicTokenMatcher,
  Parser,
} from "@cucumber/gherkin";
import { IdGenerator, type PickleStep } from "@cucumber/messages";
import { findMatches, type StepMatch } from "./registry.ts";
import { getWorld } from "./world.ts";

/**
 * Minimal DataTable helper. Steps that receive a data-table argument get this
 * object, which currently only supports `.hashes()` (list of rows keyed by the
 * header row) since that is all the built-in steps need.
 */
export class DataTable<
  T extends Record<string, string> = Record<string, string>,
> {
  private readonly rows: T[];

  constructor(rows: T[]) {
    this.rows = rows;
  }

  hashes(): T[] {
    return this.rows;
  }
}

function stepArgument(argument: any): unknown[] {
  if (!argument) {
    return [];
  }
  if (argument.docString) {
    return [argument.docString.content];
  }
  if (argument.dataTable) {
    const rows: string[][] = argument.dataTable.rows.map((r: any) =>
      r.cells.map((c: any) => c.value),
    );
    const [header, ...body] = rows;
    const tableRows = header
      ? body.map((row) =>
          Object.fromEntries(header.map((h, i) => [h, row[i] ?? ""])),
        )
      : [];
    return [new DataTable(tableRows)];
  }
  return [];
}

async function loadFeatures(featurePath: string) {
  const uuidFn = IdGenerator.uuid();
  const parser = new Parser(
    new AstBuilder(uuidFn),
    new GherkinClassicTokenMatcher(),
  );
  const paths: string[] = [];
  for await (const entry of glob(`${featurePath}/**/*.feature`)) {
    paths.push(entry);
  }
  paths.sort();
  if (paths.length === 0) {
    throw new Error(`No feature files found at path "${featurePath}"`);
  }

  return paths.map((uri) => {
    const gherkinDoc = parser.parse(readFileSync(uri, "utf8"));
    const pickles = compile(gherkinDoc, uri, uuidFn);
    return { uri, gherkinDoc, pickles };
  });
}

function printState() {
  const state = getWorld().state;

  return JSON.stringify(
    {
      ...state,
      current: { ...state.current, template: "REMOVED FOR CLARITY" },
    },
    null,
    2,
  );
}

export interface RunProgramTestsOptions {
  program: import("@saasquatch/program-boilerplate").types.rpc.Program;
  featurePath: string;
  schema: string | object;
  templateFile: string;
  rulesFile: string;
  featureFilterTags?: string[];
}

export async function runProgramTests(opts: RunProgramTestsOptions) {
  // Silence the program-boilerplate logger during tests unless the consumer has
  // already set a level. "emerg" is the quietest level the logger accepts.
  process.env["PROGRAM_LOG_LEVEL"] ??= "emerg";

  const liveUrl = process.env["SSQT_TEST_SUITE_LIVE_URL"];
  if (liveUrl) {
    console.info(
      `Running program test suite against live program at ${liveUrl}`,
    );
  }

  // Import the built-in steps for their side effect (registration). Consumers
  // are expected to import their own custom step modules before calling this
  // function.
  await import("./steps/index.ts");

  const features = await loadFeatures(opts.featurePath);
  const filterTags = opts.featureFilterTags ?? [];

  for (const { gherkinDoc, pickles } of features) {
    const feature = gherkinDoc.feature;
    if (!feature) {
      continue;
    }

    const featureTags = (feature.tags ?? []).map((t) => t.name);
    if (
      filterTags.length &&
      !filterTags.every((t) => featureTags.includes(t))
    ) {
      continue;
    }

    void describe(feature.name, () => {
      for (const pickle of pickles) {
        const tags = pickle.tags?.map((t) => t.name) ?? [];
        const isDebug = tags.includes("@debug");

        void it(pickle.name, async () => {
          // The world is shared by every suite in the process, so apply this
          // suite's program and defaults instead of whichever suite was
          // registered last.
          getWorld().setProgram(opts.program);
          getWorld().loadDefaults(
            opts.templateFile,
            opts.schema,
            opts.rulesFile,
          );
          getWorld().reset();
          if (isDebug) {
            console.debug(
              `===== State before "${pickle.name}" =====\n${printState()}`,
            );
          }

          const steps: [PickleStep, StepMatch][] = [];
          const stepErrors: Error[] = [];

          for (const step of pickle.steps ?? []) {
            const matches = findMatches(step.text);

            if (matches.length === 0) {
              stepErrors.push(
                new Error(`No step definition matches: "${step.text}"`),
              );
            } else if (matches.length > 1) {
              stepErrors.push(
                new Error(`Multiple step definitions match: "${step.text}"`),
              );
            } else {
              steps.push([step, matches[0]]);
            }
          }

          if (stepErrors.length > 0) {
            throw new Error(
              `Step failed with errors:\n  ${stepErrors.map((e) => e.message).join("\n  ")}`,
            );
          }

          try {
            for (const [step, match] of steps) {
              await match.handler(
                ...match.args,
                ...stepArgument(step.argument),
              );
            }
          } finally {
            if (isDebug) {
              console.debug(
                `===== State after "${pickle.name}" =====\n${printState()}`,
              );
            }
          }
        });
      }
    });
  }
}
