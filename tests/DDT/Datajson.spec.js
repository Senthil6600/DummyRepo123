import {test} from "@playwright/test"
import fs from "fs"

let datafile = fs.readFileSync("C:/Users/Admin/Desktop/PlayWright/Testdata/Singlesetdata.json")

let data = JSON.parse(datafile)

test("Singledata",async ({page}) => {

    console.log(data.greet);
    
})

