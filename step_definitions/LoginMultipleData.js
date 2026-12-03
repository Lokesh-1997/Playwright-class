const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const Loginpage = require('../pages/NaukriLogin')

Given('To navigate to the Naukri Login page', async function () {
    this.login = new Loginpage(this.page)
    await this.login.navigateRegisterPage() 
    await this.login.GotoLoginPageBtn()
});

When('To pass valid Username in username {string} field', async function (email) {
    await this.login.enterUserName(email)
});

When('To pass invalid Password in password {string} field', async function (password) { 
    await this.login.enterPassword(password)
});

When('To clicks a Login button', async function () {  
    await this.login.clickLoginBtn()
});

Then('to received Invalid credentials message', function () {
    
     console.log("Invalid Credentials...");
});