class Contactpage{

        /**
   * @param {import('playwright').Page} signin
   */

        constructor(signin)
        {
            this.createbutton = signin.getByRole("button",{name:/create/i})
            this.NotsetDD = signin.locator('//span[@class="select2 select2-container select2-container--bootstrap select2-container--below select2-container--focus"] ')
            this.Mroption = signin.locator('//li[contains(text(),"Mr.")]')

        }
  

}

export default Contactpage