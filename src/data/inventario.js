// Existencias actuales y necesidad para los eventos de la semana
export const INVENTARIO = [
  { ingrediente: 'Arroz', unidad: 'kg', hay: 8, ocupa: 3.8 },
  { ingrediente: 'Pollo', unidad: 'kg', hay: 2.6, ocupa: 5 },
  { ingrediente: 'Lechuga', unidad: 'unidad', hay: 3, ocupa: 4.8 },
  { ingrediente: 'Tomate', unidad: 'kg', hay: 2.5, ocupa: 1.7 },
  { ingrediente: 'Pasta para lasaña', unidad: 'kg', hay: 2, ocupa: 1.6 },
  { ingrediente: 'Carne molida', unidad: 'kg', hay: 4, ocupa: 2.9 },
];

// Indicadores del Business Case contra su meta
export const INDICADORES = [
  { nombre: 'Horas por semana en pedidos e insumos', valor: 3.5, unidad: 'h', meta: 3, mejorSiMenor: true, max: 10 },
  { nombre: 'Sobrantes por evento', valor: 6, unidad: '%', meta: 8, mejorSiMenor: true, max: 20 },
  { nombre: 'Compras de emergencia en el mes', valor: 1, unidad: '', meta: 2, mejorSiMenor: true, max: 6 },
  { nombre: 'Pedidos sin errores', valor: 97, unidad: '%', meta: 95, mejorSiMenor: false, max: 100 },
];
