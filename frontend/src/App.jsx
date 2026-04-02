import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import LeaveManagement from './pages/LeaveManagement';
import Payroll from './pages/Payroll';
import Settings from './pages/Settings';
import Meetings from './pages/Meetings';
import MainLayout from './layouts/MainLayout';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />} />
        
        <Route path="/" element={
          user ? <MainLayout user={user} setUser={setUser} theme={theme} toggleTheme={toggleTheme} /> : <Navigate to="/login" />
        }>
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="dashboard" element={<Dashboard user={user} />} />
          <Route path="meetings" element={<Meetings user={user} />} />
          <Route path="employees" element={<EmployeeList user={user} />} />
          <Route path="leave" element={<LeaveManagement user={user} />} />
          <Route path="payroll" element={<Payroll user={user} />} />
          <Route path="settings" element={<Settings theme={theme} toggleTheme={toggleTheme} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
