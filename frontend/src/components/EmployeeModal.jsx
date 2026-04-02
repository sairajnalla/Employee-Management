import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

function EmployeeModal({ isOpen, onClose, employee, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    department: '',
    currentProject: '',
    salary: '',
    attendancePercentage: '',
    photoUrl: ''
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        email: employee.email || '',
        role: employee.role || '',
        department: employee.department || '',
        currentProject: employee.currentProject || '',
        salary: employee.salary || '',
        attendancePercentage: employee.attendancePercentage || '',
        photoUrl: employee.photoUrl || ''
      });
    } else {
      setFormData({
        name: '', email: '', role: '', department: '', currentProject: '', salary: '', attendancePercentage: '', photoUrl: ''
      });
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...employee, ...formData });
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
      <div className="glass-card" style={{ maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>{employee ? 'Edit Employee' : 'Add Employee'}</h2>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer' }}><X size={24} /></button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Role</label>
              <input name="role" value={formData.role} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Department</label>
              <input name="department" value={formData.department} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>Current Project</label>
            <input name="currentProject" value={formData.currentProject} onChange={handleChange} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Salary</label>
              <input type="number" name="salary" value={formData.salary} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Attendance %</label>
              <input type="number" step="0.1" name="attendancePercentage" value={formData.attendancePercentage} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>Photo URL (Optional)</label>
            <input type="url" name="photoUrl" value={formData.photoUrl} onChange={handleChange} placeholder="https://example.com/photo.jpg" />
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} className="btn" style={{ background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }}>Cancel</button>
            <button type="submit" className="btn">Save Employee</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeModal;
