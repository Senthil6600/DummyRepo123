import { test,expect} from "@playwright/test";

test("frames", async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/frame_1.html")

    await page.waitForTimeout(2000)

    await page.locator("//input[@name='mytext1']").fill("abcd")

    await page.waitForTimeout(4000)

})

test("demoFrames", async ({ page }) => {

    await page.goto("https://demoapps.qspiders.com/ui/frames/nested?sublist=1", { waitUntil: "load" })

    let f = await page.frames();

    console.log(f.length)

    for (const element of f) {

        console.log(await element.title());
    }
 let f2 = await page.frameLocator("//iframe[@class='w-full h-96']").locator("//p[contains(text(),'Admin@g')]");

    let text = await f2.textContent();
 //let f3 =  f2.frameLocator('//section[@class="main_form_container"]/descendant::iframe').locator("input#email");
    let f3 =  page.frameLocator("iframe");
    await page.waitForTimeout(2000);
    await f3.locator("//input[@id='email']").fill(text)
    // await page.waitForTimeout(2000);

    //await f3.fill(text)

    await page.waitForTimeout(2000);

})

test.only("WebTest",async ({page}) => {

   await page.goto("https://ui.vision/demo/webtest/frames/",{waitUntil:"load"});

   let frame = await page.frames();

   console.log(await frame.length);
    //Titles of the frames
   for (const Ftitle of frame ) {

        console.log(await Ftitle.title());
    }

    let frame1 = await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"});

    await frame1.locator('//input[@name="mytext1"]').fill("asdfghjk");

    await page.waitForTimeout(2000);

    expect(await frame1.locator('//input[@name="mytext1"]').inputValue()).toContain("asdfg")

    //-----------------Apporach 2------------------------------

    let frame2 = await page.frameLocator("//frame[@src='frame_2.html']").locator('//input[@name="mytext2"]');

    await frame2.fill("abcdef");

    await page.waitForTimeout(2000);

    //---------------Apporach 3---------------------------------------

    let frame3 = await page.locator('//frame[@src="frame_4.html"]').contentFrame();

    await frame3.locator('//input[@name="mytext4"]').fill("Senthil");

    await page.waitForTimeout(2000);

    //------------------nested Frame----------------------------------

   let frame4 = await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"});

   let button = await frame4.frameLocator("//iframe").locator('(//div[@class="rseUEf nQOrEb"]/ancestor::div[@class="bzfPab wFGF8"])[2]');

   await button.click();

   await page.waitForTimeout(1000);

    







   


    
})