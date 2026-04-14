import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Calendar, 
  Users, 
  Settings, 
  LogOut, 
  Plus, 
  Search, 
  Bell,
  CheckCircle2,
  Clock,
  MoreVertical
} from 'lucide-react';
import Button from '../../components/Button';

interface AdminDashboardProps {
  onExit: () => void;
}

type AdminTab = 'dashboard' | 'appointments' | 'customers' | 'settings';

const AdminDashboard = ({ onExit }: AdminDashboardProps) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      backgroundColor: '#F8F9FA',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      overflow: 'hidden'
    }}>
      {/* Sidebar */}
      <aside style={{
        width: '260px',
        backgroundColor: 'white',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '2rem 1.5rem'
      }}>
        <div style={{ 
          fontFamily: 'var(--font-display)', 
          fontWeight: 700, 
          fontSize: '1.5rem', 
          marginBottom: '3rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <div style={{ width: '32px', height: '32px', backgroundColor: 'black', borderRadius: '8px' }} />
          LUXE Admin
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <SidebarLink icon={<BarChart3 size={20} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarLink icon={<Calendar size={20} />} label="Appointments" active={activeTab === 'appointments'} onClick={() => setActiveTab('appointments')} />
          <SidebarLink icon={<Users size={20} />} label="Customers" active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />
          <SidebarLink icon={<Settings size={20} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </nav>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          <SidebarLink 
            icon={<LogOut size={20} />} 
            label="Exit Demo" 
            onClick={onExit}
          />
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        {/* Top Bar */}
        <header style={{
          height: '80px',
          backgroundColor: 'white',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 3rem'
        }}>
          <div style={{ position: 'relative', width: '300px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search bookings..." 
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 3rem',
                backgroundColor: 'var(--bg-secondary)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <Bell size={20} />
              <div style={{ position: 'absolute', top: -2, right: -2, width: '8px', height: '8px', backgroundColor: '#EF4444', borderRadius: '50%', border: '2px solid white' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '0.75rem' }}>
                JD
              </div>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Jane Detailing</span>
            </div>
          </div>
        </header>

        <div style={{ padding: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
            <div>
              <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', textTransform: 'capitalize' }}>{activeTab}</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                {activeTab === 'dashboard' ? "Welcome back. Here's what's happening today." : `Manage your ${activeTab} and preferences.`}
              </p>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                backgroundColor: 'black',
                color: 'white',
                border: 'none',
                padding: '0.875rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                fontSize: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
                marginLeft: 'auto'
              }}
            >
              <Plus size={18} /> New Appointment
            </motion.button>
          </div>

          {activeTab === 'dashboard' && (
            <>
              {/* Stats Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                <StatCard label="Total Revenue" value="$12,840" growth="+12%" />
                <StatCard label="Active Bookings" value="24" growth="+5%" />
                <StatCard label="Avg. Order Value" value="$534" growth="+2%" />
                <StatCard label="Cancellations" value="2%" growth="-1%" negative />
              </div>

              {/* Bookings Table */}
              <section style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <h3 style={{ fontSize: '1.125rem' }}>Recent Bookings</h3>
                   <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>View All</span>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
                      <th style={tableHeaderStyle}>Customer</th>
                      <th style={tableHeaderStyle}>Service</th>
                      <th style={tableHeaderStyle}>Vehicle</th>
                      <th style={tableHeaderStyle}>Date</th>
                      <th style={tableHeaderStyle}>Status</th>
                      <th style={tableHeaderStyle}>Amount</th>
                      <th style={tableHeaderStyle}></th>
                    </tr>
                  </thead>
                  <tbody>
                    <TableRow 
                      name="Marcus Aurelius" 
                      email="m.aurelius@rome.com" 
                      service="Ceramic Pro" 
                      vehicle="Ferrari Roma" 
                      date="Apr 15, 2026" 
                      status="Confirmed" 
                      amount="$899" 
                    />
                    <TableRow 
                      name="Elon Musk" 
                      email="elon@x.com" 
                      service="Essential Detail" 
                      vehicle="Tesla Roadster" 
                      date="Apr 16, 2026" 
                      status="Pending" 
                      amount="$199" 
                    />
                    <TableRow 
                      name="Lewis Hamilton" 
                      email="lewis@f1.com" 
                      service="Luxe Interior" 
                      vehicle="Mercedes AMG GT" 
                      date="Apr 17, 2026" 
                      status="Confirmed" 
                      amount="$299" 
                    />
                  </tbody>
                </table>
              </section>
            </>
          )}

          {activeTab !== 'dashboard' && (
            <div style={{ 
              backgroundColor: 'white', 
              borderRadius: 'var(--radius-lg)', 
              border: '1px solid var(--border)', 
              padding: '5rem',
              textAlign: 'center'
            }}>
              <p style={{ color: 'var(--text-secondary)' }}>This module is currently in development for the demo.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const SidebarLink = ({ icon, label, active, onClick }: any) => (
  <div 
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem 1rem',
      borderRadius: 'var(--radius-md)',
      backgroundColor: active ? 'var(--bg-secondary)' : 'transparent',
      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: active ? 600 : 500,
      transition: 'all 0.2s ease'
    }}
  >
    {icon}
    {label}
  </div>
);

const StatCard = ({ label, value, growth, negative }: any) => (
  <motion.div
    whileHover={{ y: -5 }}
    style={{
      backgroundColor: 'white',
      padding: '1.5rem',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    }}
  >
    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{label}</span>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: '1.75rem', fontWeight: 700 }}>{value}</span>
      <span style={{ 
        fontSize: '0.75rem', 
        fontWeight: 600, 
        color: negative ? '#EF4444' : '#10B981',
        padding: '0.25rem 0.5rem',
        backgroundColor: negative ? '#FEF2F2' : '#ECFDF5',
        borderRadius: '1rem'
      }}>
        {growth}
      </span>
    </div>
  </motion.div>
);

const TableRow = ({ name, email, service, vehicle, date, status, amount }: any) => (
  <tr style={{ borderBottom: '1px solid var(--border)' }}>
    <td style={tableCellStyle}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontWeight: 600 }}>{name}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{email}</span>
      </div>
    </td>
    <td style={tableCellStyle}>{service}</td>
    <td style={tableCellStyle}>{vehicle}</td>
    <td style={tableCellStyle}>{date}</td>
    <td style={tableCellStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
        {status === 'Confirmed' ? <CheckCircle2 size={14} color="#10B981" /> : <Clock size={14} color="#F59E0B" />}
        {status}
      </div>
    </td>
    <td style={{ ...tableCellStyle, fontWeight: 600 }}>{amount}</td>
    <td style={tableCellStyle}><MoreVertical size={16} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} /></td>
  </tr>
);

const tableHeaderStyle: React.CSSProperties = {
  textAlign: 'left',
  padding: '1rem 2rem',
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--text-secondary)',
  textTransform: 'uppercase',
  letterSpacing: '0.05em'
};

const tableCellStyle: React.CSSProperties = {
  padding: '1.25rem 2rem',
  fontSize: '0.875rem'
};

export default AdminDashboard;
