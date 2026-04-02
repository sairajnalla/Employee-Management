import { useState, useEffect } from 'react';
import { Download, Calculator } from 'lucide-react';
import { apiUrl } from '../config';

function Payroll() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch(apiUrl('/api/employees'))
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error(err));
  }, []);

  const calculateNetPay = (emp) => {
    const base = emp.salary || 0;
    const attendanceFactor = (emp.attendancePercentage || 100) / 100;
    const deductions = base * 0.15; // 15% flat tax/benefits
    const net = (base * attendanceFactor) - deductions;
    return net > 0 ? net : 0;
  };

  const handleGeneratePayslip = (empName) => {
    alert(`Generating PDF Payslip for ${empName}... (Mock)`);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '3rem' }}>
      <div className="glass-card" style={{ maxWidth: '100%', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calculator size={24} color="var(--primary)" /> 
              Payroll Processing
            </h2>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Review salaries, deductions, and finalize monthly pay runs.</p>
          </div>
          <button className="btn" style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.5rem' }}>
            Run October Payroll
          </button>
        </div>

        <div style={{ overflowX: 'auto', marginTop: '2rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--glass-border)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '1rem' }}>Employee</th>
                <th style={{ padding: '1rem' }}>Base Salary</th>
                <th style={{ padding: '1rem' }}>Attendance</th>
                <th style={{ padding: '1rem' }}>Est. Deductions</th>
                <th style={{ padding: '1rem' }}>Net Pay</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Payslip</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>{emp.name}</td>
                  <td style={{ padding: '1rem' }}>${(emp.salary || 0).toLocaleString()}</td>
                  <td style={{ padding: '1rem', color: emp.attendancePercentage < 90 ? '#ef4444' : 'var(--text-main)' }}>
                    {emp.attendancePercentage}%
                  </td>
                  <td style={{ padding: '1rem', color: '#ef4444' }}>
                    -${((emp.salary || 0) * 0.15).toLocaleString()}
                  </td>
                  <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--primary)' }}>
                    ${calculateNetPay(emp).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <button 
                      onClick={() => handleGeneratePayslip(emp.name)} 
                      className="nav-item" 
                      style={{ background: 'rgba(20, 184, 166, 0.1)', color: '#0d9488', border: 'none', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer' }}
                      title="Download Payslip"
                    >
                      <Download size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center' }}>Loading payroll data...</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Payroll;
