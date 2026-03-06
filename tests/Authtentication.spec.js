import { test } from "@playwright/test";

test("authtentication",async ({browser}) => {

    let context = await browser.newContext(
        {httpCredentials: {username:"admin",password:"admin"}}
    );

    let page = await context.newPage();

    await page.goto("https://demoapps.qspiders.com/ui/auth?sublist=0");

    
    let [window] = await Promise.all([

        page.waitForEvent("popup"),
    page.locator('//a[text()="Login"]').click()

    ])

    await page.waitForTimeout(2000)
    

    
    
})