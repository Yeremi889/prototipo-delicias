import { createContext, useContext, useReducer, useState, useCallback, useRef } from 'react';
import { PEDIDOS } from '../data/pedidos.js';
import { COMPROBANTES } from '../data/comprobantes.js';
import { total } from '../utils/calculos.js';

const AppContext = createContext(null);

const FECHA_HOY = '16/02/2027';
let consecutivoFE = 121;
let consecutivoTE = 45;
let consecutivoNC = 8;

const estadoInicial = { pedidos: PEDIDOS, comprobantes: COMPROBANTES };

function reducer(state, action) {
  switch (action.type) {
    case 'registrarPago':
      return { ...state, pedidos: state.pedidos.map((p) =>
        p.id === action.id ? { ...p, estado: 'Pagado', medioPago: p.medioPago || 'SINPE Móvil' } : p) };
    case 'cambiarTipo':
      return { ...state, pedidos: state.pedidos.map((p) => (p.id === action.id ? { ...p, tipo: action.tipo } : p)) };
    case 'emitir': {
      const p = state.pedidos.find((x) => x.id === action.id);
      const id = p.tipo === 'Factura'
        ? `FE-${String(consecutivoFE++).padStart(8, '0')}`
        : `TE-${String(consecutivoTE++).padStart(8, '0')}`;
      const comp = { id, pedido: p.id, cliente: p.cliente, tipo: p.tipo, total: total(p.items), fecha: FECHA_HOY, estado: 'Aceptado' };
      return {
        pedidos: state.pedidos.map((x) => (x.id === p.id ? { ...x, estado: 'Facturado', comprobante: id } : x)),
        comprobantes: [comp, ...state.comprobantes],
        ultimo: id,
      };
    }
    case 'notaCredito': {
      const c = state.comprobantes.find((x) => x.id === action.id);
      const nc = { id: `NC-${String(consecutivoNC++).padStart(8, '0')}`, pedido: c.pedido, cliente: c.cliente,
        tipo: 'Nota de crédito', total: c.total, fecha: FECHA_HOY, estado: 'Aceptado', referencia: c.id };
      return { ...state, comprobantes: [nc, ...state.comprobantes.map((x) => (x.id === c.id ? { ...x, anulado: true } : x))] };
    }
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, estadoInicial);
  const [toast, setToast] = useState('');
  const timer = useRef(null);
  const avisar = useCallback((texto) => {
    setToast(texto);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2600);
  }, []);
  // El chat se guarda aquí para no perder la conversación al cambiar de pantalla
  const [chat, setChat] = useState(null);

  return (
    <AppContext.Provider value={{ ...state, dispatch, toast, avisar, chat, setChat, hoy: FECHA_HOY }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
