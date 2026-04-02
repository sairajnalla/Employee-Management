function Settings({ theme, toggleTheme }) {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div className="glass-card" style={{ maxWidth: '100%', marginBottom: '2rem' }}>
        <h2>Settings</h2>
        <p style={{ color: 'var(--text-muted)' }}>Configure your preferences.</p>
        
        <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Appearance Theme</h4>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Toggle the dashboard between light and dark modes universally.</div>
          </div>
          <button onClick={toggleTheme} className="btn" style={{ width: 'auto', padding: '0.5rem 1.5rem' }}>
             Switch to {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
