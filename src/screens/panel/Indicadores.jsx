import { INDICADORES } from '../../data/inventario.js';
import TopBar from '../../components/TopBar.jsx';
import StatusTag from '../../components/StatusTag.jsx';

export default function Indicadores() {
  return (
    <>
      <TopBar title="Indicadores de febrero" subtitle="Metas del Business Case" back="/panel" />
      <div className="screen-body">
        {INDICADORES.map((k) => {
          const cumple = k.mejorSiMenor ? k.valor <= k.meta : k.valor >= k.meta;
          return (
            <div key={k.nombre} className="card kpi">
              <div className="kpi-top"><span>{k.nombre}</span><StatusTag>{cumple ? 'Bien' : 'Falta'}</StatusTag></div>
              <strong className="kpi-value">{k.valor}{k.unidad && ` ${k.unidad}`}</strong>
              <div className="meter">
                <i className={cumple ? '' : 'warn'} style={{ width: `${(k.valor / k.max) * 100}%` }} />
                <b className="meter-goal" style={{ left: `${(k.meta / k.max) * 100}%` }} title="Meta" />
              </div>
              <small className="muted">Meta {k.mejorSiMenor ? 'de' : 'de al menos'} {k.meta}{k.unidad && ` ${k.unidad}`}{k.mejorSiMenor ? ' o menos' : ''}</small>
            </div>
          );
        })}
      </div>
    </>
  );
}
