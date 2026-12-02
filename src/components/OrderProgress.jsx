import { ESTADOS } from '../data/pedidos.js';

// Muestra en qué etapa va el pedido, de confirmado a facturado
export default function OrderProgress({ estado }) {
  const actual = ESTADOS.indexOf(estado);
  return (
    <ol className="progress" aria-label={`Estado del pedido, ${estado}`}>
      {ESTADOS.map((e, i) => (
        <li key={e} className={i <= actual ? 'done' : ''}>
          <span className="progress-dot" />
          <span className="progress-label">{e}</span>
        </li>
      ))}
    </ol>
  );
}
