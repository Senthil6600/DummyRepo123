import{chromium, test} from "@playwright/test"

test("ViewPortsize",async ({page}) => {
    
await page.setViewportSize({width:100,height:70})

await page.goto("https://demowebshop.tricentis.com/")



})

//GetViewportsize
test("Getviewportsize",async ({page}) => {
    
    await page.goto("https://demowebshop.tricentis.com/")

   let size = await page.viewportSize();

   console.log(size);
   
})

test("Gettitle",async ({page}) => {
    
    await page.goto("https://demowebshop.tricentis.com/")

    let  title = await page.title();
   
    console.log(title);
   

})

test("GetURL",async ({page}) => {
    
     await page.goto("https://demowebshop.tricentis.com/")

   let URL= await page.url();

   console.log(URL);
   

})

test("NewContext",async ({browser}) => {

   let  context = await browser.newContext();

   let page = await context.newPage();

   await page.goto("https://demowebshop.tricentis.com/");

    
})

test("ScreenShot",async ({page}) => {

    await page.goto("https://demowebshop.tricentis.com/");

    let time =  await new Date().getTime();
    await page.screenshot({path : `Screenshot/-${time}.png`})


    
})


test("Instance",async (params) => {
    
   let browser = await chromium.launch()
})

test.only("Close",async ({browser}) => {

  let context =   await browser.newContext();
  let page = await context.newPage()
  //await browser.close();
await page.goto("https://demowebshop.tricentis.com/");
    
})
