import { useApp } from '../../state/AppState.jsx';
import { INVENTARIO } from '../../data/inventario.js';
import TopBar from '../../components/TopBar.jsx';
import StatusTag from '../../components/StatusTag.jsx';
import Button from '../../components/Button.jsx';

const fmt = (v, u) => `${u === 'kg' ? v.toFixed(1) : Math.ceil(v)} ${u}`;

export default function Inventario() {
  const { avisar } = useApp();
  const faltantes = INVENTARIO.filter((r) => r.hay < r.ocupa);
  return (
    <>
      <TopBar title="Inventario" subtitle="Existencias contra lo que ocupan los eventos de la semana" />
      <div className="screen-body">
        <div className="card">
          {INVENTARIO.map((r) => {
            const pct = Math.min(100, (r.hay / Math.max(r.hay, r.ocupa)) * 100);
            const falta = r.hay < r.ocupa;
            return (
              <div key={r.ingrediente} className="stock">
                <div className="stock-top"><span>{r.ingrediente}</span><StatusTag>{falta ? 'Falta' : 'Bien'}</StatusTag></div>
                <div className="meter"><i className={falta ? 'warn' : ''} style={{ width: `${pct}%` }} /></div>
                <small className="muted">Hay {fmt(r.hay, r.unidad)}, se ocupan {fmt(r.ocupa, r.unidad)}</small>
              </div>
            );
          })}
        </div>
        <h2 className="section-title">Lista de compras</h2>
        <div className="card">
          <ul className="plain">{faltantes.map((r) => <li key={r.ingrediente}><span>{r.ingrediente}</span><strong>{fmt(r.ocupa - r.hay, r.unidad)}</strong></li>)}</ul>
        </div>
        <Button onClick={() => avisar('Lista de compras enviada a su WhatsApp')}>Enviar lista a mi WhatsApp</Button>
      </div>
    </>
  );
}
