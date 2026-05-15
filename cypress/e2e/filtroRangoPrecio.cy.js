describe('Filtro de precio en Celulares', () => {
  it('los campos Mínimo y Máximo retienen los valores ingresados', () => {
    const minimo = '300000';
    const maximo = '800000';

    // Paso 1: Ingresar al listado de Celulares
    cy.visit('https://tienda.personal.com.ar/celulares/liberados');

    // Paso 2: Tipear el valor mínimo y verificar que se retiene
    cy.get('[data-test-id="inputPriceFrom"]').type(minimo).should('have.value', minimo);

    // Paso 3: Tipear el valor máximo y verificar que se retiene
    cy.get('[data-test-id="inputPriceTo"]').type(maximo).should('have.value', maximo);
  });
});
