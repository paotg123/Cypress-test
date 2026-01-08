describe("Test suite", () => {

    beforeEach(() => {
        cy.visit("https://opensource-demo.orangehrmlive.com/")
    })

    it("somek test", () => {
        cy.get(".orangehrm-login-logo img").should("be.visible")
        cy.get('input[name="username"]')
        .should('be.visible')
        .and('have.value', '')
        .and('have.attr', 'placeholder', 'Username');
        cy.get(".oxd-button--main").should("be.visible")
    })   


    
})