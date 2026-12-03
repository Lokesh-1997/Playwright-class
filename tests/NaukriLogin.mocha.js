const { chromium } = require('@playwright/test');
const NaukriLogin = require('../pages/NaukriLogin');

describe('Naukri Login', function(){
    let browser;
    let page;
    let loginPage;
    this.timeout(30000)
    before('Navigate to Login Page', async function(){
        browser = await chromium.launch({headless: false})
        page = await browser.newPage();
        loginPage = new NaukriLogin(page)
        console.log("Navigating to Registration Page");
        await loginPage.navigateRegisterPage()
        await loginPage.GotoLoginPageBtn() 
        // await page.locator("//a[text() = 'Login']").click()
        console.log("Clicking Login button");
    })

    beforeEach('Navigation Screenshot', function(){
        console.log('Take Screenshot Before Login');
    })

    it('Verify Valid Login', async function(){
        console.log("Entering login Details");
        const username = process.env.NAUKRI_USERNAME;
        const password = process.env.NAUKRI_PASSWORD;

        if (!username || !password) {
            throw new Error('Set NAUKRI_USERNAME and NAUKRI_PASSWORD to run the valid-login test.');
        }

        await loginPage.login(username, password);
        console.log("Successfully Logged in")
    })

    it('View and Update Profile', async function(){
        await loginPage.updateProfile()
        await loginPage.preferenceAdding()
        console.log("Here is the update profile");

    })

    after('Closing the Browser after Logged in', async function(){
        console.log('Closing Browser...');
        await browser.close();
    })

    afterEach('Navigate to Register Page', function(){
        console.log('Take Screenshot After Login');
    })

})