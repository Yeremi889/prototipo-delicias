import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../state/AppState.jsx';
import { PLATILLOS } from '../data/platillos.js';
import { colones } from '../utils/format.js';
import BrandMark from '../components/BrandMark.jsx';
import Icon from '../components/Icon.jsx';

const INICIAL = { paso: 'inicio', mensajes: [], fecha: '', personas: 0, platillos: [], hora: 0 };

// Hora simulada que avanza un minuto por mensaje
const hora = (n) => `10:${String(14 + n).padStart(2, '0')}`;

// Cada paso del chatbot define su pregunta y las respuestas rápidas
function paso(estado) {
  const { paso: p, fecha, personas, platillos } = estado;
  switch (p) {
    case 'inicio': return { texto: 'Hola, gracias por escribir a Las Delicias de Ivannia. ¿Qué desea hacer?', opciones: ['Hacer un pedido', 'Ver el menú', 'Hablar con doña Ivannia'] };
    case 'fecha': return { texto: '¿Para qué fecha es el evento?', opciones: ['Sábado 20/02', 'Domingo 21/02', 'Sábado 27/02'] };
    case 'personas': return { texto: '¿Para cuántas personas?', opciones: ['25', '40', '60'] };
    case 'platillos': return { texto: 'Elija los platillos. Puede marcar varios y luego tocar Listo.', opciones: [...PLATILLOS.map((x) => (platillos.includes(x.id) ? 'Quitar ' : '') + x.nombre), 'Listo'] };
    case 'resumen': {
      const lineas = platillos.map((id) => { const x = PLATILLOS.find((y) => y.id === id); return `${x.nombre}, ${personas} porciones, ${colones(personas * x.precio)}`; });
      const sub = platillos.reduce((a, id) => a + personas * PLATILLOS.find((y) => y.id === id).precio, 0);
      return { texto: `Resumen del pedido\n${fecha}, ${personas} personas\n${lineas.join('\n')}\nTotal ${colones(sub)} más IVA. Anticipo de 50%, ${colones(sub / 2)}.`, opciones: ['Confirmar', 'Cambiar platillos'] };
    }
    case 'factura': return { texto: '¿Necesita factura electrónica?', opciones: ['Sí, para una empresa', 'Sí, a mi nombre', 'No, tiquete'] };
    case 'cedula': return { texto: 'Escriba el número de cédula para la factura.', opciones: ['3-101-456789'] };
    case 'correo': return { texto: '¿A qué correo enviamos la factura?', opciones: ['compras@verdemar.cr'] };
    case 'confirmado': return { texto: 'Listo, su pedido P-0142 quedó confirmado. Puede pagar el anticipo por SINPE Móvil al número de este chat. Cuando pague el saldo le enviamos el comprobante aquí y a su correo.', opciones: ['Simular pago del saldo'] };
    case 'pagado': return { texto: 'Pago recibido, gracias. Aquí está su comprobante electrónico, aceptado por Hacienda.', documento: true, opciones: ['Empezar de nuevo', 'Ver la vista de doña Ivannia'] };
    default: return { texto: '', opciones: [] };
  }
}

export default function Chat() {
  const { chat, setChat } = useApp();
  const navigate = useNavigate();
  const fin = useRef(null);
  const estado = chat || INICIAL;

  // Primer saludo del bot
  useEffect(() => {
    if (!chat) {
      const p = paso(INICIAL);
      setChat({ ...INICIAL, mensajes: [{ de: 'bot', texto: p.texto, hora: hora(0) }] });
    }
  }, [chat, setChat]);

  useEffect(() => { fin.current?.scrollIntoView({ block: 'end' }); }, [estado.mensajes.length]);

  function responder(opcion) {
    if (opcion === 'Ver la vista de doña Ivannia') return navigate('/panel');
    if (opcion === 'Empezar de nuevo') return setChat(null);

    let s = { ...estado, mensajes: [...estado.mensajes, { de: 'yo', texto: opcion, hora: hora(estado.mensajes.length) }] };
    const bot = (texto, extra = {}) => s.mensajes.push({ de: 'bot', texto, hora: hora(s.mensajes.length), ...extra });

    switch (s.paso) {
      case 'inicio':
        if (opcion === 'Ver el menú') { bot('Menú por porción\n' + PLATILLOS.map((x) => `${x.nombre}, ${colones(x.precio)}`).join('\n')); setChat(s); return; }
        if (opcion === 'Hablar con doña Ivannia') { bot('Le avisé a doña Ivannia. Ella le responde en este chat apenas pueda.'); setChat(s); return; }
        s.paso = 'fecha'; break;
      case 'fecha': s.fecha = opcion; s.paso = 'personas'; break;
      case 'personas': s.personas = Number(opcion); s.paso = 'platillos'; break;
      case 'platillos':
        if (opcion === 'Listo') {
          if (!s.platillos.length) { bot('Elija al menos un platillo.'); setChat(s); return; }
          s.paso = 'resumen'; break;
        } else {
          const x = PLATILLOS.find((y) => opcion.endsWith(y.nombre));
          const ya = s.platillos.includes(x.id);
          s.platillos = ya ? s.platillos.filter((i) => i !== x.id) : [...s.platillos, x.id];
          bot(`${ya ? 'Quitado' : 'Agregado'}, ${x.nombre}.`); setChat(s); return;
        }
      case 'resumen': s.paso = opcion === 'Confirmar' ? 'factura' : 'platillos'; break;
      case 'factura': s.paso = opcion === 'No, tiquete' ? 'confirmado' : 'cedula'; break;
      case 'cedula': s.paso = 'correo'; break;
      case 'correo': s.paso = 'confirmado'; break;
      case 'confirmado': s.paso = 'pagado'; break;
      default: break;
    }
    const p = paso(s);
    bot(p.texto, p.documento ? { documento: true } : {});
    setChat(s);
  }

  const actual = paso(estado);
  return (
    <div className="screen chat-screen">
      <header className="chat-header">
        <button className="icon-btn" onClick={() => navigate('/')} aria-label="Volver"><Icon name="back" size={22} /></button>
        <BrandMark size={36} />
        <div className="topbar-text"><h1>Las Delicias de Ivannia</h1><p>Cuenta de empresa</p></div>
      </header>
      <div className="chat-body">
        <p className="chat-day">Hoy</p>
        {estado.mensajes.map((m, i) => (
          <div key={i} className={`bubble ${m.de === 'yo' ? 'bubble-me' : ''}`}>
            {m.texto.split('\n').map((l, j) => <span key={j}>{l}<br /></span>)}
            {m.documento && (
              <span className="bubble-doc"><Icon name="file" size={22} /><span><strong>FE-00000121.pdf</strong><small>Factura electrónica y XML</small></span></span>
            )}
            <span className="bubble-meta">{m.hora}{m.de === 'yo' && <Icon name="checks" size={14} />}</span>
          </div>
        ))}
        <div className="quick-replies">
          {actual.opciones.map((o) => <button key={o} onClick={() => responder(o)}>{o}</button>)}
        </div>
        <div ref={fin} />
      </div>
      <div className="chat-input"><span>Escriba un mensaje</span><Icon name="send" size={20} /></div>
    </div>
  );
}
