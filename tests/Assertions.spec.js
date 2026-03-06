import { test,expect } from "@playwright/test";

test('Assertions',async ({page}) => {

    await page.goto("https://demoapps.qspiders.com/ui/keyboard?sublist=0");

    await expect(page).toHaveTitle("DemoApps | Qspiders | Keyboard Actions");

    await page.locator("//input[@name='handleInput']").click();

    await expect(page.locator("//input[@name='handleInput']")).toBeFocused({timeout:2000});

    await expect(page.locator("//input[@name='handleInput']"))




    
})

test.only("Assertions1",async ({page}) => {
    
    // await page.goto("https://demoapps.qspiders.com/ui/captcha?sublist=0",{waitUntil:"load",timeout:10000});

    // await expect(page).toHaveURL("https://demoapps.qspiders.com/ui/captcha?sublist=0");

    // await expect(page).toHaveTitle("DemoApps | Qspiders | Captcha");

    // await page.waitForTimeout(2000)

    // await page.goto("https://demoapps.qspiders.com/ui/dropdown/disabled?sublist=3")

    // await page.locator("#SelectCountry");

    // await expect(page.locator("#SelectCountry")).toBeDisabled();

    // await expect(page.locator("#SelectCountry")).toBeInViewport();

    // await page.goto("https://demoapps.qspiders.com/ui/link?sublist=0");

    // await page.locator('//a[@class="text-[14px]"]');

    // await expect(page.locator('//a[@class="text-[14px]"]')).toHaveCount(5);

    // await page.goto("https://demoapps.qspiders.com/ui/link/linkNew?sublist=1");

    // await page.locator("a#pay");

    // await expect(page.locator("a#pay")).toContainText("Pay");

    // await page.waitForTimeout(2000);

    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0",{waitUntil:"load"});

    await page.waitForTimeout(2000);

    await page.locator("button#btn");

    await expect(page.locator("button#btn")).toHaveScreenshot();

    await page.waitForTimeout(2000);
})