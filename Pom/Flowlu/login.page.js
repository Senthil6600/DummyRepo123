class loginpage{
constructor(page){

    this.loginlink = page.getByRole("link", {name:"Log In"})

}

}
export default loginpage