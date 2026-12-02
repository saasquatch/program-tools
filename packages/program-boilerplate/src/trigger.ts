import { boilerplateLogger } from "./logger.ts";
import Transaction from "./transaction.ts";
import type {
  Program,
  ProgramIntrospectionBody,
  ProgramTriggerBody,
  ProgramTriggerResult,
  ProgramValidationBody,
  ProgramVariableSchemaRequestBody,
  ValidationResult,
} from "./types/rpc.ts";

/**
 * Logs an error thrown by a program handler and builds the response body.
 * The stack trace is logged but never returned to the caller.
 */
function handleTriggerError(
  triggerType: string,
  e: unknown,
): { error: string; message?: string } {
  const stack =
    typeof e === "object" && e !== null && "stack" in e ? e.stack : undefined;

  let message: string | undefined;
  if (typeof e === "string") {
    message = e;
  } else if (
    typeof e === "object" &&
    e !== null &&
    "message" in e &&
    typeof e.message === "string"
  ) {
    message = e.message;
  }

  const errorMes = {
    error: `An error occurred in a webtask (${triggerType})`,
    message,
  };

  boilerplateLogger().error({
    message: errorMes.error,
    ["error.message"]: message,
    ["error.stack"]: stack,
  });

  return errorMes;
}

/**
 * Triggers the program and returns the result (JSON + HTTP code)
 *
 * @param {Object} body The trigger body
 * @param {Program?} program The program trigger handlers
 *
 * @return {ProgramTriggerResult} The program trigger result
 *
 * @example
 * Example return object:
 * {
 *   json: { "example": "json" },
 *   code: 200
 * }
 */
export function triggerProgram(
  body:
    | ProgramTriggerBody
    | ProgramIntrospectionBody
    | ProgramValidationBody
    | ProgramVariableSchemaRequestBody,
  program: Program = {},
): ProgramTriggerResult {
  // FIXME: all these oxlint warnings are real issues, we should technically
  // have proper validation here
  switch (body.messageType || "PROGRAM_TRIGGER") {
    case "PROGRAM_INTROSPECTION":
      return handleProgramIntrospection(
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        body as ProgramIntrospectionBody,
        program,
      );
    case "PROGRAM_TRIGGER":
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      return handleProgramTrigger(body as ProgramTriggerBody, program);
    // Make modifications to template based on rules here if necessary.
    case "PROGRAM_VALIDATION":
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      return handleProgramValidation(body as ProgramValidationBody, program);
    case "PROGRAM_TRIGGER_VARIABLES_SCHEMA_REQUEST":
      return handleProgramVariableSchemaRequest(
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        body as ProgramVariableSchemaRequestBody,
        program,
      );
    default:
      const message = `Unrecognized messageType ${body.messageType}`;
      boilerplateLogger().warn(message);
      return {
        json: { message },
        code: 501,
      };
  }
}

/**
 * Trigger the program for the default cases
 *
 * @param {ProgramTriggerBody} body The JSON body from the backend
 * @param {Program} program The program to trigger
 *
 * @return {ProgramTriggerResult} The result from the program
 */
function handleProgramTrigger(
  body: ProgramTriggerBody,
  program: Program,
): ProgramTriggerResult {
  const transaction = new Transaction({ body });

  const triggerType = body.activeTrigger.type;
  // triggerType comes from the request body, so only call the program's own
  // handlers and never anything inherited from Object.prototype
  const handleTrigger = Object.hasOwn(program, triggerType)
    ? program[triggerType]
    : undefined;

  try {
    if (typeof handleTrigger === "function") {
      handleTrigger(transaction);
    }

    return {
      json: transaction.toJson(),
      code: 200,
    };
  } catch (e) {
    const errorMes = handleTriggerError(triggerType, e);
    return { json: errorMes, code: 500 };
  }
}

/**
 * Trigger the program for the introspection case
 *
 * @param {ProgramTriggerBody} body The JSON body from the backend
 * @param {Program} program The program to trigger
 *
 * @return {ProgramTriggerResult} The result from the program
 */
function handleProgramIntrospection(
  body: ProgramIntrospectionBody,
  program: Program,
): ProgramTriggerResult {
  const template = body.template;
  const rules = body.program.rules;
  const bodyProgram = body.program;
  const tenant = body.tenant;

  // Make modifications to template based on rules here if necessary.
  const handleIntrospection = program["PROGRAM_INTROSPECTION"];
  try {
    const newTemplate =
      (handleIntrospection &&
        handleIntrospection(template, rules, bodyProgram, tenant)) ||
      template;

    return {
      json: newTemplate,
      code: 200,
    };
  } catch (e) {
    const errorMes = handleTriggerError(body.messageType, e);
    return { json: errorMes, code: 500 };
  }
}

/**
 * Trigger the program for the validation case
 *
 * @param {ProgramTriggerBody} body The JSON body from the backend
 * @param {Program} program The program to trigger
 *
 * @return {ProgramTriggerResult} The result from the program
 */
function handleProgramValidation(
  body: ProgramValidationBody,
  program: Program,
): ProgramTriggerResult {
  const results: ValidationResult[] = [];

  try {
    body.validationRequests.forEach((r) => {
      const validationHandlers = program["PROGRAM_VALIDATION"];
      // r.key comes from the request body, so only call the program's own
      // handlers and never anything inherited from Object.prototype
      const requirementHandler =
        validationHandlers && Object.hasOwn(validationHandlers, r.key)
          ? validationHandlers[r.key]
          : undefined;

      if (typeof requirementHandler === "function") {
        results.push({
          key: r.key,
          results: requirementHandler(r.queryResult, body.program, body.time),
        });
      }
    });
  } catch (e) {
    const errorMes = handleTriggerError(body.messageType, e);
    return { json: errorMes, code: 500 };
  }

  return {
    json: { validationResults: results },
    code: 200,
  };
}

function handleProgramVariableSchemaRequest(
  body: ProgramVariableSchemaRequestBody,
  program: Program,
): ProgramTriggerResult {
  const schema = body.schema;
  const scheduleKey = body.scheduleKey;
  const triggerType = body.triggerType;
  const handleSchemaRequest =
    program["PROGRAM_TRIGGER_VARIABLES_SCHEMA_REQUEST"];
  if (!handleSchemaRequest) {
    return {
      json: {},
      code: 204,
    };
  } else {
    let newSchema;
    try {
      newSchema = handleSchemaRequest(schema, triggerType, scheduleKey);
    } catch (e) {
      handleTriggerError(body.messageType, e);
    }

    if (!newSchema) {
      return {
        json: {},
        code: 204,
      };
    }
    return {
      json: {
        schema: newSchema,
      },
      code: 200,
    };
  }
}
