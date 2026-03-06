import{test}from"@playwright/test"

// test("Dialogs",async ({page}) => {

    

//     await page.goto("https://testautomationpractice.blogspot.com/",{waitUntil:"load"})


//    // page.on("dialog",async(dialog)=>{
//         if(dialog.type()=="alert")
//         {
//             console.log(await dialog.message());

//             await dialog.accept();
//         }
//         else if(dialog.type()=="confirm")
//         {
//             await dialog.accept();
//         }
//         else if(dialog.type()=="prompt")
//         {
//             if(dialog.defaultValue =='Tom')
//             {
//                 console.log(await dialog.defaultValue());
//             }
//             else{
//                 await dialog.accept("tom")
//             }
            
//         }
//     })

//     await page.locator("//button[text()='Simple Alert']").click();

//     await page.waitForTimeout(2000)

//     await page.locator("//button[text()='Confirmation Alert']").click();

//     await page.waitForTimeout(2000)

//     await page.locator("//button[text()='Prompt Alert']").click();

//     await page.waitForTimeout(2000)

    
// })

test.only("",async({page})=>{

    

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//button[text()='Simple Alert']").click();

    await page.waitForTimeout(2000)

   

    await page.locator("//button[text()='Simple Alert']").click();

    await page.locator("//button[text()='Confirmation Alert']").click();

     page.once("dialog",async(dialog)=>{

        

      await dialog.accept();})

      await page.waitForTimeout(2000)

       await page.reload();

       await page.waitForTimeout(2000)


       await page.locator("//button[text()='Confirmation Alert']").click();

    

    await page.waitForTimeout(2000)

    await page.locator("//button[text()='Prompt Alert']").click();

    await page.waitForTimeout(2000)
})