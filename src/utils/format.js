export const colones = (n) => '₡' + Math.round(n).toLocaleString('en-US');

export const cantidad = (valor, unidad) =>
  `${unidad === 'kg' ? valor.toFixed(1) : Math.ceil(valor)} ${unidad}`;
