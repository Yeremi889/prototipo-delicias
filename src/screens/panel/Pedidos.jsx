import { useState } from 'react';
import { useApp } from '../../state/AppState.jsx';
import TopBar from '../../components/TopBar.jsx';
import Segmented from '../../components/Segmented.jsx';
import PedidoItem from './PedidoItem.jsx';

const FILTROS = {
  todos: () => true,
  cobrar: (p) => ['Confirmado', 'Anticipo pagado'].includes(p.estado),
  facturar: (p) => p.estado === 'Pagado',
  cerrados: (p) => p.estado === 'Facturado',
};

export default function Pedidos() {
  const { pedidos } = useApp();
  const [filtro, setFiltro] = useState('todos');
  const lista = pedidos.filter(FILTROS[filtro]).sort((a, b) => a.dia - b.dia);
  return (
    <>
      <TopBar title="Pedidos" subtitle={`${pedidos.length} pedidos de febrero`} />
      <div className="screen-body">
        <Segmented label="Filtrar pedidos" value={filtro} onChange={setFiltro}
          options={[{ value: 'todos', label: 'Todos' }, { value: 'cobrar', label: 'Por cobrar' }, { value: 'facturar', label: 'Por facturar' }, { value: 'cerrados', label: 'Cerrados' }]} />
        <div className="list">
          {lista.map((p) => <PedidoItem key={p.id} pedido={p} />)}
          {!lista.length && <p className="empty">No hay pedidos en esta vista.</p>}
        </div>
        <p className="hint">Los pedidos de WhatsApp entran solos. Los de llamada se agregan con el formulario.</p>
      </div>
    </>
  );
}
