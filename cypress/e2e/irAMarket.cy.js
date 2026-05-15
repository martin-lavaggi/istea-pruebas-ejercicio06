describe('Botón Ir a Market', () => {
  it('redirige a una URL del dominio market.personal.com.ar', () => {
    // Paso 1: Ingresar al sitio
    cy.visit('https://tienda.personal.com.ar/');

    // Paso 2: Interceptar window.open
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });

    // Paso 3: Presionar el botón 'Ir a Market'
    cy.contains('button', 'Ir a Market').should('be.visible').click();

    // Paso 4: Verificar que la URL invocada pertenece a market.personal.com.ar
    cy.get('@windowOpen').should('have.been.calledWithMatch', /market\.personal\.com\.ar/);
  });
});
