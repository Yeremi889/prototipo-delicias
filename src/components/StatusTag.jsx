const TONO = {
  Facturado: 'ok', Aceptado: 'ok', Bien: 'ok',
  Pagado: 'acc',
  'Anticipo pagado': 'warn', Falta: 'warn', Pendiente: 'warn',
  Rechazado: 'err', Anulado: 'err',
};

export default function StatusTag({ children }) {
  return <span className={`tag tag-${TONO[children] || 'neutral'}`}>{children}</span>;
}
