# Defectos detectados - Ejercicio 06

Reportes en formato de clase 4: Título / Descripción / Resultado esperado / Datos de ambiente y usuario / Evidencia.

Defectos detectados al ejecutar el caso 1 del casos.md.

---

## Defecto N° 1

**Título:** Búsqueda de productos - Catálogo no contiene la línea Edge 40 - La búsqueda devuelve únicamente productos Edge 50

**Descripción:** Al ejecutar el caso 1 se ingresó el término 'edge 40' en la barra de búsqueda de la home y se presionó Enter. La página de resultados (/resultados?q=edge%2040) mostró 2 productos, ambos de la línea Edge 50: Motorola Edge 50 Fusion 256 GB y Motorola Edge 50 Ultra 512 GB. No se encontró ningún producto Edge 40 en el catálogo.

**Resultado esperado:** La búsqueda debe devolver al menos un producto de la línea Edge 40, según la precondición del caso 1 ('el catálogo con al menos un Edge 40 publicado').

**Datos de ambiente y usuario:**
- Navegador: Cypress 15 (Electron)
- Sistema operativo: Linux Ubuntu
- URL: https://tienda.personal.com.ar/
- Usuario: sin login (sesión anónima)
- Datos de entrada: término de búsqueda 'edge 40'

**Evidencia:** Reproducible al ingresar el término 'edge 40' en la barra de búsqueda de tienda.personal.com.ar. La página de resultados muestra los dos productos Edge 50 mencionados, sin ningún producto Edge 40 en el catálogo.

---

## Defecto N° 2

**Título:** Flujo de compra - Botón 'Comprar' en la página de detalle - Redirige al carrito en lugar de al formulario de datos personales

**Descripción:** Al ejecutar el caso 1, después de seleccionar un producto del listado y presionar el botón 'Comprar' en la página de detalle (URL .../motorola-edge-50-fusion/f), el sitio redirige al usuario a /cart (vista del carrito) en lugar de a un formulario de datos personales. En la página /cart, el botón 'Iniciar compra' abre un modal en línea con un único campo solicitando el DNI, sin pasar por una pantalla dedicada a datos personales.

**Resultado esperado:** Al presionar 'Comprar' en la página de detalle, el sitio debe redirigir al usuario al formulario de datos personales, según el resultado esperado del caso 1.

**Datos de ambiente y usuario:**
- Navegador: Cypress 15 (Electron)
- Sistema operativo: Linux Ubuntu
- URL: https://tienda.personal.com.ar/celulares/motorola/motorola-edge-50-fusion/f
- Usuario: sin login (sesión anónima)
- Datos de entrada: producto Motorola Edge 50 Fusion 256 GB agregado, click en botón 'Comprar'

**Evidencia:** Reproducible al ejecutar `npm test` sobre el spec cypress/e2e/edge40.cy.js. La aserción `cy.url().should('include', 'datos-personales')` falla y registra la URL real `https://tienda.personal.com.ar/cart`. Cypress genera el screenshot automáticamente en cypress/screenshots/edge40.cy.js/ al fallar la corrida.
