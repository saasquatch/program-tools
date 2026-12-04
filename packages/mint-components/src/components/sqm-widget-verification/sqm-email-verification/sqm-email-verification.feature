@author:andy @owner:andy
Feature: Cash payout email verification widget

  Background: A user is on requires email verification to access the Cash payout form
    Given they are on the Cash payouts setting page

  @minutia @ui
  Scenario: User enters an invalid email
    When they enter an invalid email in the input
    And they press "Send Code"
    Then the following error message is displayed under the input:
      """
      Please enter a valid email
      """

  @minutia @ui
  Scenario: Verification code fails to send
    Given the user has a valid email in the input
    And they press "Send Code"
    And the code is unsuccessfully sent
    Then the following error alert appears above the input
      """
      There Was an error sending your code.
      Please try again. If this problem continues, contact our program support team.
      """

  @minutia @ui
  Scenario: Email verification widget is loading
    When the widget is loading
    Then skeleton loaders will display

  @minutia
  Scenario: User's cannot edit their email
    Given a user with email "test@example.com"
    When they load `sqm-email-verification`
    Then the email input is disabled
    And the email input is prefilled with "test@example.com"
    When they click the "Send Code" button
    Then a 2FA email is sent to "test@example.com"

  @motivating
  Scenario: Manually entered emails are set on the user if they don't have an email saved
    Given a user with no email
    Then the email input is not disabled
    When they enter email "manual@example.com"
    Then the upsertUser mutation is called before the verification email is sent
    And the user has email "manual@example.com" saved as their participant email

  @motivating
  Scenario Outline: The code is always sent to the participant email
    Given a user with participant email <participantEmail>
    And impactConnection <impactConnection>
    When they click the "Send Code" button
    Then <mutation> is called
    And the email is sent to <finalEmail>

    Examples:
      | participantEmail        | impactConnection                                          | mutation                     | finalEmail              |
      | participant@example.com | { connected: false, user: null }                          | requestUserEmailVerification | participant@example.com |
      | participant@example.com | { connected: false, user: { email: impact@example.com } } | requestUserEmailVerification | participant@example.com |
      | participant@example.com | { connected: true, user: { email: impact@example.com } }  | requestUserEmailVerification | participant@example.com |

  @minutia
  Scenario: The user's email is never overwritten when it couldn't be looked up
    Given the user lookup request fails
    When they enter "manual@example.com" and click the "Send Code" button
    Then upsertUser is not called
    And they see the send code error