class NaukriLoginPage{

    constructor(page){

        this.page = page;
        this.loginPageBtn = page.locator("//a[text() = 'Login']")
        this.userName = page.locator("#usernameField")
        this.passWord = page.locator("#passwordField")
        this.loginBtn = page.locator("(//button[@type='submit'])[1]")
        this.profileBtn = page.getByAltText('naukri user profile image')
        this.ViewANDupdateProfile = page.getByRole('link', { name: 'View & Update Profile' })
        this.PreferenceAdd = page.locator("(//div[text()= 'Add'])[3]")
        // this.lookingForJobs = page.locator("//span[text()='Jobs']")
        // this.workAvailability = page.locator("//span[text() = '15 Days or less']")
        // this.preferredLocation = page.getByRole('textbox', { name: 'Location' })
    }

    //Navigate to Naukri Login Register page
    async navigateRegisterPage(){
        await this.page.goto("https://www.naukri.com/registration/createAccount?othersrcp=22636")
    }

    async GotoLoginPageBtn(){
        await this.loginPageBtn.click()
    }

    //Enter Username
    async enterUserName(userName){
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

    async updateProfile(){
        await this.profileBtn.click()
        await this.ViewANDupdateProfile.click()
    }

    async preferenceAdding(){
        await this.PreferenceAdd.click()
        // await this.lookingForJobs.click()
        // await this.workAvailability.click()
        // await this.preferredLocation.fill('Chennai')
    }
}

module.exports = NaukriLoginPage;





