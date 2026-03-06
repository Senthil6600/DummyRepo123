import {test} from "@playwright/test"
import data from "../../Testdata/Flowlu.json"
import loginpage from "../../Pom/Flowlu/login.page.js"
import Signinpage from "../../Pom/Flowlu/Signin.page.js"
import homepage from "../../Pom/Flowlu/homepage.page.js"
import Contactpage from "../../Pom/Flowlu/ContactPage.page.js"

 test("Login",async ({page}) => {
 var login = new loginpage(page)

    let url = data.url;
    let un = data.email;
    let pwd = data.pwd;

    await page.goto(url,{waitUntil:"load"})

    //Switch windows 
   
    let p2 = page.waitForEvent("popup")

    await login.loginlink.click()

    let signin = await p2;

    let signinp = new Signinpage(signin)

    let Homepage = new homepage(signin)

    let contactpage = new Contactpage(signin)
  
    await signinp.email.fill(un)

    await signinp.password.fill(pwd)

    await signinp.loginbtn.click();
    
    // await page.waitForTimeout(3000)
  await signin.waitForLoadState("load")
    // await Homepage.crmlink.waitFor()

    await Homepage.crmlink.click()

  

    //await page.waitForTimeout(5000)

    await Homepage.contacttext.click()

    //await page.waitForTimeout(10000)

   // await Homepage.

   await contactpage.createbutton.click()

   await contactpage.NotsetDD.click();

   await contactpage.Mroption.click();

   await page.waitForTimeout(10000)



    
})