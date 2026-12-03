const BasePage = require('./BasePage');

class OrgLoginPage{

    constructor(page){

        this.page = page;
        this.userName = page.getByPlaceholder('Username');
        this.passWord = page.getByPlaceholder('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });

    }

    //Navigate to orangeHRM

    async navigateHrmLoginPage(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/")
    }

    //Enter Username
    async enterUserName(userName){
        // page.locator("//input[@placeholder='Username']")
        await this.userName.fill(userName)
    }

    async enterPassword(password){
        await this.passWord.fill(password)
    }

    async clickLoginBtn(){
        await this.loginBtn.click()
    }

    //Complete Login

    async login(userName,password){
        await this.userName.fill(userName)
        await this.passWord.fill(password)
        await this.loginBtn.click()
    }

}
module.exports = OrgLoginPage;