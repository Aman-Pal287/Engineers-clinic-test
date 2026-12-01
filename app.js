import React, { useState } from 'react';

export default function App() {
  const [page, setPage] = useState('/login');
  const [email, setEmail] = useState('');

  if (page === '/register') {
    return (
      <div>
        <h2>Register</h2>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <button onClick={() => setPage('/dashboard')}>Submit</button>
      </div>
    );
  }

  if (page === '/dashboard') {
    return (
      <div>
        <h2>Dashboard</h2>
        <p>Welcome {email || 'Someone'}</p>
        <button onClick={() => alert('Logged out')}>Logout</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <button onClick={() => setPage('/dashboard')}>Login</button>
    </div>
  );
}
