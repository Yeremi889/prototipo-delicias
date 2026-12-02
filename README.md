# Las Delicias de Ivannia, prototipo navegable

Prototipo de la solución de pedidos, insumos, inventario y facturación electrónica para Las Delicias de Ivannia, un emprendimiento de comidas para eventos. Entregable 6 del Proyecto 3 de Administración de Proyectos


## Qué se puede recorrer

| Vista | Pantallas | Historias |
|---|---|---|
| Cliente | Chat con el chatbot, toma del pedido, datos de factura y recepción del comprobante | US-001 a US-010, US-051 |
| Propietaria | Resumen, pedidos, detalle del pedido, insumos, inventario e indicadores | US-011 a US-050 |
| Facturación (CR-001) | Comprobantes emitidos, por emitir, emisión, envío a Hacienda, nota de crédito y reporte de ventas e IVA | US-052 a US-060 |

Recorrido sugerido. Entrar como cliente y hacer un pedido, cambiar a la vista de doña Ivannia, abrir el pedido P-0142 y emitir la factura electrónica.

## Tecnologías

- React 18 con Vite
- React Router (HashRouter, para GitHub Pages)
- CSS propio
- GitHub Actions para publicar en GitHub Pages

## Estructura

```
src/
  components/   piezas reutilizables (barra superior, navegación, botones, etiquetas, diálogo, avisos)
  screens/      pantallas de la vista del cliente y del panel de la propietaria
  data/         datos de ejemplo (menú, recetas, pedidos, inventario, comprobantes)
  state/        estado global con useReducer y Context
  utils/        cálculos (totales, IVA, insumos por pedido) y formatos
  styles/       variables de diseño, estilos base, componentes y pantallas
```

## Cómo correrlo

```bash
npm install
npm run dev
```

Para generar la versión de producción.

```bash
npm run build
npm run preview
```

## Publicación

Cada push a `main` ejecuta el flujo `.github/workflows/deploy.yml`, que compila el proyecto y lo publica en GitHub Pages. En el repositorio, Settings, Pages, la fuente debe ser GitHub Actions.

## Decisiones de diseño

- Un solo color de acento y neutros cálidos, para que la atención vaya a los datos y a los botones.
- Barra de navegación inferior al alcance del pulgar y botón de volver en todas las pantallas de detalle.
- Confirmación antes de las acciones que no se pueden deshacer (emitir un comprobante o una nota de crédito).
- Estado visible de cada pedido y de cada comprobante, y pasos visibles del envío a Hacienda.
- Botones de al menos 44 px, contraste alto y foco visible con teclado.

## Autores

Yeremi Calvo Porras y Jeanpooll Domenech Cerdas.
