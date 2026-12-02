import { Link } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { colones } from '../../utils/format.js';
import { total } from '../../utils/calculos.js';
import TopBar from '../../components/TopBar.jsx';
import Icon from '../../components/Icon.jsx';
import BrandMark from '../../components/BrandMark.jsx';
import PedidoItem from './PedidoItem.jsx';

export default function Resumen() {
  const { pedidos, comprobantes } = useApp();
  const porFacturar = pedidos.filter((p) => p.estado === 'Pagado');
  const proximos = pedidos.filter((p) => p.estado !== 'Facturado').sort((a, b) => a.dia - b.dia);
  const ventas = comprobantes.filter((c) => c.tipo !== 'Nota de crédito' && !c.anulado).reduce((a, c) => a + c.total, 0);
  const porCobrar = pedidos.filter((p) => ['Confirmado', 'Anticipo pagado'].includes(p.estado)).reduce((a, p) => a + total(p.items) / 2, 0);

  return (
    <>
      <TopBar title="Buenos días, doña Ivannia" subtitle="Martes 16 de febrero" right={<BrandMark size={34} />} />
      <div className="screen-body">
        <div className="stats">
          <div className="stat"><span>Ventas de febrero</span><strong>{colones(ventas)}</strong></div>
          <div className="stat"><span>Por cobrar</span><strong>{colones(porCobrar)}</strong></div>
          <div className="stat"><span>Eventos esta semana</span><strong>{proximos.filter((p) => p.dia <= 21).length}</strong></div>
        </div>

        <h2 className="section-title">Atención</h2>
        <Link to="/panel/inventario" className="alert alert-warn">
          <Icon name="cart" size={20} /><span>Faltan 2.4 kg de pollo para el evento del sábado 20/02.</span><Icon name="arrow" size={18} />
        </Link>
        {porFacturar.length > 0 && (
          <Link to="/panel/facturas?vista=pendientes" className="alert alert-acc">
            <Icon name="receipt" size={20} /><span>{porFacturar.length} pedido pagado sin comprobante electrónico.</span><Icon name="arrow" size={18} />
          </Link>
        )}

        <div className="section-head">
          <h2 className="section-title">Próximos eventos</h2>
          <Link to="/panel/pedidos" className="link">Ver todos</Link>
        </div>
        <div className="list">{proximos.map((p) => <PedidoItem key={p.id} pedido={p} />)}</div>

        <Link to="/panel/indicadores" className="row-link">
          <Icon name="chart" size={20} /><span>Indicadores del mes</span><Icon name="arrow" size={18} />
        </Link>
      </div>
    </>
  );
}
