import { useSearchParams } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { PLATILLOS, RECETAS, MARGEN_SEGURIDAD } from '../../data/platillos.js';
import { insumosDelPedido } from '../../utils/calculos.js';
import { cantidad } from '../../utils/format.js';
import TopBar from '../../components/TopBar.jsx';

export default function Insumos() {
  const { pedidos } = useApp();
  const [params, setParams] = useSearchParams();
  const activos = pedidos.filter((p) => p.estado !== 'Facturado');
  const id = params.get('pedido') || activos[0]?.id;
  const p = pedidos.find((x) => x.id === id);
  const insumos = insumosDelPedido(p.items);

  return (
    <>
      <TopBar title="Insumos" subtitle="Cálculo por pedido a partir de las recetas" />
      <div className="screen-body">
        <div className="chips" role="tablist" aria-label="Elegir pedido">
          {activos.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setParams({ pedido: x.id })}>
              {x.id} · {x.dia} {x.mes}
            </button>
          ))}
        </div>
        <div className="card">
          <div className="card-title"><strong>{p.cliente}</strong><small className="muted">{p.personas} personas, margen de {MARGEN_SEGURIDAD * 100}%</small></div>
          <table className="table">
            <thead><tr><th>Ingrediente</th><th className="num">Cantidad</th></tr></thead>
            <tbody>{insumos.map((i) => <tr key={i.nombre}><td>{i.nombre}</td><td className="num">{cantidad(i.cantidad, i.unidad)}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 className="section-title">Recetas por porción</h2>
        {PLATILLOS.map((x) => (
          <details key={x.id} className="card accordion">
            <summary><strong>{x.nombre}</strong></summary>
            <ul className="plain">{RECETAS[x.id].map(([n, u, c]) => <li key={n}><span>{n}</span><span className="muted">{c} {u}</span></li>)}</ul>
          </details>
        ))}
      </div>
    </>
  );
}
