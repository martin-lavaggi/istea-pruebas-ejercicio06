describe('Compra de Edge 40 en tienda.personal.com.ar', () => {
  it('compra el Edge 40 más barato con accesorios y 6 cuotas sin interés', () => {
    // Paso 1: Ingresar al sitio
    cy.visit('https://tienda.personal.com.ar/');

    // Paso 2: Buscar 'edge 40'
    cy.get('input[placeholder="Buscar"]').type('edge 40{enter}');

    // Esperar a que cargue la página de resultados
    cy.url({ timeout: 15000 }).should('include', '/resultados');

    // Paso 3: Ordenar por menor precio
    cy.contains('Recomendado').first().click();
    cy.contains('Menor precio').click();

    // Paso 4: Verificar que el más barato muestre 'Incluye accesorios'
    cy.get('a[href*="/celulares/motorola/"]').first()
      .should('contain', 'Incluye accesorios');

    // Paso 5: Entrar al detalle del más barato
    cy.get('a[href*="/celulares/motorola/"]').first().click();

    // Paso 6: Verificar '6 cuotas sin interés' en detalle
    cy.contains('6 cuotas sin interés').should('be.visible');

    // Paso 7: Click en 'Comprar'
    cy.contains('button', 'Comprar').click();

    // Paso 8: Verificar redirección al formulario de datos personales
    cy.url().should('include', 'datos-personales');
  });
});
