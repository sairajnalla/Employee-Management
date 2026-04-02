import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { DollarSign, Award, Clock, Users } from 'lucide-react';
import ChatBox from '../components/ChatBox';

function Dashboard({ user }) {
  const [date, setDate] = useState(new Date());

  const attendanceData = [
    { name: 'Present', value: user?.attendancePercentage || 95, color: 'var(--primary)' },
    { name: 'Absent', value: 100 - (user?.attendancePercentage || 95), color: '#ef4444' }
  ];

  const projectData = [
    { name: 'Training', hours: 40 },
    { name: 'Internal Tools', hours: 120 },
    { name: 'Project Phoenix', hours: 85 }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '3rem' }}>
      <div className="grid-layout" style={{ gridTemplateColumns: '1fr 1fr 1fr 1fr', marginBottom: '2rem', gap: '1.5rem' }}>
        <div className="glass-card stat-item" style={{ padding: '1.5rem' }}>
          <Users size={24} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Employees</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>142</div>
        </div>
        <div className="glass-card stat-item" style={{ padding: '1.5rem' }}>
          <Clock size={24} color="#10b981" style={{ marginBottom: '1rem' }} />
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>On Leave Today</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>4</div>
        </div>
        <div className="glass-card stat-item" style={{ padding: '1.5rem' }}>
          <DollarSign size={24} color="#f59e0b" style={{ marginBottom: '1rem' }} />
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>My Salary</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>${((user?.salary || 0) / 1000).toFixed(1)}k</div>
        </div>
        <div className="glass-card stat-item" style={{ padding: '1.5rem' }}>
          <Award size={24} color="#8b5cf6" style={{ marginBottom: '1rem' }} />
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Tasks Done</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>28</div>
        </div>
      </div>

      <div className="grid-layout" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card" style={{ maxWidth: '100%', height: '350px' }}>
            <h3 style={{ marginTop: 0 }}>Project Hours Allocation</h3>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={projectData}>
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <RechartsTooltip contentStyle={{ background: 'var(--card-bg)', border: 'none', borderRadius: '8px', color: 'var(--text-main)' }} />
                <Bar dataKey="hours" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card" style={{ maxWidth: '100%' }}>
            <h3 style={{ marginTop: 0 }}>Recent Activities</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--glass-border)' }}><strong>Jane Smith</strong> applied for Sick Leave.</li>
              <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--glass-border)' }}><strong>Admin User</strong> published the new HR Policy.</li>
              <li style={{ padding: '1rem 0' }}>Payroll for October has been successfully processed.</li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card" style={{ maxWidth: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ marginTop: 0, width: '100%', textAlign: 'left' }}>My Attendance Focus</h3>
            <div style={{ width: '100%', height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={attendanceData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {attendanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ background: 'var(--card-bg)', border: 'none', borderRadius: '8px', color: 'var(--text-main)' }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ textAlign: 'center', fontSize: '1.2rem', fontWeight: 700, marginTop: '-120px', color: 'var(--text-main)' }}>
                 {user?.attendancePercentage}%
              </div>
            </div>
            
          </div>

          <div className="glass-card calendar-container" style={{ maxWidth: '100%' }}>
            <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={18} /> Schedule
            </h3>
            <Calendar onChange={setDate} value={date} />
          </div>
        </div>
      </div>
      
      <ChatBox currentUser={user} />
    </div>
  );
}

export default Dashboard;
