const { addAbortListener } = require('node:events');
// const BasePage = require('./BasePage');

class EmployeeInfoFilling{

    constructor(page){
        

        this.page = page;
        this.goToPIM = page.locator("//span[text()='PIM']")
        this.employeeName = page.getByPlaceholder('Type for hints...').nth(1);
        this.employeeID = page.locator("(//input[@class = 'oxd-input oxd-input--active'])[2]")
        this.employeeStatus = page.locator()
        this.supervisorName = page.getByPlaceholder('Type for hints...').nth(2);

    }   

    async goToPim(){
        await this.goToPIM.click()
    }

    async enterEmployeeName(EmpName){
        await this.employeeName.fill(EmpName)
    }

    async enterEmployeeID(EmpID){
        await this.employeeID.fill(EmpID)
    }

    async enterEmployeeStatus(EmpStatus){
        await this.page.locator("(//div[@class = 'oxd-select-text-input'])[1]").click()
        await this.page.locator("")
    }

    async enterSupervisorName(SupName){
        await this.supervisorName.fill(SupName)
    }


}

module.exports = EmployeeInfoFilling;