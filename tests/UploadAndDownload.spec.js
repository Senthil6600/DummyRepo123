import { test } from "@playwright/test";
import path from "path";
import  fs  from "fs";
test("Upload", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/", { waitUntil: "load" });
    console.log(__dirname);
    var dirname = "C:/Users/Admin/Desktop/PlayWright/tests"

    await page.locator("input#singleFileInput").setInputFiles(path.join(dirname, "../uploadfiles/resume.txt"))

    await page.waitForTimeout(3000);

    await page.getByRole("button", { name: "Upload Single File" }).click();
    var file1 = (path.join(dirname, "../uploadfiles/resume.txt"))
    var file2 = (path.join(dirname, "../uploadfiles/abc.txt"))
    var dirname = "C:/Users/Admin/Desktop/PlayWright/tests"
    await page.locator("input#multipleFilesInput").setInputFiles([file1, file2])

    await page.waitForTimeout(3000);

    await page.getByRole("button", { name: "Upload Multiple File" }).click();

    await page.waitForTimeout(3000);

})

test.only("Download File",async ({page}) => {

    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0",{waitUntil:"load"})

    await page.locator("#writeArea").fill("I am downloading the file")

    await page.waitForTimeout(2000);

    await page.locator("#fileName").fill("textfile.txt")


    let [downloadfile] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button",{name:"Download"}).click()
    ])

    console.log(await downloadfile.path());
    
    await page.waitForTimeout(2000);

    console.log(__dirname)
    

    let downloadfolder = path.join(__dirname,"../DownloadFolder");

    let filename = downloadfile.suggestedFilename();

    await downloadfile.saveAs(path.join(downloadfolder,filename))

    let fullpath = path.join(downloadfolder,filename)

    
    if(fs.existsSync(fullpath))
    {
        console.log("file exists");
        
    }

    else 
    {
        console.log("file not exists");
        
    }

    
})
