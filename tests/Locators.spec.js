import{test} from "@playwright/test"

test("LocatorsID",async ({page}) => {

    await page.goto("https://demowebshop.tricentis.com/register");

    await page.waitForTimeout(2000);

    await page.locator("//input[@id='FirstName']").fill("Senthil");

    await page.waitForTimeout(2000);

    await page.getByRole("textbox", {name: "Password:", exact: true}).fill("sfdfth4")
    
})

