import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { platillo, subtotal, impuesto, total } from '../../utils/calculos.js';
import { colones } from '../../utils/format.js';
import TopBar from '../../components/TopBar.jsx';
import OrderProgress from '../../components/OrderProgress.jsx';
import DateBadge from '../../components/DateBadge.jsx';
import Button from '../../components/Button.jsx';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';

export default function PedidoDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pedidos, dispatch, avisar } = useApp();
  const [confirmar, setConfirmar] = useState(false);
  const p = pedidos.find((x) => x.id === id);
  if (!p) return <p className="empty">Pedido no encontrado.</p>;

  const registrarPago = () => { dispatch({ type: 'registrarPago', id: p.id }); setConfirmar(false); avisar('Pago registrado'); };

  return (
    <>
      <TopBar title={p.id} subtitle={`Recibido por ${p.canal}`} back="/panel/pedidos" />
      <div className="screen-body">
        <div className="card card-row">
          <DateBadge dia={p.dia} mes={p.mes} />
          <div><strong>{p.cliente}</strong><small className="muted block">{p.diaSemana} a las {p.hora}, {p.personas} personas</small></div>
        </div>
        <OrderProgress estado={p.estado} />

        <h2 className="section-title">Platillos</h2>
        <div className="card">
          <table className="table">
            <tbody>
              {Object.entries(p.items).map(([k, q]) => (
                <tr key={k}><td>{platillo(k).nombre}</td><td className="num muted">{q}</td><td className="num">{colones(q * platillo(k).precio)}</td></tr>
              ))}
              <tr className="sub"><td>Subtotal</td><td /><td className="num">{colones(subtotal(p.items))}</td></tr>
              <tr className="sub"><td>IVA 13%</td><td /><td className="num">{colones(impuesto(p.items))}</td></tr>
              <tr className="tot"><td>Total</td><td /><td className="num">{colones(total(p.items))}</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="section-title">Datos para el comprobante</h2>
        <dl className="card dl">
          <dt>Tipo</dt><dd>{p.tipo === 'Factura' ? 'Factura electrónica' : 'Tiquete electrónico'}</dd>
          {p.cedula ? (<><dt>Cédula</dt><dd>{p.cedula}</dd><dt>Correo</dt><dd>{p.correo}</dd></>) : (<><dt>Receptor</dt><dd>Consumidor final</dd></>)}
          {p.medioPago && (<><dt>Medio de pago</dt><dd>{p.medioPago}</dd></>)}
        </dl>

        {p.estado === 'Pagado' && <Button onClick={() => navigate(`/panel/pedidos/${p.id}/emitir`)}>Emitir {p.tipo === 'Factura' ? 'factura electrónica' : 'tiquete electrónico'}</Button>}
        {p.estado === 'Facturado' && <Button variant="secondary" onClick={() => navigate(`/panel/facturas/${p.comprobante}`)}>Ver comprobante {p.comprobante}</Button>}
        {['Confirmado', 'Anticipo pagado'].includes(p.estado) && <Button onClick={() => setConfirmar(true)}>Registrar pago del saldo</Button>}
        <Button variant="ghost" onClick={() => navigate(`/panel/insumos?pedido=${p.id}`)}>Ver insumos de este pedido</Button>
      </div>
      <ConfirmDialog open={confirmar} title="Registrar pago" confirmText="Sí, registrar pago" onConfirm={registrarPago} onCancel={() => setConfirmar(false)}>
        ¿Confirma que recibió el saldo de {colones(total(p.items) / 2)} por {p.medioPago || 'SINPE Móvil'}?
      </ConfirmDialog>
    </>
  );
}
