Feature: Widget verification flow

  @motivating
  Scenario: sqm-widget-verification has a slot for a "verified" template
    Given the following html
      """
      <sqm-widget-verification>
      <template slot="verified">
      <generic-element></generic-element>
      </template>
      </sqm-widget-verification>
      """
    When the html is loaded
    Then the page displays the widget verification flow inside a non-dismissable sl-dialog
    And the dialog title is "Let's get you ready for rewards"
    When an email is successfully verified
    And the user has a reward where `reward.rewardedCash` is true and status is "AVAILABLE"
    Then the partner info modal step is displayed inside the same dialog
    When the partner info modal is completed successfully
    Then the html inside the "verified" template is displayed
    And the widget verification flow dialog is hidden

  @motivating @ui
  Scenario: Entering an email for verification
    Given a user viewing the verification flow
    Then they see the default sub-header text
      """
      Start by verifying your email. We’ll send you a code through our referral provider, impact.com.
      """
    And they see the default input label text "Email"
    And they see the default button text "Send code"

  @minutia
  Scenario: Invalid email error state
    Given a user viewing the email verification step
    When they enter an invalid email
    And click the submit button
    Then they see the default error text "Please enter a valid email" under the input

  @motivating
  Scenario: Submitting a valid email sends a 2FA code to the email
    Given enters a valid email
    When they click the submit button
    Then an email containing a 2FA is sent to the provided email address
    And the component displays the code verification step

  @motivating
  Scenario Outline: Successful code verification only shows the partner info modal step if the user has a cash reward that is not cancelled or expired
    Given a user on the code verification step
    And the user has a reward where `reward.rewardedCash` is <rewardedCash>
    And the reward has status <status>
    When they enter a valid 2FA code
    And they click "Verify"
    Then the <step> is shown

    Examples:
      | rewardedCash        | status    | step                                     |
      | true                | AVAILABLE | partner info modal step                  |
      | true                | PENDING   | partner info modal step                  |
      | true                | REDEEMED  | partner info modal step                  |
      | true                | CANCELLED | html inside the "verified" template slot |
      | true                | EXPIRED   | html inside the "verified" template slot |
      | false               | AVAILABLE | html inside the "verified" template slot |
      | N/A (user has none) | N/A       | html inside the "verified" template slot |

  @minutia
  Scenario: One qualifying cash reward is enough to show the partner info modal step
    Given a user has a reward where `reward.rewardedCash` is true and status is "CANCELLED"
    And they have another reward where `reward.rewardedCash` is true and status is "PENDING"
    When they successfully verify their email
    Then the partner info modal step is shown

  @minutia
  Scenario: Verification is not skipped if the user lookup fails when the widget loads
    Given a user whose email is already verified
    And they have a reward where `reward.rewardedCash` is true and status is "AVAILABLE"
    And the `checkUserVerification` request fails when the widget loads
    When the `sqm-widget-verification` component loads
    Then the email verification step is shown
    And the html inside the "verified" template slot is not displayed

  @minutia
  Scenario Outline: The partner info modal step is shown if the user lookup fails after verifying
    Given a user on the code verification step
    And they have <cashRewards>
    And the `checkUserVerification` request fails after they verify their code
    When they enter a valid 2FA code
    And they click "Verify"
    Then the partner info modal step is shown
    And the html inside the "verified" template slot is not displayed

    Examples:
      | cashRewards                                                            |
      | a reward where `reward.rewardedCash` is true and status is "AVAILABLE" |
      | no rewards where `reward.rewardedCash` is true                         |

  @minutia
  Scenario Outline: Submitting the partner info modal after a failed user lookup
    Given the partner info modal step is shown because the `checkUserVerification` request failed
    And the `getUserPartnerInfo` request <partnerInfoRequest>
    When they select a country and currency
    And they check the banking collection checkbox
    And they click "Submit"
    Then <result>

    Examples:
      | partnerInfoRequest | result                                                                         |
      | succeeds           | the html inside the "verified" template slot is displayed                      |
      | fails              | they see the default network error text "An error occurred. Please try again." |

  @motivating
  Scenario: Partner info modal step is displayed inside the widget verification dialog
    Given a user with a reward where `reward.rewardedCash` is true and status is "AVAILABLE"
    When they successfully verify their email
    Then the partner creation step is displayed inside the same widget verification dialog
    And the embedded `sqm-partner-info-modal` is rendered with the `inModal` prop
    And the dialog title remains "Let's get you ready for rewards"
    And the dialog cannot be dismissed by clicking the overlay or pressing Escape

  @motivating
  Scenario: Users who skip the partner info modal step can still set up payouts
    Given a user with no rewards where `reward.rewardedCash` is true
    When they successfully verify their email
    Then the widget verification dialog is hidden
    And the html inside the "verified" template slot is displayed
    And they can create their partner from step 1 of the tax-and-cash flow

  @motivating
  Scenario: Successful partner creation completes the verification flow
    Given the partner info modal step is displayed
    When the user successfully submits the partner info modal
    Then the widget verification dialog is hidden
    And the html inside the "verified" template slot is displayed

  @motivating
  Scenario Outline: Initial load skips ahead based on the user's verification, connection and cash reward status
    Given a user with `emailVerified` <emailVerified>
    And `impactConnection.connected` <connected>
    And the user has a reward where `reward.rewardedCash` is true with status <cashRewardStatus>
    When the `sqm-widget-verification` component loads
    Then the <step> is shown

    Examples:
      | emailVerified | connected | cashRewardStatus    | step                                         |
      | false         | false     | AVAILABLE           | email verification step                      |
      | true          | false     | AVAILABLE           | partner info modal step (email/code skipped) |
      | true          | false     | PENDING             | partner info modal step (email/code skipped) |
      | true          | false     | CANCELLED           | verified slot (entire flow skipped)          |
      | true          | false     | EXPIRED             | verified slot (entire flow skipped)          |
      | true          | false     | N/A (user has none) | verified slot (entire flow skipped)          |
      | true          | true      | AVAILABLE           | verified slot (entire flow skipped)          |
      | false         | true      | AVAILABLE           | email verification step                      |

  @motivating @ui
  Scenario: Code verification step
    Given a user on the code verification step
    Then they see the default sub-header text:
      """
      Enter the code sent to {email} from our referral provider, impact.com.
      """
    And the default button text: "Verify"
    And the default help text:
      """
      Didn't recieve your code? Resend Code
      """

  @motivating
  Scenario Outline: Entering an invalid or expired 2FA code
    Given a user has recieved the 2FA code "123456" via email
    But they enter the code <code> into the code input
    And it has been <time> after recieving the 2FA email
    When they click the submit button
    Then the following error is displayed
      """
      Please check your code and try again. If you’re still having trouble, try resending your code.
      """
    And the code inputs are highlighted in red

    Examples:
      | code   | time       |
      | 234567 |   1 minute |
      | 123456 | 30 minutes |
      | 234567 | 30 minutes |

  @motivating
  Scenario: Resending a 2FA code
    Given a user entered the email "test@example.com"
    And the 2FA code in the email is "123456"
    And they are now on the code verification step
    When they click "Resend Code"
    Then a new 2FA email is sent to "test@example.com"
    And the new 2FA code is not "123456"
    And a success banner with the following default text is displayed
      """
      Another code has been sent to {email}
      """

  @minutia
  Scenario: Entering a previous 2FA code gives an invalid error
    Given a user entered the email "test@example.com"
    And the 2FA code in the email is "123456"
    And they are now on the code verification step
    And they click "Resend Code"
    And a new email is sent to "test@example.com"
    And the new 2FA code is "234567"
    When they enter the "123456" into the code input
    And they click the submit button
    Then an invalid code error is displayed

  @minutia
  Scenario: `sqm-widget-verification` displays a loading state initially
    Given "sqm-widget-verification" is included in the page's html
    When the component loads
    Then a spinner loading state is shown

  @motivating
  Scenario Outline: Email verification is only required if they have not already verified their email
    Given a user with participant email "asdf@example.com"
    And their email <mayBeVerified>
    When the "sqm-widget-verification" component loads
    Then the <UI> is shown

    Examples:
      | mayBeVerified   | UI                      |
      | is verified     | enabled slot            |
      | is not verified | email verification flow |

  @motivating
  Scenario: sqm-widget-verification editor states
    Given html is loaded into a raisins editor
    And the html includes "<sqm-widget-verification></sqm-widget-verification>"
    When "sqm-widget-verification" is selected in the editor
    Then the following states are displayed
      | state                  |
      | Step 1: Enter email    |
      | Step 2: Enter code     |
      | Step 3: Create Partner |
    When "Step 1: Enter email" is selected
    Then "sqm-widget-verification" displays the email verification flow
    When "Step 2: Enter code" is selected
    Then "sqm-widget-verification" displays the 2FA verification flow
    When "Step 3: Create Partner" is selected
    Then "sqm-widget-verification" displays the embedded `sqm-partner-info-modal`

  @motivating
  Scenario: sqm-widget-verification-controller editor states
    Given html is loaded into a raisins editor
    And the html includes "<sqm-widget-verification-controller></sqm-widget-verification-controller>"
    When "sqm-widget-verification-controller" is selected in the editor
    Then the following states are displayed
      | state        |
      | Verified     |
      | Not Verified |
    When "Verified" is selected
    Then "sqm-widget-verification-controller" displays whatever is slotted in the template slot "verified"
    When "Not Verified" is selected
    Then "sqm-widget-verification-controller" displays whatever is slotted in the template slot "not-verified"
