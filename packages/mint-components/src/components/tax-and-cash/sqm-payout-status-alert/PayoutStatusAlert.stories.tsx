import { h } from "@stencil/core";

export default {
  title: "Components/Payout Status Alert",
};

const defaultProps = {
  error: false,
  status: "INFORMATION_REQUIRED" as const,
  loading: false,
  veriffLoading: false,
};

export const InformationRequired = () => (
  <sqm-payout-status-alert
    demoData={{ states: defaultProps }}
  ></sqm-payout-status-alert>
);

export const VerifyIdentity = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, status: "VERIFICATION:REQUIRED" } }}
  ></sqm-payout-status-alert>
);

export const VerifyIdentityRequiredInternal = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, status: "VERIFICATION:INTERNAL" } }}
  ></sqm-payout-status-alert>
);

export const VerifyIdentityReviewInternal = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        status: "VERIFICATION:REVIEW",
      },
    }}
  ></sqm-payout-status-alert>
);

export const VerifyIdentityFailedInternal = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, status: "VERIFICATION:FAILED" } }}
  ></sqm-payout-status-alert>
);

export const W9ThresholdReached = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        enforceUsTaxComplianceOption: "CASH_ONLY_DEFER_W9",
        status: "OVER_W9_THRESHOLD",
      },
    }}
  ></sqm-payout-status-alert>
);

export const Hold = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, status: "HOLD" } }}
  ></sqm-payout-status-alert>
);

export const Loading = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, loading: true } }}
  ></sqm-payout-status-alert>
);

export const Error = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, error: true } }}
  ></sqm-payout-status-alert>
);

export const NewPayeeReview = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, status: "NEW_PAYEE_REVIEW" } }}
  ></sqm-payout-status-alert>
);

export const PaymentHoldOnChange = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, status: "PAYMENT_HOLD_ON_CHANGE" } }}
  ></sqm-payout-status-alert>
);

export const BalanceUnderThreshold = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        status: "DONE",
        belowPayoutThreshold: true,
        minPayoutAmount: "USD50.00",
      },
    }}
  ></sqm-payout-status-alert>
);

export const BalanceUnderThresholdWithHold = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        status: "NEW_PAYEE_REVIEW",
        belowPayoutThreshold: true,
        minPayoutAmount: "USD50.00",
      },
    }}
  ></sqm-payout-status-alert>
);

export const BeneficiaryNameInvalid = () => (
  <sqm-payout-status-alert
    demoData={{
      states: { ...defaultProps, status: "BENEFICIARY_NAME_INVALID" },
    }}
  ></sqm-payout-status-alert>
);

export const BeneficiaryNameMismatch = () => (
  <sqm-payout-status-alert
    demoData={{
      states: { ...defaultProps, status: "BENEFICIARY_NAME_MISMATCH" },
    }}
  ></sqm-payout-status-alert>
);

export const BankTaxNameMismatch = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, status: "BANK_TAX_NAME_MISMATCH" } }}
  ></sqm-payout-status-alert>
);

export const WithdrawalSettingsInvalid = () => (
  <sqm-payout-status-alert
    demoData={{
      states: { ...defaultProps, status: "WITHDRAWAL_SETTINGS_INVALID" },
    }}
  ></sqm-payout-status-alert>
);

export const PaymentReturned = () => (
  <sqm-payout-status-alert
    demoData={{ states: { ...defaultProps, status: "PAYMENT_RETURNED" } }}
  ></sqm-payout-status-alert>
);

export const BeneficiaryNameInvalidNonBranded = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        status: "BENEFICIARY_NAME_INVALID",
        canEditPayoutInfo: false,
      },
    }}
  ></sqm-payout-status-alert>
);

export const BeneficiaryNameMismatchNonBranded = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        status: "BENEFICIARY_NAME_MISMATCH",
        canEditPayoutInfo: false,
      },
    }}
  ></sqm-payout-status-alert>
);

export const BankTaxNameMismatchNonBranded = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        status: "BANK_TAX_NAME_MISMATCH",
        canEditPayoutInfo: false,
      },
    }}
  ></sqm-payout-status-alert>
);

export const WithdrawalSettingsInvalidNonBranded = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        status: "WITHDRAWAL_SETTINGS_INVALID",
        canEditPayoutInfo: false,
      },
    }}
  ></sqm-payout-status-alert>
);

export const PaymentReturnedNonBranded = () => (
  <sqm-payout-status-alert
    demoData={{
      states: {
        ...defaultProps,
        status: "PAYMENT_RETURNED",
        canEditPayoutInfo: false,
      },
    }}
  ></sqm-payout-status-alert>
);
