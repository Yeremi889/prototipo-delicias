import { useApp } from '../state/AppState.jsx';
import Icon from './Icon.jsx';

export default function Toast() {
  const { toast } = useApp();
  return (
    <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
      {toast && <><Icon name="check" size={18} /> {toast}</>}
    </div>
  );
}
