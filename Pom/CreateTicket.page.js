class CreateTicket{

       /**
   * @param {import('playwright').Page} page
   */
  
       constructor(page){
        this.subjecttf = page.locator("input#subject")
        this.tasktypeDD = page.locator('//select[@name="tasktype"]')
        this.PriorityDD = page.locator('//select[@name="priority"]')
        this.discriptionTF = page.locator('//textarea[@name="description"]')
        this.sendbtn = page.getByRole("button",{name:"Send"})
       }

}

export default CreateTicket