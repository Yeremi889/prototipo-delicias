import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { colones } from '../../utils/format.js';
import TopBar from '../../components/TopBar.jsx';
import StatusTag from '../../components/StatusTag.jsx';
import Button from '../../components/Button.jsx';
import BrandMark from '../../components/BrandMark.jsx';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';

export default function Comprobante() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { comprobantes, dispatch, avisar } = useApp();
  const [anular, setAnular] = useState(false);
  const c = comprobantes.find((x) => x.id === id);
  if (!c) return <p className="empty">Comprobante no encontrado.</p>;
  const clave = `506160227003101456789001000010100000${c.id.slice(3)}1000000${c.id.slice(-3)}`;

  const notaCredito = () => {
    dispatch({ type: 'notaCredito', id: c.id });
    setAnular(false);
    avisar('Nota de crédito aceptada por Hacienda');
    navigate('/panel/facturas', { replace: true });
  };

  return (
    <>
      <TopBar title={c.id} subtitle={c.tipo === 'Nota de crédito' ? 'Nota de crédito electrónica' : `${c.tipo} electrónic${c.tipo === 'Factura' ? 'a' : 'o'}`} back="/panel/facturas" />
      <div className="screen-body">
        <div className="receipt">
          <div className="receipt-head"><BrandMark size={32} /><div><strong>Las Delicias de Ivannia</strong><small className="muted block">Comprobante electrónico versión 4.4</small></div></div>
          <dl className="dl">
            <dt>Estado en Hacienda</dt><dd><StatusTag>{c.anulado ? 'Anulado' : c.estado}</StatusTag></dd>
            <dt>Cliente</dt><dd>{c.cliente}</dd>
            <dt>Pedido</dt><dd>{c.pedido}</dd>
            <dt>Fecha</dt><dd>{c.fecha}</dd>
            {c.referencia && (<><dt>Anula a</dt><dd>{c.referencia}</dd></>)}
          </dl>
          <div className="receipt-total"><span>Total</span><strong>{colones(c.total)}</strong></div>
          <small className="muted">Clave numérica</small>
          <p className="mono">{clave}</p>
        </div>
        <Button variant="secondary" onClick={() => avisar('Comprobante reenviado por WhatsApp y correo')}>Reenviar al cliente</Button>
        {c.tipo !== 'Nota de crédito' && !c.anulado && <Button variant="ghost" onClick={() => setAnular(true)}>Emitir nota de crédito</Button>}
      </div>
      <ConfirmDialog open={anular} title="Nota de crédito" confirmText="Emitir nota de crédito" onConfirm={notaCredito} onCancel={() => setAnular(false)}>
        Anula {c.id} por {colones(c.total)}. Úsela si el evento se canceló o si devolvió el anticipo.
      </ConfirmDialog>
    </>
  );
}
