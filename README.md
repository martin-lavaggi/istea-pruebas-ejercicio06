# Ejercicio 06 - Testing automatizado E2E

Proyecto de pruebas automatizadas E2E sobre tienda.personal.com.ar usando Cypress.

## Contenido

- casos.md: los 5 casos de prueba en formato Título / Descripción / Precondiciones / Resultado esperado.
- defectos.md: defectos detectados al ejecutar el caso 1 obligatorio, en formato Título / Descripción / Resultado esperado / Datos de ambiente y usuario / Evidencia.
- cypress/e2e/: los 5 specs automatizados de Cypress.

## Cómo correr

```
npm install
npm test
```

## Resultado esperado al correr

- carrito.cy.js, filtroDescuentos.cy.js, filtroRangoPrecio.cy.js, irAMarket.cy.js: pasan.
- edge40.cy.js: falla en la última aserción. La falla es la evidencia automatizada del Defecto N° 2 documentado en defectos.md.

## Stack

- Node 20+
- Cypress 15
