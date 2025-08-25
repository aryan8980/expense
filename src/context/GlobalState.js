import React, { createContext, useReducer } from 'react';
import AppReducer from './AppReducer';
import { db } from '../firebase';
import { ref, onValue, push, remove } from 'firebase/database';

// Initial state
const initialState = {
  transactions: []
}

// Create context
export const GlobalContext = createContext(initialState);

// Provider component
export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  // Fetch transactions from Firebase
  React.useEffect(() => {
    const transactionsRef = ref(db, 'transactions');
    onValue(transactionsRef, (snapshot) => {
      const data = snapshot.val() || {};
      const txs = Object.entries(data).map(([key, value]) => ({ ...value, id: key }));
      dispatch({ type: 'SET_TRANSACTIONS', payload: txs });
    });
  }, []);

  // Actions
  function deleteTransaction(id) {
    remove(ref(db, `transactions/${id}`));
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  }

  function addTransaction(transaction) {
    push(ref(db, 'transactions'), transaction);
    // Firebase listener will update state
  }

  return (<GlobalContext.Provider value={{
    transactions: state.transactions,
    deleteTransaction,
    addTransaction
  }}>
    {children}
  </GlobalContext.Provider>);
}