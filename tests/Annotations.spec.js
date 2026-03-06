import {chromium, test} from "@playwright/test"


// test.fail("test1",()=>{

//     console.log("test 1");
    
// })
//  test("test2",async()=>{
   
//     //test.skip(browserName==="firefox");
//     console.log("test 2");
    
//  })

test.describe("Loggin",()=>{
    test("Valid",async()=>{
  test.setTimeout(20000);
    console.log("test 3");
    
})
test("invalid",()=>{

    

    console.log("test 4");
    
})
})


