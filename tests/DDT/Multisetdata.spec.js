import {test} from "@playwright/test"
import fs from "fs"
import path from "path"

let datafile = fs.readFileSync(path.join(__dirname,"../../Testdata/Multisetdata.json"))

let data = JSON.parse(datafile)

test("Multiset",async ({page}) => {

    data.forEach(d => {

        console.log(d.greet);
        
        
    });
    
})
