const { chromium } = require('@playwright/test')
const LoginPage = require('../Pages/OrgLoginPage')
const path = require('path')
const xlsx = require('xlsx')
const { expect } = require('chai')


describe('Orange HRM DataDriven Using Excel', function(){
    this.timeout(30000);
    let browser;
    let page;
    let login;
    //Workbook - sheet - row -column(data)
    //Read the Excel file - readFile()
    const workbook = xlsx.readFile(path.join(__dirname, '../TestData/LoginData.xlsx'))
    //Select Excel Sheet - sheets()
    const sheet = workbook.Sheets['Sheet1']
    //Convert Excel data into JSON - sheet_to_json()
    const data = xlsx.utils.sheet_to_json(sheet)
    console.log(data);

    before('Browser Launch',async function(){
        browser = await chromium.launch({headless:false})
    })

    beforeEach('Create page', async function(){
        page = await browser.newPage();
        login =  new LoginPage(page)
    })

    data.forEach((user)=>{
        it(`Login Test - ${user.UserName}`, async function(){
                await login.navigateHrmLoginPage();
                await login.login(user.UserName,user.Password)
        })
    })

    afterEach('Close page', async function(){
        if (page) {
            await page.close();
        }
    })

    after('Close Browser',async function(){
        if (browser) {
            await browser.close();
        }
    })
})


















// import { test, expect } from '@playwright/test';

// describe('All Test Suite', function () {

//     before(async function () {
//         console.log('Before All Test Suite / Navigating to URL');

//     });

//     beforeEach(async function ({page}) {
//         console.log('Before Test Case');
//         await page.goto('https://www.w3schools.com/playwright/')
//     });

//     it('Test Case 001', async function() {
//     console.log('Test 001 => Creating account')
//     })

//     it('Test Case 002', async function() {
//      console.log('Test 002 => Login account')
//     })

//     afterEach(async function () {
//         console.log('After Test Case');
//     });

//     after(async function () {
//         console.log('After All Test Suite / Close the browser');
//     });

// });









// const LoginPage = require('../pages/LoginPage');

// describe('All Suite', function() {

//     it('Test Case 001', async function() {

//         console.log('Test 001 => ')

//     })

//     it('Test Case 2', async function() {

//         console.log('Test-2 ----> Login...')

//     })

//     before('Before All Test Suite', function() {

//         console.log('Browser Launch & Navigate to URL')

//     })

//     after('After All Test Suite', function() {

//         console.log('Close Browser...')

//     })

//     beforeEach('Before Each Test Case', function() {

//         console.log('Before Test Case')

//     })

//     afterEach('After Test Case', function() {

//         console.log('After Test Case')

//     })

// })


// -========================================================



