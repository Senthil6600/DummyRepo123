import{test}from "@playwright/test"
test("mouseactions",async({page})=>{
    // await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    // await page.locator("//button[text()='Yes']").click()
    // await page.waitForTimeout(3000)
    // //for Rightclick-----------------------
    // await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    // await page.locator("#btn_a").click({button:'right'})
    // await page.waitForTimeout(3000)
    //for double click----------------------------
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    await page.locator("#btn_a").dblclick()
    await page.waitForTimeout(3000)

    

})