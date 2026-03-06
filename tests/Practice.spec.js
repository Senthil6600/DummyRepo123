import {test} from "@playwright/test"

test("MMT",async({page})=>{

    // page.on("dialog",async(dialog)=>{
    //     await dialog.dismiss();
    // })

  await page.goto('https://www.makemytrip.com/',{waitUntil:"load"})

  await page.locator("span.commonModal__close").click();

  await page.locator("input#departure").click();

  await page.pause();

})

test("amazon",async({page})=>{

    await page.goto("https://www.amazon.in/")

    await page.getByRole("searchbox",{name:'Search Amazon.in'}).fill("Airfryer")
    
    await page.getByRole("button",{name:"Go"}).click();

    //await page.locator()
})