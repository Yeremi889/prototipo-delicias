import { PLATILLOS, RECETAS, MARGEN_SEGURIDAD, IVA } from '../data/platillos.js';

export const platillo = (id) => PLATILLOS.find((p) => p.id === id);

export function subtotal(items) {
  return Object.entries(items).reduce((acc, [id, porciones]) => acc + porciones * platillo(id).precio, 0);
}

export const impuesto = (items) => subtotal(items) * IVA;
export const total = (items) => subtotal(items) * (1 + IVA);

// Ingredientes que necesita un pedido, con margen de seguridad
export function insumosDelPedido(items) {
  const res = {};
  Object.entries(items).forEach(([id, porciones]) => {
    RECETAS[id].forEach(([nombre, unidad, porPorcion]) => {
      res[nombre] = res[nombre] || { nombre, unidad, cantidad: 0 };
      res[nombre].cantidad += porPorcion * porciones * (1 + MARGEN_SEGURIDAD);
    });
  });
  return Object.values(res);
}
