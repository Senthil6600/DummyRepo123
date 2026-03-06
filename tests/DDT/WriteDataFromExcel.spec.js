import{test}from"@playwright/test"
import excel from "exceljs"
import path from "path"

test("WriteDataToExcel",async ({page}) => {

    let book = new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../../Testdata/Exceldata.xlsx"))
    let sheet = await book.getWorksheet("Sheet5")

    if(!sheet)
    {
       sheet =  book.addWorksheet("Sheet5")
    }

    sheet.getRow(1).getCell(1).value="hello"

   await book.xlsx.writeFile(path.join(__dirname,"../../Testdata/Exceldata.xlsx"))
})

test("WriteDataFromApp",async ({page}) => {

    let book = new excel.Workbook();

    await book.xlsx.readFile(path.join(__dirname,"../../Testdata/Exceldata.xlsx"))

  let sheet =  await book.getWorksheet("Sheet7")

  if(!sheet)
  {
    sheet = book.addWorksheet("Sheet7")
  }

  await page.goto("https://www.amazon.in/",{waitUntil:"load"})

  await page.locator("input#twotabsearchtextbox").fill("shoes");

  await page.locator('//div[@role="row"]').first().waitFor();

  let allopt = await page.locator('//div[@role="row"]').allTextContents();

  console.log(allopt);

  for (const d of allopt) {

    for(let r=1;r<=sheet.actualRowCount;r++)
    {
        let i = await allopt.indexOf(d);
        sheet.getRow(i+1).getCell(1).value=d;
    }
    
  }
  
  await book.xlsx.writeFile(path.join(__dirname,"../../Testdata/Exceldata.xlsx"));
    
})