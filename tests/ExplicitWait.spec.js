import{test}from "@playwright/test"
import { TIMEOUT } from "node:dns"

test("WaitforText",async ({page}) => {

   await page.goto("https://www.amazon.in/")

   await page.locator("input#twotabsearchtextbox").fill("Shoes")
    

   //Explcit wait for wait for text
   await page.locator('//div[@role="row"]',{hasText:" for men casual",extact:false}).waitFor();

   let a = await page.locator('//div[@role="row"]').allTextContents();

   console.log(a);
   

   
    
}

)


test("WaitforSelector",async ({page}) => {

    await page.goto("https://www.amazon.in/")

    await page.locator("input#twotabsearchtextbox").fill("Shoes");

    await page.waitForSelector('//div[@role="row"]',{state:"visible"})

    
    let b =  await page.locator('//div[@role="row"]').allTextContents()

    console.log(b);


    
    
})

test("Waitfortimeout",async ({page}) => {

  await  page.goto("https://www.amazon.in/")
    //Check for Visiblity(EW)
    await page.getByPlaceholder("Search Amazon.in").waitFor({state:"visible",timeout:10000});

   await  page.locator("input#twotabsearchtextbox").fill("shoes");
    //Wait for text
   await page.locator('//div[@role="row"]',{hasText:" for men sports"}).waitFor();

   let c = await page.locator('//div[@role="row"]').allTextContents();

   console.log(c);

   
    
})

//WaitforNavigation

test("waitforNavigation",async ({page}) => {

    await page.goto("https://www.flipkart.com/",{waitUntil:'load'});

    await Promise.all([
     page.waitForNavigation({waitUntil:"load"}),
     page.click("//span[text()='Login']")

    ])
     await page.locator('//input[@type="text"]').last().fill("uguhhucvh")
     
     

   
    
})

test("WaitforloadState",async ({page}) => {

    await page.goto("https://www.flipkart.com/",{waitUntil:'load'})

    await page.click("//span[text()='Login']",{timeout:3000});

    await page.waitForLoadState("load",{timeout:3000});

    await page.locator('//input[@type="text"]').last().fill("uguhhucvh")



    
})


//WaitForEvent

test.only("WaitforEvent",async ({page}) => {

    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")

    await page.fill("#writeArea",'I am Downloading a file');
    //Store it in a Array type of variable
    let [downloadfile] = await Promise.all([
        page.waitForEvent('download'),

     page.click('#downloadButton')
    ])

    console.log(await downloadfile.path());
    

    






})






