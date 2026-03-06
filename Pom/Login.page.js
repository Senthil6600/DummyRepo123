//Login page 

class LoginPage{

    /**
    @param {import('playwright').Page} page
   */

    constructor(page)
    {
        this.usernametf = page.locator("input#username");
        this.passwordtf = page.locator("input#password");
        this.submitbtn = page.getByRole("button",{name:"Submit"})
    }

}

export default LoginPage