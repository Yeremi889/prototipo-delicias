import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { colones } from '../../utils/format.js';
import { total } from '../../utils/calculos.js';
import TopBar from '../../components/TopBar.jsx';
import Segmented from '../../components/Segmented.jsx';
import StatusTag from '../../components/StatusTag.jsx';
import Button from '../../components/Button.jsx';
import Icon from '../../components/Icon.jsx';

export default function Facturas() {
  const { comprobantes, pedidos, avisar } = useApp();
  const [params, setParams] = useSearchParams();
  const vista = params.get('vista') || 'emitidos';
  const pendientes = pedidos.filter((p) => p.estado === 'Pagado');
  const validos = comprobantes.filter((c) => c.tipo !== 'Nota de crédito' && !c.anulado);
  const ventas = validos.reduce((a, c) => a + c.total, 0);

  return (
    <>
      <TopBar title="Facturación electrónica" subtitle="Comprobantes versión 4.4 enviados a Hacienda" />
      <div className="screen-body">
        <Segmented label="Vista de facturación" value={vista} onChange={(v) => setParams({ vista: v })}
          options={[{ value: 'emitidos', label: 'Emitidos' }, { value: 'pendientes', label: `Por emitir (${pendientes.length})` }, { value: 'reporte', label: 'Reporte' }]} />

        {vista === 'emitidos' && (
          <div className="list">
            {comprobantes.map((c) => (
              <Link key={c.id} to={`/panel/facturas/${c.id}`} className="item">
                <span className="item-icon"><Icon name="file" /></span>
                <div className="item-main">
                  <div className="item-top"><strong>{c.id}</strong><StatusTag>{c.anulado ? 'Anulado' : c.estado}</StatusTag></div>
                  <small>{c.tipo}, {c.cliente}, {c.fecha.slice(0, 5)}, {colones(c.total)}</small>
                </div>
              </Link>
            ))}
          </div>
        )}

        {vista === 'pendientes' && (
          <div className="list">
            {pendientes.map((p) => (
              <Link key={p.id} to={`/panel/pedidos/${p.id}/emitir`} className="item">
                <span className="item-icon"><Icon name="receipt" /></span>
                <div className="item-main">
                  <div className="item-top"><strong>{p.cliente}</strong><StatusTag>Pendiente</StatusTag></div>
                  <small>{p.id}, pagado por {p.medioPago}, {colones(total(p.items))}</small>
                </div>
              </Link>
            ))}
            {!pendientes.length && <p className="empty">Todos los pedidos pagados ya tienen comprobante.</p>}
          </div>
        )}

        {vista === 'reporte' && (
          <>
            <div className="card highlight">
              <small className="muted">Ventas de febrero con IVA</small>
              <strong className="big">{colones(ventas)}</strong>
              <small className="muted">IVA cobrado {colones(ventas - ventas / 1.13)}</small>
            </div>
            <div className="card">
              <table className="table">
                <thead><tr><th>Tipo</th><th className="num">Cantidad</th><th className="num">Monto</th></tr></thead>
                <tbody>
                  {['Factura', 'Tiquete', 'Nota de crédito'].map((t) => {
                    const x = comprobantes.filter((c) => c.tipo === t);
                    return <tr key={t}><td>{t}</td><td className="num">{x.length}</td><td className="num">{colones(x.reduce((a, c) => a + c.total, 0))}</td></tr>;
                  })}
                </tbody>
              </table>
            </div>
            <Button variant="secondary" onClick={() => avisar('Reporte enviado a su correo')}>Enviar reporte a mi correo</Button>
          </>
        )}
      </div>
    </>
  );
}
