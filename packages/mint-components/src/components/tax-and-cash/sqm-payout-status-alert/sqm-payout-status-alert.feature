@author:andy @owner:andy
Feature: Cash payout status widget alert

  Background: A user sees alert status banners in the widget related to their tax form status
    Given they are viewing the widget

  @motivating
  Scenario: User has not completed payout and tax form
    Given they have impactConnection as one of the following
      | impactConnection                         |
      | null                                     |
      | { publisher: null }                      |
      | { connected: false, publisher: null }    |
      | { connected: false, publisher: { ... } } |
      | { publisher: { payoutsAccount: null }}   |
    Then a blue info banner appears with a header:
      """
      Payout and tax information required
      """
    And description
      """
      Submit your banking details and tax documents to receive your rewards.
      """
    And the alert contains a button with text
      """
      Payouts & Tax Settings
      """
    When they click the button
    Then the page will scroll to the payouts and tax form

  @motivating
  Scenario: User completes form and payout information required alert disappears
    Given they have impactConnection as one of the following
      | impactConnection                                                    |
      | { connected: true, publisher: { payoutsAccount: { hold: false } } } |
    And they have completed the payout and tax form flow
    Then the "Payout and tax information required" alert disappears
    And a button appears in the big stat with text:
      """
      Payout & Tax Settings
      """

  @motivating
  Scenario: User has not verified their identity
    Given they have impactConnection as one of the following
      | impactConnection                                                                                      |
      | { connected: true, publisher: { payoutsAccount: { hold: true, holdReasons: [IDV_CHECK_REQUIRED] } } } |
    And they have completed the payout and tax form flow
    Then a yellow warning banner appears with a header:
      """
      Verify your identity
      """
    And description
      """
      Complete your verification to start receiving your cash rewards. It should only take a few minutes verify.
      """
    And the alert contains a button with text
      """
      Start Verification
      """
    When they click the button
    Then a modal opens with an iframe to verify their identity

  @minutia
  Scenario Outline: Alert displays the current state of the verification process
    Given a user has <holdReason> included in their holdReasons
    And they complete the payout and tax form flow
    Then a <color> banner appears
    And the alert has <buttons>
    And the alert has heading <heading>
    And the alert has description <description>

    Examples:
      | holdReason                  | color  | buttons                                      | heading                                               | description                                                                                                                                                                                                                                                                                                |
      | IDV_CHECK_REQUIRED_INTERNAL | yellow | N/A                                          | Identity verification in progress                     | Identity verification submission has been received. Our system is currently performing additional checks and analyzing the results. You will be updated shortly. If you don't hear from us contact our support team.                                                                                       |
      | IDV_CHECK_REVIEW_INTERNAL   | yellow | N/A                                          | Identity verification under review                    | Identity verification requires further review due to a potential error. Our team is reviewing the information and will update you shortly. If you don't hear from us contact our support team.                                                                                                             |
      | IDV_CHECK_FAILED_INTERNAL   | red    | N/A                                          | Identity verification unsuccessful                    | Identity verification has failed. Our team is reviewing the report and will contact you with further information. If you don't hear from us contact our support team.                                                                                                                                      |
      | PAYMENT_HOLD_ON_CHANGE      | yellow | N/A                                          | We are reviewing your new payout settings             | Your payout is temporarily on hold while we review your new payment information, this process is usually resolved within 48 hours.                                                                                                                                                                         |
      | BENEFICIARY_NAME_INVALID    | yellow | Edit payout information, Submit new tax form | Your payment information does not match your tax form | The account holder (beneficiary) name in your payment information does not match what was submitted in your tax form. Please review and update your payment information or tax form so that they match exactly and do not include any invalid characters. Your payouts are on hold until this is resolved. |
      | BENEFICIARY_NAME_MISMATCH   | yellow | Edit payout information, Submit new tax form | Your payment information does not match your tax form | The account holder (beneficiary) name in your payment information does not match what was submitted in your tax form. Please review and update your payment information or tax form so that they match exactly and do not include any invalid characters. Your payouts are on hold until this is resolved. |
      | BANK_TAX_NAME_MISMATCH      | yellow | Edit payout information, Submit new tax form | Your payment information does not match your tax form | The bank account (beneficiary) name in your payment information does not match what was submitted in your tax form. Please review and update your payment information or tax form so that they match exactly and do not include any invalid characters. Your payouts are on hold until this is resolved.   |
      | WITHDRAWAL_SETTINGS_INVALID | yellow | Edit payout information                      | Your payment information includes invalid characters  | There are invalid characters in your payment information. Please review your information and make sure it is correct with no invalid characters. Your payouts are on hold until this is resolved.                                                                                                          |
      | PAYMENT_RETURNED            | red    | Edit payout information                      | Payout unsuccessful                                   | Our recent payment attempt for your earnings was unsuccessful. Please review your payment information and make sure it is correct.                                                                                                                                                                         |

  @motivating
  Scenario Outline: Partners who did not sign up through the brand are sent to impact.com to fix their payment information
    # Only branded signups can edit their payment information in the widget
    Given a user whose publisher has brandedSignup false
    And a user has <holdReason> included in their holdReasons
    And they complete the payout and tax form flow
    Then a <color> banner appears
    And the alert has <buttons>
    And the alert has heading <heading>
    And the alert has description <description>
    When they click "Edit payout information"
    Then app.impact.com opens in a new tab

    Examples:
      | holdReason                  | color  | buttons                                      | heading                                              | description                                                                                                                                                                                                                   |
      | BENEFICIARY_NAME_INVALID    | yellow | Edit payout information, Submit new tax form | Account holder name contains invalid characters      | The account holder name in your payment information contains characters we can't accept. Go to impact.com to update it so it is valid and matches the name on your tax form. Your payouts are on hold until this is resolved. |
      | BENEFICIARY_NAME_MISMATCH   | yellow | Edit payout information, Submit new tax form | Account holder name doesn't match your tax form      | The account holder name in your payment information doesn't match the name on your tax form. Go to impact.com to update one or both so the names match exactly. Your payouts are on hold until this is resolved.              |
      | BANK_TAX_NAME_MISMATCH      | yellow | Edit payout information, Submit new tax form | Bank account name doesn't match your tax form        | The name on your bank account doesn't match the name on your tax form. Go to impact.com to update your payment information or your tax form so the two names match exactly. Your payouts are on hold until this is resolved.  |
      | WITHDRAWAL_SETTINGS_INVALID | yellow | Edit payout information                      | Payment information is incomplete or contains errors | Some required details in your payment information are missing or contain invalid characters. Go to impact.com to review and complete your information. Your payouts are on hold until this is resolved.                       |
      | PAYMENT_RETURNED            | red    | Edit payout information                      | Payout unsuccessful                                  | Your most recent payment for your earnings was returned. Go to impact.com to check that your payment information is correct and up to date.                                                                                   |

  @motivating
  Scenario: Alert explains a balance under the payout minimum
    Given a participant with a payment threshold of "50.00" and a currency of "USD"
    And a payout balance of "10.00"
    When they complete the payout and tax form flow
    Then a blue banner appears
    And the alert has heading "Your balance is under the minimum payout"
    And the alert has description "Your total balance is under USD50.00, the minimum required for payout."

  @minutia
  Scenario Outline: The payment threshold applies on either payout schedule
    Given a participant on a <payoutSchedule> payout schedule
    And a payment threshold of "50.00"
    And a payout balance of "10.00"
    When they complete the payout and tax form flow
    Then the alert has heading "Your balance is under the minimum payout"

    Examples:
      | payoutSchedule    |
      | BALANCE_THRESHOLD |
      | FIXED_DAY         |

  @minutia
  Scenario Outline: A balance under the payout minimum takes priority over the 48 hour payment hold
    Given a participant with <holdReason> included in their holdReasons
    And their payout balance is under their payment threshold
    When they complete the payout and tax form flow
    Then the alert has heading <heading>

    Examples:
      | holdReason               | heading                                               |
      | PAYMENT_HOLD_ON_CHANGE   | Your balance is under the minimum payout              |
      | BENEFICIARY_NAME_INVALID | Your payment information does not match your tax form |
      | IDV_CHECK_REQUIRED       | Verify your identity                                  |

  @motivating
  Scenario Outline: Alert displays when a user has gone over the tax limit and we require one to pay them out on the "" tax setting
    Given a brand on the <type> tax setting
    And a participant that selected US as their payout country
    And USD as their payout currency
    When they pass the $600 reward limit within a tax year
    And the "NO_W9_DOCUMENT" QTP status gets added to their account
    And they receive "W9" as their required tax form
    Then they <maySee> a yellow banner
    And it has heading "Your next payout is on hold"
    And it has description "You have surpassed the $2000 threshold requiring a W9 form or have multiple accounts with impact.com. To remove the hold, please submit your W9 form."
    When they click the "Submit W9" button
    #Ideally this would actually just open the tax form for them to complete, if its not a technical nightmare lets try to do it
    Then the page scrolls/redirects to the payouts and tax form

    Examples:
      | type | maySee    |
      |    5 | see       |
      |    4 | don't see |

  @motivating
  Scenario: User has general hold reasons
    Given they have impactConnection as one of the following
      | impactConnection                                                   |
      | { connected: true, publisher: { payoutsAccount: { hold: true } } } |
    And hold reasons don't include any of the following
      | holdReason                  |
      | IDV_CHECK_REQUIRED          |
      | IDV_CHECK_REQUIRED_INTERNAL |
      | IDV_CHECK_REVIEW_INTERNAL   |
      | IDV_CHECK_FAILED_INTERNAL   |
      | NO_W9_DOCUMENT              |
    And they have completed the payout and tax form flow
    Then a yellow warning banner appears with a header:
      """
      Your payouts and account are on hold
      """
    And description
      """
      Please check your inbox for an email from our referral provider, impact.com. It contains details on how to resolve this issue. If you need further assistance, feel free to reach out to {support email}.
      """

  @minutia
  Scenario: The banner refreshes it's state as the user goes through the tax form
    Given a user filling out the tax form
    When they fill in a form
    And click to submit
    Then a "sqm:tax-form-updated" custom event is fired
    And the banner refreshes

  @minutia
  Scenario Outline: The NEW_PAYEE_REVIEW banner is only shown while the partner has a balance
    # impact.com only starts a new payee review during a payout attempt, so a balance means the review is live
    Given a user has "NEW_PAYEE_REVIEW" included in their holdReasons
    And the user does not have other holdReasons
    And a payment threshold of "50.00"
    And a payout balance of <balance>
    Then the payout alert banner <isShown>

    Examples:
      | balance | isShown                                                                                                   |
      | "60.00" | is shown with heading "Your account is under review"                                                      |
      | "10.00" | is shown with heading "Your account is under review" alongside "Your balance is under the minimum payout" |
      | "0.00"  | is not shown                                                                                              |
