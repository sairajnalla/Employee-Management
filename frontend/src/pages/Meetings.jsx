import { useState, useEffect } from 'react';
import { Video, Phone, Calendar as CalendarIcon, X } from 'lucide-react';
import { apiUrl } from '../config';

function Meetings({ user }) {
  const [employees, setEmployees] = useState([]);
  const [activeCall, setActiveCall] = useState(null);

  useEffect(() => {
    fetch(apiUrl('/api/employees'))
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error(err));
  }, []);

  const handleCall = (emp, type) => {
    setActiveCall({ employee: emp, type });
  };

  const endCall = () => {
    setActiveCall(null);
  };

  const handleSchedule = (emp) => {
    alert(`Meeting invite sent to ${emp.name} via email.`);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '3rem', position: 'relative' }}>
      <div className="glass-card" style={{ maxWidth: '100%', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Video size={24} color="var(--primary)" /> 
              Meetings & Calls (Manager Hub)
            </h2>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Initiate voice calls, video conferences, and schedule 1-on-1s with your team.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
          {employees.map(emp => (
            <div key={emp.id} style={{ padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--bg-color)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={emp.photoUrl || "https://ui-avatars.com/api/?name=" + emp.name.replace(" ", "+")} alt={emp.name} style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{emp.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{emp.role}</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleCall(emp, 'Video')} style={{ flex: 1, padding: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
                  <Video size={16} /> Video
                </button>
                <button onClick={() => handleCall(emp, 'Voice')} style={{ flex: 1, padding: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
                  <Phone size={16} /> Call
                </button>
              </div>
              <button onClick={() => handleSchedule(emp)} style={{ width: '100%', padding: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--glass-border)', borderRadius: '8px', cursor: 'pointer', fontWeight: 500 }}>
                <CalendarIcon size={16} /> Schedule 1-on-1
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Active Call UI Modal Overlay */}
      {activeCall && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, backdropFilter: 'blur(10px)' }}>
          <div style={{ width: '100%', maxWidth: '800px', height: '500px', background: '#111', borderRadius: '16px', border: '1px solid #333', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
            
            {/* Header */}
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
                 {activeCall.type === 'Video' ? <Video size={20} color="#10b981" /> : <Phone size={20} color="#10b981" />} 
                 <strong>Calling {activeCall.employee.name}...</strong>
              </div>
              <span style={{ color: '#10b981', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', animation: 'pulse 1.5s infinite' }}></div>
                Ringing
              </span>
            </div>

            {/* Video/Profile Area */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
              <img src={activeCall.employee.photoUrl || "https://ui-avatars.com/api/?name=" + activeCall.employee.name.replace(" ", "+")} alt="Target Profile" style={{ width: activeCall.type === 'Video' ? '100%' : '150px', height: activeCall.type === 'Video' ? '100%' : '150px', borderRadius: activeCall.type === 'Video' ? '0' : '50%', objectFit: 'cover', opacity: activeCall.type === 'Video' ? '0.7' : '1' }} />
              
              {/* My small pip */}
              {activeCall.type === 'Video' && (
                <div style={{ position: 'absolute', bottom: '20px', right: '20px', width: '150px', height: '100px', background: 'black', borderRadius: '8px', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.2)' }}>
                  <img src={user?.photoUrl || "https://ui-avatars.com/api/?name=" + (user?.name || "Me")} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="My cam" />
                </div>
              )}
            </div>

            {/* Controls */}
            <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'center', gap: '2rem', background: 'rgba(0,0,0,0.5)' }}>
               <button onClick={endCall} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '50%', width: '60px', height: '60px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
                  <X size={28} />
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Meetings;
