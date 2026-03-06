import {test}from "@playwright/test"
import data from "../../Testdata/MultipleCred.json"
import { title } from "node:process";

test("",async ({page}) => {

    await page.goto(data.url);
    await page.locator("input#username").fill(data.username)
    await page.locator("input#password").fill(data.password)
    await page.getByRole("button",{name:"Submit"}).click()

    let title =  await page.title()

    if(title =="Logged In Successfully | Practice Test Automation")
    {
        console.log("Valid Cred");
    
        
    }
    else{
        console.log("invalid Cred");
        
    }
    
})

test.only("MultipleCred",async ({page}) => {

    for (const textdata of data) {

        let url = textdata.url;
        let un = textdata.username;
        let pwd = textdata.password;

        await page.goto(url)

    await page.locator("input#username").fill(un)
    await page.locator("input#password").fill(pwd)
    await page.getByRole("button",{name:"Submit"}).click()

    let title =  await page.title()

    if(title =="Logged In Successfully | Practice Test Automation")
    {
        console.log("Valid Cred");
    
        
    }
    else{
        console.log("invalid Cred");
        
    }
}
    
})
        
  