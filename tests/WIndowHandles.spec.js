import {expect, test} from "@playwright/test";

test("Windowhandles",async ({browser}) => {

   let context = await browser.newContext();

   let page   = await context.newPage();

   await page.goto("https://www.amazon.in/",{waitUntil:"load"});

   await page.waitForTimeout(2000);

   let page2 = await context.newPage();

   await page2.goto("https://www.flipkart.com/",{waitUntil:"load"});

   await page.waitForTimeout(2000);



    
})


test("MultiWindowHandle",async ({browser}) => {

    let context = await browser.newContext();

   let page   = await context.newPage();

   await page.goto("https://www.amazon.in/",{waitUntil:"load"})

   await page.waitForTimeout(2000);

   await page.getByRole("searchbox",{name:"Search Amazon.in"}).fill("shoes");
    await page.waitForTimeout(2000);


   await page.locator("input#nav-search-submit-button").click();

    await page.waitForTimeout(2000);

   let [window] = await Promise.all([

        page.waitForEvent("popup"),
        page.locator("(//img[@class='s-image'])[1]").click()

    ])

    console.log(await window.url());
     
    await page.waitForTimeout(2000);

    await expect(window.url()).not.toBe("https://www.amazon.in/s?k=shoes&crid=A0T1YYC6I6VS&sprefix=shoes%2Caps%2C447&ref=nb_sb_noss_2");

    //console.log(await page.url());





    
})

test("windowSwitch",async ({browser}) => {

    let context = await browser.newContext();

   let page   = await context.newPage();

   await page.goto("https://demoapps.qspiders.com/ui/browser/multipleTabs?sublist=3",{waitUntil:"load"})

   //await page.waitForTimeout(2000);

   let [windowSwitch] = await Promise.all([

     page.waitForEvent("popup"),

    page.locator("//button[text()='Shop Now']").click()

   ])

   //await page.waitForTimeout(2000);

   await windowSwitch.locator("//button[text()='Add to Cart']").click();

   
   await page.waitForTimeout(3000);




   


    
})

test.only("Redbus",async ({browser}) => {


    let context = await browser.newContext();

   let page   = await context.newPage();

   await page.goto("https://www.redbus.in/",{waitUntil:"load"});

   await page.waitForTimeout(2000);

   let [redbus] = await Promise.all([

    page.waitForEvent("popup"),

    page.locator("//a[text()='Contact us']").click()


   ])

  await  page.waitForTimeout(2000)

  await redbus.locator("//span[text()='Account']").click(),

  await  page.waitForTimeout(2000)

  

   






    
})