import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiUrl } from '../config';

function Login({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('john@example.com');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [portalRole, setPortalRole] = useState('employee'); // 'employee' | 'boss'
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLogin) {
      try {
        const response = await fetch(apiUrl('/api/employees/login'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        
        if (response.ok) {
          const data = await response.json();
          const userWithRole = { ...data, portalRole };
          setUser(userWithRole);
          localStorage.setItem('user', JSON.stringify(userWithRole));
          navigate('/dashboard');
        } else {
          setError('Invalid credentials');
        }
      } catch (err) {
        setError('Server Error. Please try again later.');
      }
    } else {
      try {
        const response = await fetch(apiUrl('/api/employees/signup'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            name, 
            email, 
            password,
            role: 'Employee',
            department: 'General',
            currentProject: 'Training',
            salary: 50000,
            attendancePercentage: 100
          })
        });
        
        if (response.ok) {
          const data = await response.json();
          const userWithRole = { ...data, portalRole };
          setUser(userWithRole);
          localStorage.setItem('user', JSON.stringify(userWithRole));
          navigate('/dashboard');
        } else {
          setError('Signup failed. Please try again.');
        }
      } catch (err) {
        setError('Server Error. Please try again later.');
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-card">
        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
          {isLogin ? 'Sign in to the HubHR Portal' : 'Join the HubHR Portal'}
        </p>

        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', padding: '0.25rem', background: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
          <button 
            type="button"
            onClick={() => setPortalRole('employee')}
            style={{ flex: 1, padding: '0.5rem', border: 'none', borderRadius: '6px', cursor: 'pointer', background: portalRole === 'employee' ? 'var(--primary)' : 'transparent', color: portalRole === 'employee' ? 'white' : 'var(--text-muted)', fontWeight: 600, transition: 'all 0.2s' }}
          >
            Employee
          </button>
          <button 
            type="button"
            onClick={() => setPortalRole('boss')}
            style={{ flex: 1, padding: '0.5rem', border: 'none', borderRadius: '6px', cursor: 'pointer', background: portalRole === 'boss' ? 'var(--primary)' : 'transparent', color: portalRole === 'boss' ? 'white' : 'var(--text-muted)', fontWeight: 600, transition: 'all 0.2s' }}
          >
            Manager / Boss
          </button>
        </div>
        
        {error && <div style={{ color: '#ef4444', marginBottom: '1rem', padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                placeholder="John Doe"
                required={!isLogin}
              />
            </div>
          )}
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              placeholder="name@company.com"
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required 
            />
          </div>
          <button type="submit" className="btn">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>
        
        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </span>
          <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(!isLogin); setError(''); }} style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
            {isLogin ? 'Sign up' : 'Log in'}
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;
