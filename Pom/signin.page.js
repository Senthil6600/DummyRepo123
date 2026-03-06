class signin{

      /**
   * @param {import('playwright').Page} page
   */

      constructor(page)
      {
        this.emailtf = page.locator("input#txtusername")
        this.passwordtf = page.locator("input#txtpassword")
        this.loginbtn = page.getByRole("button",{name:"Login"})
      }

}

export default signin