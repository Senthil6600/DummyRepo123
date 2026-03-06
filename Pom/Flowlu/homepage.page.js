class homepage{

        /**
   * @param {import('playwright').Page} signin
   */
  

    constructor(signin){
        this.crmlink=signin.getByRole("link",{name :/crm/i})
        this.projectlink=signin.locator('//a[@data-module="st"]')
        this.tasklink=signin.locator('//a[@data-module="task"]')
        this.contacttext = signin.locator('//span[contains(text(), "Contacts")]')
        
    }
}
export default homepage