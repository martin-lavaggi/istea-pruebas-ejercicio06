describe('Agregar un producto al carrito', () => {
  it('el producto agregado queda visible en el carrito', () => {
    // Paso 1: Ingresar al detalle de un celular
    cy.visit('https://tienda.personal.com.ar/celulares/motorola/motorola-moto-g06-64-gb/f');

    // Paso 2: Presionar el botón 'Comprar'
    cy.contains('button', 'Comprar').should('be.visible').click();
    cy.url({ timeout: 15000 }).should('include', '/cart');

    // Paso 3: Verificar que el producto aparece en el carrito
    cy.contains('Eliminar').should('be.visible');
  });
});
