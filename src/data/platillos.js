// Menú del negocio. Precio por porción en colones, sin IVA.
export const PLATILLOS = [
  { id: 'arroz', nombre: 'Arroz con pollo', precio: 3200, cabys: '6331000000000' },
  { id: 'lasana', nombre: 'Lasaña de carne', precio: 3800, cabys: '6331000000000' },
  { id: 'ensalada', nombre: 'Ensalada verde', precio: 1200, cabys: '6331000000000' },
];

// Receta estandarizada por porción: [ingrediente, unidad, cantidad]
export const RECETAS = {
  arroz: [['Arroz', 'kg', 0.09], ['Pollo', 'kg', 0.12], ['Chile dulce', 'kg', 0.015], ['Culantro', 'rollo', 0.02]],
  lasana: [['Pasta para lasaña', 'kg', 0.06], ['Carne molida', 'kg', 0.11], ['Queso', 'kg', 0.05], ['Salsa de tomate', 'kg', 0.06]],
  ensalada: [['Lechuga', 'unidad', 0.12], ['Tomate', 'kg', 0.04], ['Pepino', 'kg', 0.03]],
};

export const MARGEN_SEGURIDAD = 0.05;
export const IVA = 0.13;
