import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB5UInVVwJ3NRoPVMQmDC-Q2fCxVsnLSUc",
  authDomain: "register-578c2.firebaseapp.com",
  databaseURL: "https://register-578c2-default-rtdb.firebaseio.com",
  projectId: "register-578c2",
  storageBucket: "register-578c2.firebasestorage.app",
  messagingSenderId: "625737719367",
  appId: "1:625737719367:web:c578cc0774f2244f441b62",
  measurementId: "G-S8MMGDDSWX"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
