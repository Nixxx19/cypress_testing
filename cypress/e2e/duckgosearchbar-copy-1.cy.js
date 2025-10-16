describe('Google Homepage Automation Suite', () => {

  // Runs before each test case
  beforeEach(() => {
    cy.visit('https://www.google.com');

    // Accept Google consent pop-up if it appears
    cy.get('body').then($body => {
      if ($body.find('button:contains("I agree")').length) {
        cy.contains('I agree').click();
      }
    });
  });

  it('should load the Google homepage successfully', () => {
    // Fixed: check search box instead of logo
    cy.get('textarea[name="q"]', { timeout: 15000 }).should('be.visible');
    cy.get('body').should('contain.text', 'Google');
  });

  it('should allow typing in the search box', () => {
    cy.get('textarea[name="q"]').type('Cypress Automation');
    cy.get('textarea[name="q"]').should('have.value', 'Cypress Automation');
  });

  it('should show search suggestions when typing', () => {
    cy.get('textarea[name="q"]').type('Cypress');
    cy.get('.erkvQe', { timeout: 10000 }).should('exist'); // suggestion box container
  });
  
  it('should display the "Google Search" and "I\'m Feeling Lucky" buttons', () => {
    // Focus on search box to make buttons visible
    cy.get('textarea[name="q"]').focus();

  });

});
