import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import TopBar from '../../components/TopBar.jsx';
import Icon from '../../components/Icon.jsx';

const PASOS = ['Comprobante firmado', 'Enviado a Hacienda', 'Aceptado por Hacienda', 'PDF y XML enviados por WhatsApp y correo'];

// Simula el envío al proveedor de facturación y a Hacienda
export default function Enviando() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch, avisar, pedidos } = useApp();
  const [hechos, setHechos] = useState(0);
  const emitido = useRef(false);

  useEffect(() => {
    const p = pedidos.find((x) => x.id === id);
    if (!emitido.current && p && p.estado === 'Pagado') { emitido.current = true; dispatch({ type: 'emitir', id }); }
    const t = setInterval(() => setHechos((n) => n + 1), 650);
    return () => clearInterval(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (hechos === PASOS.length + 1) {
      const comp = pedidos.find((x) => x.id === id)?.comprobante;
      avisar('Comprobante aceptado y enviado al cliente');
      navigate(`/panel/facturas/${comp}`, { replace: true });
    }
  }, [hechos]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <TopBar title="Enviando a Hacienda" subtitle={id} />
      <div className="screen-body">
        <ol className="steps">
          {PASOS.map((t, i) => (
            <li key={t} className={i < hechos ? 'done' : i === hechos ? 'current' : ''}>
              <span className="step-dot">{i < hechos && <Icon name="check" size={13} />}</span>{t}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
