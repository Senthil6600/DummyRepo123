import {test} from "@playwright/test"
import LoginPage from "../../Pom/Login.page"
import data from "../../Testdata/Logindata.json"

test("",async ({page}) => {

    let url = data.url;
    let un = data.username;
    let pwd = data.password;
    let SM = data.successmsg;

    let linpage = new LoginPage(page)

    await page.goto(url);

    await linpage.usernametf.fill(un);

    await linpage.passwordtf.fill(pwd);

    await linpage.submitbtn.click();

    await page.waitForTimeout(2000)

    let title = await page.title()

    console.log(title);
    

    if(title== SM)
    {
        console.log("valid cred");
        
    }
    else{
        console.log("invalid");
        
    }
    
})
