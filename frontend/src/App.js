
import React, { useState } from 'react';
import Login from './components/Login';
import EmployeeManager from './components/EmployeeManager';

function App() {
  const [token, setToken] = useState(null);
  if (!token) {
    return <Login onLogin={setToken} />;
  }
  return <EmployeeManager token={token} />;
}

export default App;
