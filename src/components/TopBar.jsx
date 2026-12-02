import { useNavigate } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function TopBar({ title, subtitle, back, right }) {
  const navigate = useNavigate();
  return (
    <header className="topbar">
      {back && (
        <button className="icon-btn" onClick={() => navigate(back === true ? -1 : back)} aria-label="Volver">
          <Icon name="back" size={22} />
        </button>
      )}
      <div className="topbar-text">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {right}
    </header>
  );
}
