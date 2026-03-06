class Landing{

     /**
   * @param {import('playwright').Page} page
   */

    constructor(page){

       this.signuplink = page.locator("//a[text()='User Signup']");
    }
}

export default Landing