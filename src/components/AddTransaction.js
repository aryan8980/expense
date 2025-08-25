import React, {useState, useContext} from 'react'
import { GlobalContext } from '../context/GlobalState';

export const AddTransaction = () => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState(0);

  const { addTransaction } = useContext(GlobalContext);

  // Helper to add transaction to Firebase
  const sendTransaction = (type) => {
    const amt = Math.abs(Number(amount));
    const transaction = {
      text,
      amount: type === 'income' ? amt : -amt
    };
    addTransaction(transaction);
    setText('');
    setAmount(0);
  };

  return (
    <>
      <h3>Add new transaction</h3>
      <div className="form-control">
        <label htmlFor="text">Text</label>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text..." />
      </div>
      <div className="form-control">
        <label htmlFor="amount">Amount</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount..." />
      </div>
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
        <button className="btn" onClick={() => sendTransaction('income')}>Add Income</button>
        <button className="btn" onClick={() => sendTransaction('expense')}>Add Expense</button>
      </div>
    </>
  )
}
