    Feature: Naukri Login Functionality
    Scenario: Login with valid credentials
    Given Verify User navigates to the login page
    When User enters username 
    And User enters password
    And User clicks on the login button
    Then User should be redirected to the products page


    Scenario Outline: Verifing the Login with invalid credentials

    Given To navigate to the Naukri Login page
    When To pass valid Username in username "<username>" field
    And To pass invalid Password in password "<password>" field
    And To clicks a Login button
    Then to received Invalid credentials message


    Examples: 

    |username|password|
    |lokesh  |lokesh123|
    |admin   |admin123|
    |swag    |swag|
