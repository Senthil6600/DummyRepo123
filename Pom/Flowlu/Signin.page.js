class Signinpage{
    constructor(signin)
    {
        this.email = signin.getByRole("textbox",{name:"Email"});

        this.password = signin.locator("input#inputPassword");

        this.loginbtn = signin.getByRole("button",{name:"Log In"})
    }
}

export default Signinpage