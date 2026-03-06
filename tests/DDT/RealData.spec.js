import {test} from "@playwright/test"
// import fs from "fs"

// let datafile = fs.readFileSync("C:/Users/Admin/Desktop/PlayWright/Testdata/realdata.json")

// let data = JSON.parse(datafile)

//  (or)

import data from "../../Testdata/realdata.json"

test.only("",async ({page}) => {

    for(let textdata in data)
    {
        //console.log(textdata);

        for (const d of data[textdata]) {

            let url = d.url;
            let un = d.username;
            let pwd = d.password;

            await page.goto(url);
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



            
        }

   


    
})