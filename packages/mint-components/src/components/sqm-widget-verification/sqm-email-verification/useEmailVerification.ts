import {
  useMutation,
  useParent,
  useUserIdentity,
} from "@saasquatch/component-boilerplate";
import { useState } from "@saasquatch/universal-hooks";
import { gql } from "graphql-request";
import { SHOW_CODE_NAMESPACE, VERIFICATION_EMAIL_NAMESPACE } from "../keys";
import { WidgetEmailVerification } from "./sqm-email-verification";
import { WidgetEmailVerificationViewProps } from "./sqm-email-verification-view";
import { useVerificationEmail } from "../useVerificationEmail";

export const UpsertUserEmailMutation = gql`
  mutation upsertUser($userInput: UserInput!) {
    upsertUser(userInput: $userInput) {
      id
      accountId
      email
    }
  }
`;

export function useUpsertUserEmail() {
  const user = useUserIdentity();
  const [request, { loading: loading, data, errors }] = useMutation(
    UpsertUserEmailMutation,
  );

  const upsertUserEmail = async (email: string) => {
    try {
      const result = await request({
        userInput: {
          id: user.id,
          accountId: user.accountId,
          email,
        },
      });
      if (result instanceof Error || !result) throw new Error();

      return result;
    } catch (e) {
      console.error("Could not set email on user", e);
      return undefined;
    }
  };

  return [
    upsertUserEmail,
    {
      loading,
      data,
      errors,
    },
  ] as const;
}

const emailRegex =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export function useWidgetEmailVerification(
  props: WidgetEmailVerification,
): WidgetEmailVerificationViewProps {
  const [, setShowCode] = useParent<boolean>(SHOW_CODE_NAMESPACE);
  const [, setSentTo] = useParent<string>(VERIFICATION_EMAIL_NAMESPACE);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const [sendCodeError, setSendCodeError] = useState(false);

  const {
    email,
    emailLoading,
    emailLoaded,
    send: [sendEmail],
  } = useVerificationEmail("participantEmail");
  const [upsertUserEmail] = useUpsertUserEmail();

  // Only users without an email type one in; it's saved before the code is sent
  const saveTypedEmail = async (e: any) => {
    const typed = e.detail?.formData?.get("email")?.toString() ?? "";
    if (!emailRegex.test(typed)) return undefined;
    const result = await upsertUserEmail(typed);
    return result?.upsertUser?.email;
  };

  const submitEmail = async (e: any) => {
    e.preventDefault();
    setError(false);
    setSendCodeError(false);
    // Never upsert over an email we failed to look up
    if (!emailLoaded) return setSendCodeError(true);

    setSubmitting(true);
    try {
      const toAddress = email || (await saveTypedEmail(e));
      if (!toAddress) return setError(true);
      if (!(await sendEmail())) return setSendCodeError(true);

      setSentTo(toAddress);
      setShowCode(true);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    callbacks: {
      submitEmail,
    },
    states: {
      loading: submitting,
      initialLoading: emailLoading,
      error,
      email,
      sendCodeError,
    },
    text: props.getTextProps(),
  };
}
