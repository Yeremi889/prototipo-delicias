import { Link } from 'react-router-dom';
import DateBadge from '../../components/DateBadge.jsx';
import StatusTag from '../../components/StatusTag.jsx';
import { colones } from '../../utils/format.js';
import { total } from '../../utils/calculos.js';

export default function PedidoItem({ pedido: p }) {
  return (
    <Link to={`/panel/pedidos/${p.id}`} className="item">
      <DateBadge dia={p.dia} mes={p.mes} />
      <div className="item-main">
        <div className="item-top"><strong>{p.cliente}</strong><StatusTag>{p.estado}</StatusTag></div>
        <small>{p.diaSemana} {p.hora}, {p.personas} personas, {colones(total(p.items))}</small>
      </div>
    </Link>
  );
}
