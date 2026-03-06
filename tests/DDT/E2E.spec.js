import {test} from "@playwright/test"
import Landing from "../../Pom/Landing.page" 
import Homepage from "../../Pom/Home.page"
import signin from "../../Pom/signin.page"
import Signup from "../../Pom/signup.page"
import CreateTicket from "../../Pom/CreateTicket.page"
import data from "../../Testdata/CRMdata.json"

test("E2E",async ({page}) => {

    let random = Math.floor((Math.random()*100)+1)
    console.log(random);
    
    page.on("dialog",async(dialog)=>{

        console.log(await dialog.message());
        await dialog.accept()
    })
     let url = data.url;
     let name = data.name;
     let email = data.email;
     let pwd = data.password;
     let repwd = data.repassword;
     let subject = data.subject;
     let discrip = data.Discription;
     let Cno = data.Contact;
     let EEmail = random+email
    let landing = new Landing(page);
    let homepage = new Homepage(page);
    let Signin = new signin(page);
    let signup = new Signup(page);
    let createTicket = new CreateTicket(page)
    //launch the URl
    await page.goto(url)

    //Click ok signup link
    await landing.signuplink.click();

    //Name
    await signup.nametf.fill(name)
    //email
    await signup.emailtf.fill(EEmail)
    //password
    await signup.password.fill(pwd)
    //re-password
    await signup.repassword.fill(repwd)
    //contact
    await signup.contacttf.fill(Cno)
    //maleradio
    await signup.maleradiobtn.click()
    //submitBtn
    await signup.submitbtn.click();

    //Signin - email
    await Signin.emailtf.fill(EEmail)
    //password
    await Signin.passwordtf.fill(pwd)
    //Loginbtn

    await Signin.loginbtn.click();

    //Home - click create ticket
    await homepage.createTicketLK.click();

    //CreateTicket - subject 
    await createTicket.subjecttf.fill(subject);
    //tasktypeDD
    await createTicket.tasktypeDD.selectOption({value:"billing"});
    //priorityDD
    await createTicket.PriorityDD.selectOption({label:"Important"})
    //Description 
    await createTicket.discriptionTF.fill(discrip)
    //sendbtn
    await createTicket.sendbtn.click();

    //view Ticket
    await homepage.ViewticketLk.click();

    //Screenshot 
    await page.screenshot({path:"Screenshot/viewTicket.png"})

    await page.waitForTimeout(2000)
    
})
