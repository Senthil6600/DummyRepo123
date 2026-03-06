import{test}from"@playwright/test"
import excel from"exceljs"
import path from "path";

test("ReadSingledata",async({page})=>{

    let book = new excel.Workbook();//create a workbook using new keyword

    console.log(__dirname)

    await book.xlsx.readFile(path.join(__dirname,"../../Testdata/Exceldata.xlsx"))//pass the excel file usig readfile method and use excel extension as xlsx

    let sheet = await book.getWorksheet("Sheet1");//Case sensitive for Sheet1

   let data = await sheet.getRow(1).getCell(1).toString()//It will convert the value into string 

   //let data = await sheet.getRow(1).getCell(1).value //It will take the value present in that cell.
   console.log(data);
   





})


test("ReadMultipleData",async ({page}) => {

    let book = new excel.Workbook();

    await book.xlsx.readFile(path.join(__dirname,"../../Testdata/Exceldata.xlsx"));

    let sheet = await book.getWorksheet("Sheet2");

    for(let row =1;row <= sheet.actualRowCount;row++)
    {
        for(let c=1;c<=sheet.actualColumnCount;c++){

           let data =  await sheet.getRow(row).getCell(c).toString();

           console.log(data);
           
        }
    }
})

//http://49.249.28.218:8081/TestServer/
test.only("pass testdata to the app",async ({page}) => {
    let book = new excel.Workbook();

   await  book.xlsx.readFile(path.join(__dirname,"../../Testdata/Exceldata.xlsx"))

   let sheet = await book.getWorksheet("Sheet1")

   let alldata = [];

   for(let r=1;r<=sheet.actualRowCount;r++){

    let Row = sheet.getRow(r);
    let URL = Row.getCell(1).toString();
    let UN = Row.getCell(2).toString();
    let PWD = Row.getCell(3).toString();

    alldata.push({url:URL,un:UN,pwd:PWD})
   }

   console.log(alldata);

   for (const d of alldata) {
     
    await page.goto(d.url)

    let p2 = page.waitForEvent("popup")
    await page.getByRole("link",{name:"Small CRM"}).click();
    let page2 = await p2;

    await page2.getByRole("link",{name:"ADMIN"}).click();

    await page2.locator("#txtusername").fill(d.un);

    await page2.locator("#txtpassword").fill(d.pwd);

    await page2.getByRole("button",{name:"Login"}).click();

    await page.waitForTimeout(3000)
    
    await page2.close();
    await page.waitForTimeout(3000)
   }
   


    
})