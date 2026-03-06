import { test } from "@playwright/test";

test("Dropdowns",async ({page}) => {

    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0",{waitUntil:"load"})

    await page.locator("#select3").selectOption({label:"India"});

    await page.waitForTimeout(2000);

    await page.locator('//a[text()="Multi Select"]').click();

    

    let [a] = await page.locator("#select-multiple-native").selectOption([{label:'Mens Cotton Jacket...'},{label:"Mens Casual Slim Fit..."},{label:"John Hardy Women's L..."}]);
    
    for (const element of [a]) {
        console.log(a);
        
    }
    await page.waitForTimeout(2000);
})

test("custom Dropdown",async ({page}) => {

    await page.goto("https://www.amazon.in/",{waitUntil:"load"});

    await page.locator("input#twotabsearchtextbox").fill("Iphones");

    await page.waitForTimeout(2000);

    await page.locator("#nav-search-submit-button").press("Enter")

    await page.waitForTimeout(2000);

    await page.locator("#a-autoid-0-announce").click();
    
    await page.waitForTimeout(2000);

    await page.locator('//a[@role="option"]').first().waitFor();

    let Sugg = await page.locator('//a[@role="option"]').all();

    for (const element of Sugg) {
        let text = await element.textContent();
        if(text.includes('High to Low'))
        {
          await element.click();
          await page.waitForTimeout(3000)
            console.log(text);//it will fetch the selected value in the list -- incase if u pass element it will fetch the loctor of the extact element 
            
            break;
        }
    }
})

test.only("AutoSuggestion",async ({page}) => {

    await page.goto("https://www.amazon.in/",{waitUntil:"load"});

    await page.locator("input#twotabsearchtextbox").fill("shoes");

    await page.waitForTimeout(2000);

    await page.locator('//div[@role="row"]').first().waitFor();

   let option =  await page.locator('//div[@role="row"]').all();

   for (const element of option) {
        
   let text = await element.textContent()

   if(text.includes("men sports"))
   {
    await element.click();
    //await page.waitForTimeout(5000);
    console.log(text);
    break;
   }
        
   }
    
})