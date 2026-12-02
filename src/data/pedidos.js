// Datos de ejemplo. Clientes y montos ficticios.
export const ESTADOS = ['Confirmado', 'Anticipo pagado', 'Pagado', 'Facturado'];

export const PEDIDOS = [
  { id: 'P-0142', cliente: 'Oficinas Verdemar S.A.', dia: 20, mes: 'feb', diaSemana: 'Sábado', hora: '12:00', personas: 40,
    items: { arroz: 40, ensalada: 40 }, estado: 'Pagado', cedula: '3-101-456789', correo: 'compras@verdemar.cr',
    tipo: 'Factura', medioPago: 'SINPE Móvil', comprobante: null, canal: 'WhatsApp' },
  { id: 'P-0141', cliente: 'Andrea Solís', dia: 21, mes: 'feb', diaSemana: 'Domingo', hora: '13:00', personas: 25,
    items: { lasana: 25 }, estado: 'Anticipo pagado', cedula: '', correo: '', tipo: 'Tiquete', medioPago: 'Transferencia',
    comprobante: null, canal: 'WhatsApp' },
  { id: 'P-0139', cliente: 'Escuela Los Robles', dia: 19, mes: 'feb', diaSemana: 'Viernes', hora: '11:30', personas: 60,
    items: { arroz: 60 }, estado: 'Facturado', cedula: '3-002-112233', correo: 'admin@losrobles.ed.cr', tipo: 'Factura',
    medioPago: 'Transferencia', comprobante: 'FE-00000120', canal: 'Llamada' },
  { id: 'P-0137', cliente: 'Carlos Mora', dia: 27, mes: 'feb', diaSemana: 'Sábado', hora: '18:00', personas: 30,
    items: { lasana: 30, ensalada: 30 }, estado: 'Confirmado', cedula: '', correo: '', tipo: 'Tiquete', medioPago: '',
    comprobante: null, canal: 'WhatsApp' },
];
