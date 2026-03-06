
import { test,expect} from "@playwright/test";

test("Radio Button",async ({page}) => {

    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0",{waitUntil:"load"});

    await page.waitForTimeout(2000);

    await page.locator("#attended_d").check();
    
    await page.waitForTimeout(2000);

    await  expect(await page.locator('#attended_d')).toBeChecked()

    await page.waitForTimeout(2000);
}

)

test.only("Check Box",async ({page}) => {

    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")

    await page.waitForTimeout(2000);

    await page.locator("#domain_a").check();

    await expect(await page.locator("#domain_a")).toBeChecked();

    await page.waitForTimeout(2000);

    await page.locator("#mode_b").check();

    await expect(await page.locator("#mode_b")).toBeChecked();

    await page.waitForTimeout(2000);

    await page.locator("#domain_a").uncheck();

    await expect(await page.locator("#domain_a")).toBeTruthy();

    await page.waitForTimeout(2000);

    await page.locator("#mode_b").uncheck();

    await expect(await page.locator("#mode_b")).toBeTruthy();

    await page.waitForTimeout(2000);

    


    
})