import{test} from "@playwright/test"

test.beforeAll("beforeall",async({page})=>{

    console.log("database connection");
    
})
test.afterAll("b",async({page})=>{

    console.log("database connection");
    
})



