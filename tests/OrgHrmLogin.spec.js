import { test, expect } from '@playwright/test';
const OrgLoginPage = require('../pages/OrgLoginPage');
const username = process.env.ORANGEHRM_USERNAME;
const password = process.env.ORANGEHRM_PASSWORD;

test.describe('OrangeHRM login', () => {
    test.skip(!username || !password, 'Set ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD to run this test.');

    test('Valid login', async ({ page }) => {
        const loginPage = new OrgLoginPage(page);

        await loginPage.navigateHrmLoginPage();
        await loginPage.login(username, password);

        await expect(page).toHaveURL(/dashboard/);
    });
});










// test('OrangeHRM Valid Login Test',async ({page})=>{

//      const loginPage = new LoginPage(page)

//      const EmployeeInfoFilling = new EmployeeInfo(page)

//      await loginPage.navigateHrmLoginPage()

//      await loginPage.login("Admin","admin123")

//      await page.locator("//span[text()='PIM']").click()

//      await page.waitForTimeout(2000)

//     await EmployeeInfoFilling.enterEmployeeName('Lokesh')

//     await page.waitForTimeout(2000)

//     await EmployeeInfoFilling.enterEmployeeID('12345')

//     await page.waitForTimeout(2000)

//     await EmployeeInfoFilling.enterSupervisorName('Jagadeesh')

//     await page.waitForTimeout(2000)



// })


// test ('Employee Information Search', async ({page})=>{


//     const EmployeeInfoFilling = new EmployeeInfo(page)

//     await page.locator("//span[text()='PIM']").click

//     // await EmployeeInfoFilling.goToPim()

//     await page.waitForTimeout(2000)

//     await EmployeeInfoFilling.enterEmployeeName('Lokesh')

//     await page.waitForTimeout(2000)

//     await EmployeeInfoFilling.enterEmployeeID('12345')

//     await page.waitForTimeout(2000)

//     await EmployeeInfoFilling.enterSupervisorName('Jagadeesh')

//     await page.waitForTimeout(2000)


// })