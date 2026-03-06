import{test}from "@playwright/test"
//fill
test("fill,type & Click",async ({page}) => {
    
    await page.goto("https://demowebshop.tricentis.com/register");

    await  page.waitForTimeout(2000);

    await page.locator("//input[@id ='ConfirmPassword']").fill("Senthil")

    await page.waitForTimeout(2000);

    await page.locator("//input[@id ='Password']").type("Senthil");

    await page.waitForTimeout(2000);

   let a =  await page.locator("//input[@id ='ConfirmPassword']").inputValue();

    console.log(a);

    let time = await new Date().getTime()

    await page.screenshot({path:`Screenshot/-${time}.png`})
    
    await page.waitForTimeout(2000);
    await page.locator("#register-button").click();         

    await page.waitForTimeout(2000);

})

//inner Text 

test("innerText",async ({page}) => {
    
    await page.goto("https://demowebshop.tricentis.com/")

    let a = await page.locator("//div[@id= 'newsletter-subscribe-block']").allTextContents();

    console.log(a);
    
})

test("Flipkart",async({page})=>{

    await page.goto("https://www.flipkart.com/");

    await page.waitForTimeout(2000);

    await page.getByRole("textbox",{name:SearchforProducts}).fill("abc");
})

test.only("allTextContent",async ({page}) => {

    await page.goto("https://www.amazon.in/")

    //await page.waitForTimeout(2000);

    await page.locator("input#twotabsearchtextbox").fill("Shoes");

     await page.locator('//div[@role="row"]').first().waitFor();

     let sugg = await page.locator('//div[@role="row"]').all();

     console.log(sugg);
     
    
})

