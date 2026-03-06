import{test}from "@playwright/test"
test("waitload",async({page})=>{
    await page.goto("https://www.amazon.in/")
    //await page.locator("//span[@id='nav-cart-count']")
   await  page.click("#nav-cart-text-container")
   await page.waitForLoadState('load',{timeout:3000})
})
//wait for event---------------------
test.only("event",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.fill("#writeArea","im downloading")
     let   [downloadfile]=await Promise.all([  
        page.waitForEvent('download'),
        page.click("#downloadButton")
     ])
    console.log(await downloadfile.path());
    
})