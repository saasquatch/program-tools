import { useParent, useParentValue } from "@saasquatch/component-boilerplate";
import { useEffect, useState } from "@saasquatch/stencil-hooks";
import { SHOW_CODE_NAMESPACE, VERIFICATION_EMAIL_NAMESPACE } from "../keys";
import { useVerificationEmail } from "../useVerificationEmail";
import { WidgetCodeVerification } from "./sqm-code-verification";
import { WidgetCodeVerificationViewProps } from "./sqm-code-verification-view";

export function useWidgetCodeVerification(
  props: WidgetCodeVerification
): WidgetCodeVerificationViewProps {
  const [, setShowCode] = useParent(SHOW_CODE_NAMESPACE);
  const sentTo = useParentValue<string | undefined>(
    VERIFICATION_EMAIL_NAMESPACE
  );

  const [emailResent, setEmailResent] = useState(false);
  const [codeRef, setCodeRef] = useState<HTMLDivElement>(null);
  const [validationError, setValidationError] = useState(false);
  const [routing, setRouting] = useState(false);

  const {
    email,
    emailLoading,
    sendOnMount,
    send: [sendEmail, { loading: sendLoading }],
    verify: [verifyCode, { loading: verifyLoading }],
  } = useVerificationEmail(props.verificationType);

  useEffect(() => {
    if (!codeRef) return;

    const slInputs = codeRef.querySelectorAll("sl-input");
    const codeElements = Array.from(slInputs).map(
      (node) =>
        node.shadowRoot.querySelector(`input[name="code"]`) as HTMLInputElement
    );

    codeElements.forEach((element, idx) => {
      element.addEventListener("focus", (e) => {
        (e.target as HTMLInputElement).select();
      });
      element.addEventListener("keydown", (e: any) => {
        if (e.key === "Backspace" && e.target.value === "") {
          codeElements[Math.max(0, idx - 1)].focus();
        }
      });
      element.addEventListener("input", (e: any) => {
        const input = e.data;
        if (!input) return;
        if (idx === codeElements.length - 1) {
          e.target.value = input.slice(0, 1);
          return;
        }

        if (input.length > 1) {
          const rest = input.slice(1);
          e.target.value = input.slice(0, 1);
          codeElements[idx + 1].dispatchEvent(
            new InputEvent("input", {
              inputType: "insertFromPaste",
              data: rest,
            })
          );
        }
        codeElements[idx + 1].focus();
      });
    });
  }, [codeRef]);

  const reset = () => {
    setShowCode(false);
    setValidationError(false);
  };

  const resendEmail = async () => {
    if (await sendEmail()) setEmailResent(true);
  };

  const submitCode = async () => {
    const slInputs = codeRef.querySelectorAll("sl-input");
    const codeElements = Array.from(slInputs).map(
      (node) =>
        node.shadowRoot.querySelector(`input[name="code"]`) as HTMLInputElement
    );

    if (codeElements.find((el) => !el.value)) {
      setValidationError(true);
      return;
    }

    let code = "";
    codeElements.forEach((element) => {
      code = `${code}${element.value}`;
    });

    setValidationError(false);
    const res = await verifyCode(code);

    if (res) {
      // Keep this step (and its spinner) up until the parent has picked the next step
      setRouting(true);
      try {
        await props.onVerification(res.accessKey);
      } finally {
        setRouting(false);
      }
      reset();
    } else {
      setValidationError(true);
    }
  };

  useEffect(() => {
    if (sendOnMount) sendEmail();
  }, []);

  return {
    refs: {
      codeWrapperRef: setCodeRef,
    },
    states: {
      email: sentTo || email,
      emailResent,
      initialiseLoading: emailLoading,
      loading: sendLoading || verifyLoading || routing,
      verifyFailed: !!validationError,
    },
    callbacks: {
      resendEmail,
      submitCode,
    },
    text: props.getTextProps(),
  };
}
