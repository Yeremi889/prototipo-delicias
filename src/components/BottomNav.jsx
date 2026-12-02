import { NavLink } from 'react-router-dom';
import Icon from './Icon.jsx';

const TABS = [
  { to: '/panel', label: 'Inicio', icon: 'home', end: true },
  { to: '/panel/pedidos', label: 'Pedidos', icon: 'list' },
  { to: '/panel/insumos', label: 'Insumos', icon: 'pot' },
  { to: '/panel/inventario', label: 'Inventario', icon: 'box' },
  { to: '/panel/facturas', label: 'Facturas', icon: 'receipt' },
];

export default function BottomNav() {
  return (
    <nav className="bottomnav" aria-label="Secciones">
      {TABS.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.end} className="bottomnav-item">
          <Icon name={t.icon} size={22} />
          <span>{t.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
