import React from 'react'
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <h2>Expense Tracker</h2>
      <nav style={{ display: 'flex', gap: '15px' }}>
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </nav>
    </div>
  )
}
