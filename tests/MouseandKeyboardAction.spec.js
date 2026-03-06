import { test } from "@playwright/test"

test("mouse Action", async ({ page }) => {

    // await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0",{waitUntil:"load"})

    // //click 

    // await page.locator("button#btn").click();

    // await page.waitForTimeout(2000);

    // await page.locator("button#btn").click();

    // await page.waitForTimeout(2000);

    // // right Click 

    // await page.click("//a[text()='Right Click']");

    // await page.waitForTimeout(2000);

    // let time =  await new Date().getTime();

    // await page.locator("button#btn_a").screenshot({path:`Screenshot/-${time}.png`}).click({button:"right"})

    // await page.waitForTimeout(2000);

    // await page.locator('//a[.="Double Click"]').click();

    //  await page.waitForTimeout(2000);

    //  //double click
    // await page.locator('button#btn_a').dblclick();

    // //another way to use dbl click
    // await page.locator('button#btn_a').click({clickCount:2});

    //  await page.waitForTimeout(2000);

    // await page.click("//a[.='Disabled']");

    // await page.waitForTimeout(2000);


    //  //click on disabled element
    // await page.locator("input#submit").click({force:true})

    // //another way to click disabled element

    // await page.locator("input#submit").dispatchEvent("click")


    //Hover ------------------------------------------------------------------

    // await page.goto('https://demoapps.qspiders.com/ui/clickHold?sublist=0',{waitUntil:"load"});

    // await page.locator('#circle').hover();

    // await page.waitForTimeout(2000);

    // await page.mouse.down();

    // await page.waitForTimeout(2000);

    // await page.mouse.up();

    // await page.waitForTimeout(2000);

    // await page.mouse.move(100,100);

    // await page.waitForTimeout(2000);

    // await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0",{waitUntil:"load"});

    // await page.locator(".w-5.h-5.mt-5.ml-3.cursor-pointer").hover()

    // await page.waitForTimeout(2000);

    // await page.mouse.move(300,400);

    // await page.waitForTimeout(2000);

    // await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0",{waitUntil:"load"})

    // await page.waitForTimeout(2000);

    // await page.locator('//div[text()="Drag Me"]').hover();

    // await page.waitForTimeout(2000);

    // await page.mouse.down();

    // await page.waitForTimeout(2000);

    // await page.mouse.move(200,300)

    // //await page.waitForTimeout(2000);

    // await page.mouse.up();


    //Drag and drop ---------------------------------------------------------------

    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2", { waitUntil: 'load' })

    let src =  page.locator("//div[text()='Mobile Charger']")

    //await page.waitForTimeout(1000);

    //await page.mouse.down();

    let targ =  page.locator('//div[@class="drop-column  min-h-[200px] bg-slate-100"]')

    //await page.waitForTimeout(3000);

    //await page.mouse.move(a.x,a.y);

    //await page.waitForTimeout(3000);

    //await page.mouse.up();
   await  src.dragTo(targ)
    await page.waitForTimeout(3000);

    




















})