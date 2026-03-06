class Signup{

     /**
    @param {import('playwright').Page} page
   */

    constructor(page){
        this.nametf = page.locator("input#name")
        this.emailtf=page.locator("input#email")
        this.password= page.locator("input#password")
        this.repassword=page.locator("input#cpassword")
        this.contacttf = page.locator("input#txtpassword")
        this.maleradiobtn =page.locator('//input[@value="m"]')
        this.femaleradiobtn=page.locator('//input[@value="f"]')
        this.submitbtn =page.locator('//input[@type="submit"]')
    }
}

export default Signup