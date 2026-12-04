import {
  useMutation,
  useQuery,
  useUserIdentity,
} from "@saasquatch/component-boilerplate";
import { gql } from "graphql-request";

/**
 * participantEmail: verifies the participant's own email (sets `emailVerified`).
 * impactPublisher2FA: proves a connected partner owns their Impact email and returns a one-time access key.
 */
export type VerificationType = "participantEmail" | "impactPublisher2FA";

type VerificationStrategy = {
  emailQuery: string;
  readEmail: (viewer: any) => string | null | undefined;
  sendMutation: string;
  wasSent: (res: any) => boolean;
  verifyMutation: string;
  readVerified: (res: any) => { accessKey?: string } | undefined;
  // The widget's email step sends the first code; standalone 2FA has no such step
  sendOnMount: boolean;
};

const strategies: Record<VerificationType, VerificationStrategy> = {
  participantEmail: {
    emailQuery: gql`
      query participantVerificationEmail {
        viewer {
          ... on User {
            email
          }
        }
      }
    `,
    readEmail: (viewer) => viewer?.email,
    sendMutation: gql`
      mutation requestUserEmailVerification($user: UserIdInput!) {
        requestUserEmailVerification(user: $user) {
          success
        }
      }
    `,
    wasSent: (res) => !!res?.requestUserEmailVerification?.success,
    verifyMutation: gql`
      mutation verifyUserEmail($user: UserIdInput!, $code: String!) {
        verifyUserEmail(user: $user, code: $code) {
          id
        }
      }
    `,
    readVerified: (res) => (res?.verifyUserEmail ? {} : undefined),
    sendOnMount: false,
  },
  impactPublisher2FA: {
    emailQuery: gql`
      query impactPublisherVerificationEmail {
        viewer {
          ... on User {
            impactConnection {
              user {
                email
              }
            }
          }
        }
      }
    `,
    readEmail: (viewer) => viewer?.impactConnection?.user?.email,
    sendMutation: gql`
      mutation requestImpactPublisherEmail2FA($user: UserIdInput!) {
        requestImpactPublisherEmail2FA(user: $user) {
          success
        }
      }
    `,
    wasSent: (res) => !!res?.requestImpactPublisherEmail2FA?.success,
    verifyMutation: gql`
      mutation submitImpactPublisherEmail2FACode(
        $user: UserIdInput!
        $code: String!
      ) {
        submitImpactPublisherEmail2FACode(user: $user, code: $code) {
          accessKey
        }
      }
    `,
    readVerified: (res) => {
      const accessKey = res?.submitImpactPublisherEmail2FACode?.accessKey;
      return accessKey ? { accessKey } : undefined;
    },
    sendOnMount: true,
  },
};

export function useVerificationEmail(type: VerificationType) {
  const strategy = strategies[type];
  const identity = useUserIdentity();
  const userInput = () => ({
    id: identity?.id,
    accountId: identity?.accountId,
  });

  const { data, loading: emailLoading } = useQuery(strategy.emailQuery, {});
  const [sendMutation, sendState] = useMutation(strategy.sendMutation);
  const [verifyMutation, verifyState] = useMutation(strategy.verifyMutation);

  const send = async (): Promise<boolean> => {
    const res = await sendMutation({ user: userInput() });
    return !(res instanceof Error) && strategy.wasSent(res);
  };

  const verify = async (code: string) => {
    const res = await verifyMutation({ user: userInput(), code });
    return res instanceof Error ? undefined : strategy.readVerified(res);
  };

  return {
    email: strategy.readEmail(data?.viewer) ?? null,
    emailLoading,
    // Distinguishes "has no email" from "couldn't look it up"
    emailLoaded: !!data?.viewer,
    sendOnMount: strategy.sendOnMount,
    send: [send, sendState] as const,
    verify: [verify, verifyState] as const,
  };
}
