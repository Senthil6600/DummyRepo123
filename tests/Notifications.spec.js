import {test} from "@playwright/test"
import { permission } from "node:process";

test("Notifications",async ({browser}) => {

   let context =  await browser.newContext({permissions:["notifications"]});

   let page = await context.newPage();

   await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0");

   await page.waitForTimeout(2000)

   await page.getByRole("button",{name:"Notification"}).click();

   await page.waitForTimeout(2000)

   let result = await page.evaluate(()=>{return Notification.requestPermission()})

   console.log(result);
   
    
})