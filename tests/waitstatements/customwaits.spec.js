import{test}from "@playwright/test"
test("waits",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[@id='twotabsearchtextbox']").fill("sling Bags")
    await page.waitForFunction(()=>{
        let ele=document.querySelectorAll("//div[@role='row']")
        return ele>2
    })
    let opts=await page.locator("/div[@role='row']").allTextContents()
    console.log(opts);
    

})