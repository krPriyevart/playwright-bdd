const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');

Given('User navigates to Omayo home page', async function () {

    console.log("Creating LoginPage");

    this.loginPage = new LoginPage(this.page, this.context);

    console.log("Navigating");

    await this.loginPage.navigate();

    console.log("Navigation completed");
});

When('User enters username {string}', async function (username) {

    await this.loginPage.enterUsername(username);
});

When('User enters password {string}', async function (password) {

    await this.loginPage.enterPassword(password);
});

When('User clicks Login button', async function () {

    await this.loginPage.clickLogin();
});

Then('Login action should be completed', async function () {

    await this.loginPage.printTitle();
    // await this.page.pause();
});