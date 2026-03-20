import { createContext, useReducer, useContext } from 'react';

const initialState = {
  stepCorrente: 0,
  risposte: {
    stampa: null,
    settore: null,
    applicazione: null,
    eco: null
  },
  carteFiltrate: [],
  carteConfronto: []
};

function selectorReducer(state, action) {
  switch (action.type) {
    case 'SET_RISPOSTA':
      return {
        ...state,
        risposte: { ...state.risposte, [action.key]: action.value }
      };
    case 'NEXT_STEP':
      return { ...state, stepCorrente: state.stepCorrente + 1 };
    case 'PREV_STEP':
      return { ...state, stepCorrente: state.stepCorrente - 1 };
    case 'SET_RISULTATI':
      return { ...state, carteFiltrate: action.carte };
    case 'AGGIUNGI_CONFRONTO':
      if (state.carteConfronto.length >= 3) return state;
      if (state.carteConfronto.find(c => c.id === action.carta.id)) return state;
      return { ...state, carteConfronto: [...state.carteConfronto, action.carta] };
    case 'RIMUOVI_CONFRONTO':
      return {
        ...state,
        carteConfronto: state.carteConfronto.filter(c => c.id !== action.id)
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export const SelectorContext = createContext();

export function SelectorProvider({ children }) {
  const [state, dispatch] = useReducer(selectorReducer, initialState);
  return (
    <SelectorContext.Provider value={{ state, dispatch }}>
      {children}
    </SelectorContext.Provider>
  );
}

export const useSelectorContext = () => useContext(SelectorContext);