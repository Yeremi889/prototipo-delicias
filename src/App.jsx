import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Bienvenida from './screens/Bienvenida.jsx';
import Chat from './screens/Chat.jsx';
import PanelLayout from './screens/panel/PanelLayout.jsx';
import Resumen from './screens/panel/Resumen.jsx';
import Pedidos from './screens/panel/Pedidos.jsx';
import PedidoDetalle from './screens/panel/PedidoDetalle.jsx';
import Insumos from './screens/panel/Insumos.jsx';
import Inventario from './screens/panel/Inventario.jsx';
import Facturas from './screens/panel/Facturas.jsx';
import Emitir from './screens/panel/Emitir.jsx';
import Enviando from './screens/panel/Enviando.jsx';
import Comprobante from './screens/panel/Comprobante.jsx';
import Indicadores from './screens/panel/Indicadores.jsx';
import Toast from './components/Toast.jsx';
import BrandMark from './components/BrandMark.jsx';

function Guia() {
  return (
    <aside className="guide">
      <BrandMark size={44} />
      <h1>Las Delicias de Ivannia</h1>
      <p>Prototipo navegable de la solución de pedidos, insumos, inventario y facturación electrónica para un negocio de comidas para eventos.</p>
      <h2>Recorrido sugerido</h2>
      <ol>
        <li>Entre como cliente y haga un pedido por WhatsApp.</li>
        <li>Cambie a la vista de doña Ivannia y abra el pedido.</li>
        <li>Emita la factura electrónica desde el pedido pagado.</li>
      </ol>
      <nav className="guide-links" aria-label="Accesos directos">
        <Link to="/chat">Chat del cliente</Link>
        <Link to="/panel">Panel</Link>
        <Link to="/panel/pedidos/P-0142">Pedido P-0142</Link>
        <Link to="/panel/facturas">Facturación</Link>
      </nav>
      <p className="guide-foot">IC4810 Administración de Proyectos, Proyecto 3, grupo 60. Datos de ejemplo, sin conexión real con WhatsApp ni con Hacienda.</p>
    </aside>
  );
}

export default function App() {
  return (
    <div className="layout">
      <Guia />
      <main className="device">
        <Routes>
          <Route path="/" element={<Bienvenida />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/panel" element={<PanelLayout />}>
            <Route index element={<Resumen />} />
            <Route path="pedidos" element={<Pedidos />} />
            <Route path="pedidos/:id" element={<PedidoDetalle />} />
            <Route path="pedidos/:id/emitir" element={<Emitir />} />
            <Route path="insumos" element={<Insumos />} />
            <Route path="inventario" element={<Inventario />} />
            <Route path="facturas" element={<Facturas />} />
            <Route path="facturas/enviando/:id" element={<Enviando />} />
            <Route path="facturas/:id" element={<Comprobante />} />
            <Route path="indicadores" element={<Indicadores />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toast />
      </main>
    </div>
  );
}
