import { Link } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';
import Icon from '../components/Icon.jsx';

export default function Bienvenida() {
  return (
    <div className="screen welcome">
      <div className="welcome-head">
        <BrandMark size={56} />
        <h1>Las Delicias de Ivannia</h1>
        <p>Comidas para eventos, por encargo</p>
      </div>
      <p className="welcome-q">¿Cómo quiere entrar?</p>
      <Link to="/chat" className="choice">
        <span className="choice-icon"><Icon name="chat" size={22} /></span>
        <span><strong>Soy cliente</strong><small>Hacer un pedido por WhatsApp</small></span>
        <Icon name="arrow" className="choice-arrow" />
      </Link>
      <Link to="/panel" className="choice">
        <span className="choice-icon"><Icon name="user" size={22} /></span>
        <span><strong>Soy doña Ivannia</strong><small>Pedidos, insumos, inventario y facturas</small></span>
        <Icon name="arrow" className="choice-arrow" />
      </Link>
      <p className="welcome-note">Prototipo con datos de ejemplo</p>
    </div>
  );
}
