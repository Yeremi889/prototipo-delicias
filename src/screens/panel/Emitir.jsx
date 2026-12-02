import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { platillo, impuesto, total } from '../../utils/calculos.js';
import { colones } from '../../utils/format.js';
import TopBar from '../../components/TopBar.jsx';
import Button from '../../components/Button.jsx';
import Icon from '../../components/Icon.jsx';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';

export default function Emitir() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pedidos, dispatch, avisar } = useApp();
  const [confirmar, setConfirmar] = useState(false);
  const p = pedidos.find((x) => x.id === id);
  if (!p) return <p className="empty">Pedido no encontrado.</p>;

  const elegir = (tipo) => {
    if (tipo === 'Factura' && !p.cedula) return avisar('Este cliente no dio cédula, se emite tiquete');
    dispatch({ type: 'cambiarTipo', id: p.id, tipo });
  };
  const emitir = () => { setConfirmar(false); navigate(`/panel/facturas/enviando/${p.id}`, { replace: true }); };

  return (
    <>
      <TopBar title="Emitir comprobante" subtitle={`${p.id}, ${p.cliente}`} back />
      <div className="screen-body">
        <h2 className="section-title">Tipo de comprobante</h2>
        <div className="options">
          {[['Factura', 'Factura electrónica', 'Cliente con cédula'], ['Tiquete', 'Tiquete electrónico', 'Consumidor final']].map(([v, t, d]) => (
            <button key={v} className="option" aria-pressed={p.tipo === v} onClick={() => elegir(v)}>
              <span className="radio" /><span><strong>{t}</strong><small>{d}</small></span>
            </button>
          ))}
        </div>

        <h2 className="section-title">Receptor</h2>
        <div className="card"><strong>{p.cliente}</strong><small className="muted block">{p.cedula ? `${p.cedula}, ${p.correo}` : 'Sin cédula'}</small></div>

        <h2 className="section-title">Detalle</h2>
        <div className="card">
          <table className="table">
            <tbody>
              {Object.entries(p.items).map(([k, q]) => (
                <tr key={k}><td>{platillo(k).nombre}<small className="muted block">{q} porciones, CABYS {platillo(k).cabys}, IVA 13%</small></td><td className="num">{colones(q * platillo(k).precio)}</td></tr>
              ))}
              <tr className="sub"><td>IVA</td><td className="num">{colones(impuesto(p.items))}</td></tr>
              <tr className="tot"><td>Total</td><td className="num">{colones(total(p.items))}</td></tr>
            </tbody>
          </table>
          <p className="pay"><Icon name="phone" size={16} /> Pagado por {p.medioPago}</p>
        </div>
        <Button onClick={() => setConfirmar(true)}>Emitir y enviar al cliente</Button>
      </div>
      <ConfirmDialog open={confirmar} title={`Emitir ${p.tipo === 'Factura' ? 'factura' : 'tiquete'}`} confirmText="Emitir" onConfirm={emitir} onCancel={() => setConfirmar(false)}>
        Se enviará a Hacienda y al cliente. Después no se puede editar, solo anular con una nota de crédito.
      </ConfirmDialog>
    </>
  );
}
