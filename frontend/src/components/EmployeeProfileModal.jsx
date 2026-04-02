import { X, Briefcase, Mail, Building, PieChart as PieChartIcon } from 'lucide-react';

function EmployeeProfileModal({ isOpen, onClose, employee }) {
  if (!isOpen || !employee) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
      <div className="glass-card" style={{ maxWidth: '500px', width: '100%', position: 'relative', overflow: 'hidden' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer', zIndex: 10 }}>
          <X size={24} />
        </button>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1rem', marginBottom: '2rem' }}>
          <img 
            src={employee.photoUrl || "https://ui-avatars.com/api/?name=" + employee.name.replace(" ", "+") + "&size=150"} 
            alt={employee.name} 
            style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--primary)', marginBottom: '1rem' }} 
          />
          <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.8rem' }}>{employee.name}</h2>
          <span className="project-tag" style={{ marginTop: 0 }}>{employee.currentProject}</span>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.05)', borderRadius: '12px', padding: '1.5rem' }} className="profile-details">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Briefcase size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Role</div>
              <div style={{ fontWeight: 600 }}>{employee.role}</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Mail size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Email</div>
              <div style={{ fontWeight: 600 }}>{employee.email}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Building size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Department</div>
              <div style={{ fontWeight: 600 }}>{employee.department}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <PieChartIcon size={20} color="var(--primary)" />
            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Attendance</span>
                <span style={{ fontWeight: 600 }}>{employee.attendancePercentage}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${employee.attendancePercentage}%`, height: '100%', background: employee.attendancePercentage > 90 ? '#10b981' : '#f59e0b', borderRadius: '4px' }}></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default EmployeeProfileModal;
