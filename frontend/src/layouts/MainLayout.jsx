import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarDays, Wallet, Settings, LogOut, Menu, Video } from 'lucide-react';
import { useState } from 'react';

function MainLayout({ user, setUser, theme, toggleTheme }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  const allNavItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/meetings', label: 'Meetings & Calls', icon: Video, bossOnly: true },
    { path: '/employees', label: 'Employees', icon: Users, bossOnly: true },
    { path: '/leave', label: 'Leave Management', icon: CalendarDays },
    { path: '/payroll', label: 'Payroll', icon: Wallet, bossOnly: true },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  const navItems = allNavItems.filter(item => {
    if (item.bossOnly && user?.portalRole !== 'boss') return false;
    return true;
  });

  return (
    <div className="main-layout" style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
      {/* Sidebar */}
      <aside className={`sidebar-nav ${isSidebarOpen ? 'open' : 'closed'}`} style={{ 
        width: isSidebarOpen ? '260px' : '80px', 
        transition: 'width 0.3s ease',
        background: 'var(--card-bg)',
        borderRight: '1px solid var(--glass-border)',
        display: 'flex', flexDirection: 'column', padding: '1.5rem 0',
        backdropFilter: 'blur(12px)'
      }}>
        <div style={{ padding: '0 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: isSidebarOpen ? 'space-between' : 'center' }}>
          {isSidebarOpen && <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>HubHR</h1>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer' }}>
            <Menu size={24} />
          </button>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0 1rem' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`nav-item ${isActive ? 'active' : ''}`}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem',
                  background: isActive ? 'var(--primary)' : 'transparent',
                  color: isActive ? 'white' : 'var(--text-muted)',
                  border: 'none', borderRadius: '12px', cursor: 'pointer',
                  textAlign: 'left', fontWeight: isActive ? 600 : 500,
                  transition: 'all 0.2s',
                  justifyContent: isSidebarOpen ? 'flex-start' : 'center'
                }}
              >
                <Icon size={20} />
                {isSidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div style={{ padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button onClick={handleLogout} className="nav-item" style={{
            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem',
            background: 'transparent', color: '#ef4444', border: 'none', borderRadius: '12px',
            cursor: 'pointer', textAlign: 'left', fontWeight: 500,
            justifyContent: isSidebarOpen ? 'flex-start' : 'center'
          }}>
            <LogOut size={20} />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <header style={{ 
          height: '70px', padding: '0 2rem', borderBottom: '1px solid var(--glass-border)', 
          background: 'var(--card-bg)', backdropFilter: 'blur(12px)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>
              {navItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span className="project-tag" style={{ margin: 0 }}>{user?.currentProject}</span>
            <img src={user?.photoUrl || "https://ui-avatars.com/api/?name=" + (user?.name || "U")} alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }} />
          </div>
        </header>

        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
