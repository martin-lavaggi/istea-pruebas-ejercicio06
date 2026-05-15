describe('Filtro Todos los descuentos en Celulares', () => {
  it('todos los productos del listado tienen descuento', () => {
    // Paso 1: Ingresar al listado de Celulares
    cy.visit('https://tienda.personal.com.ar/celulares/liberados');

    // Paso 2: Aplicar el filtro 'Todos los descuentos'
    cy.contains('Todos los descuentos').click();

    // Paso 3: Verificar que cada producto muestre dos precios (original + con descuento)
    cy.get('a[href*="/celulares/"][href*="/f"]').each(($producto) => {
      const precios = $producto.find('*').filter((_, el) =>
        /^\$[\d.]+$/.test(el.textContent.trim()),
      );
      expect(precios.length, 'cantidad de precios visibles').to.be.gte(2);
    });
  });
});
