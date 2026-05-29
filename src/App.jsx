import React, { useState } from 'react';
import Login            from './Login';
import AdminPanel       from './AdminPanel';
import TeacherPanel     from './TeacherPanel';
import CuratorPanel     from './CuratorPanel';

function App() {
    const [role, setRole] = useState(localStorage.getItem('role') || null);

    const handleLoginSuccess = (userRole) => setRole(userRole);

    const handleLogout = () => {
        localStorage.clear();
        setRole(null);
    };

    if (!role) return <Login onLoginSuccess={handleLoginSuccess} />;

    const фамилия = localStorage.getItem('фамилия') || '';

    return (
        <div style={s.app}>
            {/* Шапка */}
            <header style={s.header}>
                <div style={s.headerLeft}>
                    <div style={s.headerLogo}>ИС</div>
                    <div>
                        <div style={s.headerTitle}>Учёт успеваемости студентов</div>
                        <div style={s.headerSub}>Академия ИМСИТ</div>
                    </div>
                </div>
                <div style={s.headerRight}>
                    <div style={s.userInfo}>
                        <div style={s.userAvatar}>{фамилия[0] || '?'}</div>
                        <div>
                            <div style={s.userName}>{фамилия}</div>
                            <div style={s.userRole}>{role}</div>
                        </div>
                    </div>
                    <button onClick={handleLogout} style={s.logoutBtn}>
                        Выйти
                    </button>
                </div>
            </header>

            {/* Контент по роли */}
            <main style={s.main}>
                {role === 'Администрация' && <AdminPanel />}
                {role === 'Преподаватель' && <TeacherPanel />}
                {role === 'Куратор'       && <CuratorPanel />}
            </main>
        </div>
    );
}

const PURPLE = '#6c3fc5';
const s = {
    app:    { minHeight: '100vh', background: '#f5f3ff', fontFamily: "'Segoe UI', Arial, sans-serif" },
    header: {
        background: `linear-gradient(135deg, #1a0533 0%, ${PURPLE} 100%)`,
        padding: '0 32px', height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 20px rgba(108,63,197,0.4)'
    },
    headerLeft:  { display: 'flex', alignItems: 'center', gap: '12px' },
    headerLogo:  {
        width: '40px', height: '40px', borderRadius: '10px',
        background: 'rgba(255,255,255,0.2)', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 'bold', fontSize: '14px'
    },
    headerTitle: { color: '#fff', fontWeight: '700', fontSize: '15px' },
    headerSub:   { color: 'rgba(255,255,255,0.6)', fontSize: '12px' },
    headerRight: { display: 'flex', alignItems: 'center', gap: '16px' },
    userInfo:    { display: 'flex', alignItems: 'center', gap: '10px' },
    userAvatar:  {
        width: '36px', height: '36px', borderRadius: '50%',
        background: 'rgba(255,255,255,0.2)', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 'bold', fontSize: '16px'
    },
    userName:   { color: '#fff', fontSize: '14px', fontWeight: '600' },
    userRole:   { color: 'rgba(255,255,255,0.6)', fontSize: '12px' },
    logoutBtn:  {
        padding: '8px 18px', background: 'rgba(255,255,255,0.15)',
        color: '#fff', border: '1px solid rgba(255,255,255,0.3)',
        borderRadius: '8px', cursor: 'pointer', fontSize: '13px'
    },
    main: { padding: '28px 32px' }
};

export default App;
