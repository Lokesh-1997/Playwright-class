const {chromium} = require('@playwright/test');
class BasePage{

    constructor (page){
        this.page = page
    }
    //1.ChromeBrowser
    async chromeBrowser(){
        this.browser = await chromium.launch({channel: 'chrome', headless:false})
        this.context = await this.browser.newContext();
        this.page = await this.context.newPage();
    }

    // 2. Close Browser
    async closeBrowser() {
        await this.page.close();
    }

    // 3. Goto URL
    async gotoUrl(url) {
        await this.page.goto(url)
    }

    // 4. Fill Textbox
    async fillInput(locator, value) {
        await this.page.locator(locator).fill(value);
    }

    // 5. Click Button
    async BtnClick(locator) {
        await this.page.locator(locator).click();
    }

    // 6. Get Title
    async getTitle() {
        const title = await this.page.title();
        console.log(title);
        return title;
    }

    // 7. Get URL
    async getUrl() {
        const url = this.page.url();
        console.log(url);
        return url;
    }

    // 8. Get Page Text
    async getText(locator) {
        const text = await this.page.locator(locator).textContent();
        console.log(text);
        return text;
    }

    // 9. Double Click
    async dblClickbutton(locator) {
        await this.page.locator(locator).dblclick();
    }

    // 10. Hover
    async hoverButton(locator) {
        await this.page.locator(locator).hover();
    }

    // 11. Right Click
    async rightclickButton(locator) {
        await this.page.locator(locator).click({
            button: 'right'
        });
    }

    // 12. Element Visible
    async elementIsVisible(locator) {
        return await this.page.locator(locator).isVisible();
    }

    // 13. Accept Alert
    async acceptAlert() {
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });
    }

    // 14. Dismiss Alert
    async dismissAlert() {
        this.page.once('dialog', async dialog => {
            await dialog.dismiss();
        });
    }

    // 15. Keyboard Actions
    async pressKey(locator, key) {
     await this.page.locator(locator).press(key);
    }

    // 16. Select Dropdown
    async selectDropdown(locator, value) {
    await this.page.locator(locator).selectOption(value);
    }


    //17. Select Dropdown By Label
    async selectByLabel(locator, label) {
    await this.page.locator(locator).selectOption({label: label});
    }

    //18. Select Dropdown By Index
    async selectByIndex(locator, index) {
    await this.page.locator(locator).selectOption({index: index});
    }

    //19. Check Checkbox
     async checkBox(locator) {
     await this.page.locator(locator).check();
    }

    //20. Uncheck Checkbox
    async uncheckBox(locator) {
    await this.page.locator(locator).uncheck();
    }

    //21. Element Enabled
    async elementIsEnabled(locator) {
    return await this.page.locator(locator).isEnabled();
    }

    //22. Get All Text
    async getAllText(locator) {
     return await this.page.locator(locator).allTextContents();
    }

    //23. Upload File
    async uploadFile(locator, filePath) {
    await this.page.locator(locator).setInputFiles(filePath);
    }

    //24. Take Screenshot
    async takeScreenshot(fileName) {
    await this.page.screenshot({path: fileName,fullPage: true});
    }

    //25. Get Element Count
    async getCount(locator) {
    return await this.page.locator(locator).count();
    }

    //26. Check Checkbox Status
    async isChecked(locator) {
    return await this.page.locator(locator).isChecked();
    }

    //27. Wait For URL
    async waitForURL(url) {
    await this.page.waitForURL(url);
    }

    //28. Clear Input
    async clearInput(locator) {
    await this.page.locator(locator).fill('');
    }

    //29. Drag And Drop
    async dragAndDrop(source, target) {
    await this.page.locator(source).dragTo(this.page.locator(target));
    }

    //30. Reload Page
    async reloadPage() {
    await this.page.reload();
    }

}

module.exports = BasePage;