const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const Loginpage = require('../pages/NaukriLogin')


Given('Verify User navigates to the login page', async function () {
    if (!process.env.NAUKRI_USERNAME || !process.env.NAUKRI_PASSWORD) {
        throw new Error('Set NAUKRI_USERNAME and NAUKRI_PASSWORD to run the valid-login scenario.');
    }

    this.login = new Loginpage(this.page)
    await this.login.navigateRegisterPage()
    await this.login.GotoLoginPageBtn()
});

When('User enters username', async function () {
    await this.login.enterUserName(process.env.NAUKRI_USERNAME)
});

When('User enters password', async function () {
    await this.login.enterPassword(process.env.NAUKRI_PASSWORD)
});

When('User clicks on the login button', async function () {
    await this.login.clickLoginBtn()
});

Then('User should be redirected to the products page', async function () {
    await this.page.close()
    console.log("Valid Credentials...")
});