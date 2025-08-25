# Expense Tracker React Project Report

## 1. Problem Statement
Managing personal finances is a challenge for many individuals. Tracking expenses and income manually can be time-consuming and error-prone. This project aims to provide a simple, user-friendly web application to help users record, categorize, and visualize their financial transactions, enabling better budgeting and financial awareness.

## 2. Requirements & Tools Used
### Functional Requirements
- Add, view, and delete transactions (income/expense)
- Display current balance, total income, and total expenses
- Persist data during session

### Non-Functional Requirements
- Responsive UI
- Fast and intuitive user experience

### Tools & Technologies
- React.js (Frontend framework)
- JavaScript (Programming language)
- Firebase Realtime Database (Backend)
- Firebase Authentication (User management)
- HTML/CSS (UI design)
- VS Code (IDE)
- npm (Package manager)

## 3. System Design
### Flowchart
```
User Input → Add Transaction → Firebase Realtime DB → Update State → Display Transaction List
       ↓                        ↓
  Update Balance         Update Income/Expense
```

### Component Structure
- Register.js: User registration page (Firebase Auth)
- Login.js: User login page (Firebase Auth)
- App.js: Main component, manages global state
- Header.js: Displays app title
- Balance.js: Shows current balance
- IncomeExpenses.js: Shows income and expenses
- TransactionList.js: Lists all transactions
- AddTransaction.js: Form to add new transaction
- Transaction.js: Individual transaction item
- GlobalState.js & AppReducer.js: Context API for state management, fetches data from Firebase

## 4. Implementation
#### Register Page (src/components/Register.js)
```javascript
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
// ...existing code...
```
#### Login Page (src/components/Login.js)
```javascript
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
// ...existing code...
```
### Code Snippets
#### Add Transaction (src/components/AddTransaction.js)
```javascript
// Two buttons for Income and Expense
const sendTransaction = async (type) => {
  const amt = Math.abs(Number(amount));
  const transaction = {
    text,
    amount: type === 'income' ? amt : -amt
  };
  // Add to Firebase
  addTransaction(transaction);
};
```
#### State Management (src/context/GlobalState.js)
```javascript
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
```

### Screenshots
- Home Page: Shows balance, income, expenses, and transaction list
  ![Home Page](screenshots/home.png)
- Add Transaction: Two buttons to add either income or expense
  ![Add Transaction](screenshots/add_transaction.png)
- Register Page: User registration
  ![Register Page](screenshots/register.png)
- Login Page: User login
  ![Login Page](screenshots/login.png)

### Diagrams
- System Flowchart:
  ![System Flowchart](screenshots/flowchart.png)
- UML Diagram:
  ![UML Diagram](screenshots/uml.png)
- ER Diagram:
  ![ER Diagram](screenshots/er.png)

## 5. Testing & Results
- Manual testing performed for all features
- Transactions added, deleted, and displayed correctly
- Balance, income, and expenses update in real-time
- UI is responsive and works on desktop and mobile

## 6. Conclusion and Future Scope
The Expense Tracker React app now uses Firebase Realtime Database for persistent transaction storage and Firebase Authentication for user management. Future enhancements could include:
- Data visualization (charts/graphs)
- Export/import transactions
- Multi-user support

---
*End of Report*
