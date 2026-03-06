class Homepage{

      /**
   * @param {import('playwright').Page} page
   */

      constructor(page)
      {
        this.createTicketLK = page.getByRole("link",{name:" Create Ticket"});
        this.ViewticketLk = page.getByRole("link",{name:"View Ticket"})
      }

}

export default Homepage