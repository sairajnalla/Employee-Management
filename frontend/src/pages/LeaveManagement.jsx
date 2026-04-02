import { useState } from 'react';
import { CalendarDays, CheckCircle, XCircle, Clock } from 'lucide-react';

function LeaveManagement({ user }) {
  const [leaveType, setLeaveType] = useState('Sick Leave');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  
  const [requests, setRequests] = useState([
    { id: 1, name: 'John Doe', type: 'Sick Leave', duration: 'Oct 12 - Oct 14', status: 'Pending' },
    { id: 2, name: 'Jane Smith', type: 'Annual Leave', duration: 'Oct 20 - Oct 25', status: 'Approved' },
    { id: 3, name: 'Kevin Malone', type: 'Casual Leave', duration: 'Oct 05 - Oct 05', status: 'Rejected' },
  ]);

  const handleApply = (e) => {
    e.preventDefault();
    const newRequest = {
      id: Date.now(),
      name: 'You',
      type: leaveType,
      duration: `${startDate} - ${endDate}`,
      status: 'Pending'
    };
    setRequests([newRequest, ...requests]);
    setStartDate('');
    setEndDate('');
    setReason('');
    alert("Leave Application Submitted Successfully!");
  };

  const updateStatus = (id, newStatus) => {
    setRequests(requests.map(req => req.id === id ? { ...req, status: newStatus } : req));
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '3rem' }}>
      <div className="grid-layout" style={{ gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        
        {/* Application Form */}
        <div className="glass-card" style={{ maxWidth: '100%', height: 'fit-content' }}>
          <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CalendarDays size={20} color="var(--primary)" /> Apply for Leave
          </h3>
          <form onSubmit={handleApply} style={{ marginTop: '1.5rem' }}>
            <div className="form-group">
              <label>Leave Type</label>
              <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-color)', color: 'var(--text-main)' }}>
                <option>Sick Leave</option>
                <option>Annual Leave</option>
                <option>Casual Leave</option>
              </select>
            </div>
            <div className="form-group">
              <label>Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Reason</label>
              <textarea value={reason} onChange={(e) => setReason(e.target.value)} required rows="3" placeholder="Briefly describe your reason..." style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-color)', color: 'var(--text-main)', resize: 'none' }}></textarea>
            </div>
            <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>Submit Request</button>
          </form>
        </div>

        {/* Request List - Boss Only */}
        {user?.portalRole === 'boss' && (
          <div className="glass-card" style={{ maxWidth: '100%' }}>
            <h3 style={{ marginTop: 0 }}>Recent Leave Requests (Manager View)</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Approve or reject team leave applications.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {requests.map(req => (
                <div key={req.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '12px', background: 'var(--bg-color)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{req.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {req.type} • {req.duration}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 600,
                      background: req.status === 'Approved' ? 'rgba(16, 185, 129, 0.1)' : req.status === 'Rejected' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                      color: req.status === 'Approved' ? '#10b981' : req.status === 'Rejected' ? '#ef4444' : '#f59e0b',
                      display: 'flex', alignItems: 'center', gap: '0.25rem'
                    }}>
                      {req.status === 'Pending' && <Clock size={14} />}
                      {req.status === 'Approved' && <CheckCircle size={14} />}
                      {req.status === 'Rejected' && <XCircle size={14} />}
                      {req.status}
                    </span>
                    
                    {req.status === 'Pending' && req.name !== 'You' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => updateStatus(req.id, 'Approved')} style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>Approve</button>
                        <button onClick={() => updateStatus(req.id, 'Rejected')} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>Reject</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default LeaveManagement;
