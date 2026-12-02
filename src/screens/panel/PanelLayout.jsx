import { Outlet } from 'react-router-dom';
import BottomNav from '../../components/BottomNav.jsx';

export default function PanelLayout() {
  return (
    <div className="panel">
      <div className="panel-content"><Outlet /></div>
      <BottomNav />
    </div>
  );
}
