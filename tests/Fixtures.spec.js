import {test} from "@playwright/test"
import { log } from "console";

test("fixtures" , async({browser,browserName})=>{
    //Get browser name 
    console.log(browserName);
    
  //Create a New Context 
  let  context = await browser.newContext();
    //Create a new Page
  let page = await context.newPage();
 //Triggger the URL
  await page.goto("https://playwright.dev/")
})