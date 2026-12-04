@author:andy @owner:andy
Feature: Cash payout code verification widget

  Background: User is on the Cash payouts setting page and sent a code to their email
    Given they are on the Cash payouts setting page

  @minutia
  Scenario Outline: Codes can be copy-pasted into the code input
    Given <code> is on the user's clipboard
    When they paste into the first input
    Then <result> is auto-filled into all code inputs
    And only one character/digit is in each input

    Examples:
      | code    | result |
      |  123456 | 123456 |
      | 1234567 | 123456 |

  @minutia
  Scenario Outline: Focus shifts to the next code input after typing
    Given a user is focused on input <previous>
    When they type any character
    Then the character is filled in the input
    And the cursor focus changes to input <next>
    When they are focussed on input <next>
    And the input is clear
    And they click "Backspace"
    Then the cursor focusses on the input <previous>

    Examples:
      | number | next |
      |      1 |    2 |
      |      2 |    3 |
      |      3 |    4 |
      |      4 |    5 |
      |      5 |    6 |

  @minutia
  Scenario: Clicking a code input highlights its contents
    Given a code input with a character already entered
    When a user clicks on the code input
    Then the character is highlighted

  @minutia
  Scenario: Successful code verification hands control back to the widget
    Given a valid code is entered in the `sqm-widget-verification` code step
    And the mutation `verifyUserEmail` is successful
    Then the code step stays in its loading state until `sqm-widget-verification` picks the next step

  @motivating
  Scenario: User enters verification code and proceeds to the partner info modal
    Given they are viewing the code verification widget inside the `sqm-widget-verification` dialog
    And they received a code in their email from the first step
    When they enter the code provided in their email in to the code input
    And press "Verify"
    Then the parent `sqm-widget-verification` swaps to the partner info modal step inside the same dialog
    And the dialog cannot be dismissed
    When the user successfully submits the partner info modal
    Then the widget verification dialog is hidden
    And the verified slot of `sqm-widget-verification` is rendered

  @motivating
  Scenario: The banking info form uses the code step to authorise changes to a partner's banking details
    Given an existing partner editing their banking information in `sqm-banking-info-form`
    When `sqm-code-verification` is shown with `verificationType` "impactPublisher2FA"
    Then a 2FA code is sent to their Impact publisher email on load
    When they submit a valid 2FA code
    Then the "sq:code-verified" event is dispatched with the returned access key as `token`
    And no partner info modal is shown

  @minutia @ui
  Scenario: Code verification header text changes based on user email
    Given they are viewing the code verification widget
    And they provided <email> in the first step
    Then the <headerText> will change

    Examples:
      | email             | headerText                                                                       |
      | text@example.com  | Enter the code sent to test@example.com from our referral provider, impact.com.  |
      | janedoe@gmail.com | Enter the code sent to janedoe@gmail.com from our referral provider, impact.com. |

  @minutia
  Scenario: User re-sends verification code to email
    Given they are viewing the code verification widget
    And they see the link text
      """
      Resend Code
      """
    When they press the link text
    Then a success alert appears with text
      """
      Another code has been sent to email@example.com.
      """
    And a new verification code is generated is sent to their email

  @minutia @ui
  Scenario: User enters invalid verification code
    Given they are viewing the code verification widget
    When they enter an invalid verification code in to the code input
    And press "Verify"
    Then an error message will display:
      """
      Please check your code and try again. If you’re still having trouble, try resending your code.
      """
    And the partner info modal step is not shown

  @motivating
  Scenario Outline: The host decides which verification the code step performs
    Given `sqm-code-verification` is rendered by <host>
    When the user enters a valid code and clicks "Verify"
    Then the code was sent by <sendMutation>
    And <verifyMutation> is called
    And <onVerification>

    Examples:
      | host                                             | sendMutation                                       | verifyMutation                    | onVerification                                              |
      | `sqm-widget-verification`                        | requestUserEmailVerification (from the email step) | verifyUserEmail                   | the user's `emailVerified` becomes true                     |
      | `sqm-banking-info-form` (existing partners only) | requestImpactPublisherEmail2FA (on first load)     | submitImpactPublisherEmail2FACode | the returned access key is used to update banking settings |

  @minutia
  Scenario: The widget code step does not send a second code on load
    Given a user sent a code from the email verification step
    When the code verification step loads
    Then no additional verification email is sent
    And the sub-header shows the email the code was sent to
