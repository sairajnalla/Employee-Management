import { useState, useEffect } from 'react';
import { Edit2, Trash2, Plus } from 'lucide-react';
import EmployeeModal from '../components/EmployeeModal';
import EmployeeProfileModal from '../components/EmployeeProfileModal';
import ChatBox from '../components/ChatBox';

function EmployeeList({ user }) {
  const [employees, setEmployees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileEmployee, setProfileEmployee] = useState(null);

  const fetchEmployees = () => {
    fetch('http://localhost:8080/api/employees')
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await fetch(`http://localhost:8080/api/employees/${id}`, { method: 'DELETE' });
      fetchEmployees();
    }
  };

  const handleSaveEmployee = async (employeeData) => {
    const isEditing = employeeData.id != null;
    const url = isEditing ? `http://localhost:8080/api/employees/${employeeData.id}` : 'http://localhost:8080/api/employees/signup';
    const method = isEditing ? 'PUT' : 'POST';

    await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employeeData)
    });

    setIsModalOpen(false);
    fetchEmployees();
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div className="glass-card" style={{ maxWidth: '100%', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ marginBottom: '0.25rem' }}>Employee Directory</h2>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Manage the organization's workforce and roles.</p>
          </div>
          <button 
            onClick={() => { setSelectedEmployee(null); setIsModalOpen(true); }}
            className="btn" 
            style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
          >
            <Plus size={16} /> Add Employee
          </button>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--glass-border)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '1rem' }}>Employee</th>
                <th style={{ padding: '1rem' }}>Role</th>
                <th style={{ padding: '1rem' }}>Project</th>
                <th style={{ padding: '1rem' }}>Attendance</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={emp.photoUrl || "https://ui-avatars.com/api/?name=" + emp.name.replace(" ", "+")} alt={emp.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div 
                        style={{ fontWeight: 600, cursor: 'pointer', color: 'var(--primary)', textDecoration: 'underline' }}
                        onClick={() => { setProfileEmployee(emp); setIsProfileOpen(true); }}
                      >
                        {emp.name}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{emp.email}</div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>{emp.role}</td>
                  <td style={{ padding: '1rem' }}>
                     <span style={{ background: 'rgba(20, 184, 166, 0.1)', color: '#0d9488', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 500 }}>
                       {emp.currentProject}
                     </span>
                  </td>
                  <td style={{ padding: '1rem', fontWeight: 600, color: emp.attendancePercentage > 90 ? '#10b981' : '#f59e0b' }}>
                    {emp.attendancePercentage}%
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <button onClick={() => { setSelectedEmployee(emp); setIsModalOpen(true); }} className="action-btn" title="Edit">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(emp.id)} className="action-btn delete" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <ChatBox currentUser={user} />
      <EmployeeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        employee={selectedEmployee} 
        onSave={handleSaveEmployee} 
      />
      <EmployeeProfileModal 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
        employee={profileEmployee} 
      />
    </div>
  );
}

export default EmployeeList;
