Feature: Simple Login

@smoke
Scenario Outline: Login

Given User navigates to Omayo home page
When User enters username "<username>"
And User enters password "<password>"
And User clicks Login button
Then Login action should be completed

Examples:
| username         | password |
| SeleniumByArun   | Test143$ |
| TestUser         | Test123  |
| SeleniumByArun   | Test143$ |
