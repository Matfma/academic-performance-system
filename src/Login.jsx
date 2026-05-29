import React, { useState } from 'react';

function Login({ onLoginSuccess }) {
    const [mode,     setMode]     = useState('login'); // 'login' или 'register'
    const [email,    setEmail]    = useState('');
    const [password, setPassword] = useState('');
    const [fam,      setFam]      = useState('');
    const [name,     setName]     = useState('');
    const [code,     setCode]     = useState(''); // код доступа от администрации
    const [error,    setError]    = useState('');
    const [success,  setSuccess]  = useState('');

    // Авторизация
    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res  = await fetch('http://localhost:8080/api/auth/login', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (!res.ok) { setError(data.error || 'Ошибка входа'); return; }
            localStorage.setItem('userId',   data.userId);
            localStorage.setItem('role',     data.role);
            localStorage.setItem('фамилия',  data.фамилия);
            onLoginSuccess(data.role);
        } catch { setError('Сервер недоступен'); }
    };

    // Регистрация — только по коду доступа выданному администрацией
    const handleRegister = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');
        // Коды доступа: TEACH2024 — преподаватель, KURAT2024 — куратор
        const allowedCodes = { 'TEACH2024': 'Преподаватель', 'KURAT2024': 'Куратор' };
        if (!allowedCodes[code]) {
            setError('Неверный код доступа. Получите код у администрации.');
            return;
        }
        try {
            const res  = await fetch('http://localhost:8080/api/auth/register', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify({ email, password, фамилия: fam, имя: name, код: code })
            });
            const data = await res.json();
            if (!res.ok) { setError(data.error || 'Ошибка регистрации'); return; }
            setSuccess('Регистрация прошла успешно! Войдите в систему.');
            setMode('login');
        } catch { setError('Сервер недоступен'); }
    };

    return (
        <div style={s.page}>
            <div style={s.card}>
                {/* Логотип */}
                <div style={s.logo}>
                    <div style={s.logoIcon}>ИС</div>
                    <div>
                        <div style={s.logoTitle}>Академия ИМСИТ</div>
                        <div style={s.logoSub}>Учёт успеваемости студентов</div>
                    </div>
                </div>

                {/* Переключатель вкладок */}
                <div style={s.tabs}>
                    <button
                        style={mode === 'login' ? s.tabActive : s.tab}
                        onClick={() => { setMode('login'); setError(''); }}>
                        Вход
                    </button>
                    <button
                        style={mode === 'register' ? s.tabActive : s.tab}
                        onClick={() => { setMode('register'); setError(''); }}>
                        Регистрация
                    </button>
                </div>

                {/* Форма входа */}
                {mode === 'login' && (
                    <form onSubmit={handleLogin} style={s.form}>
                        <label style={s.label}>Email</label>
                        <input style={s.input} type="email" value={email}
                               onChange={e => setEmail(e.target.value)}
                               placeholder="example@imsit.ru" required />

                        <label style={s.label}>Пароль</label>
                        <input style={s.input} type="password" value={password}
                               onChange={e => setPassword(e.target.value)}
                               placeholder="Введите пароль" required />

                        {error   && <div style={s.error}>{error}</div>}
                        {success && <div style={s.successMsg}>{success}</div>}

                        <button type="submit" style={s.btn}>Войти</button>

                        <div style={s.hint}>
                            Тестовый вход:<br/>
                            <b>shmakov@imsit.ru</b> / hash_admin_001 (Администрация)<br/>
                            <b>ivanova@imsit.ru</b> / hash_teach_002 (Преподаватель)<br/>
                            <b>sidorova@imsit.ru</b> / hash_kur_004 (Куратор)
                        </div>
                    </form>
                )}

                {/* Форма регистрации */}
                {mode === 'register' && (
                    <form onSubmit={handleRegister} style={s.form}>
                        <div style={s.infoBox}>
                            Регистрация доступна только сотрудникам колледжа.
                            Получите <b>код доступа</b> у администрации и заполните форму.
                        </div>

                        <label style={s.label}>Фамилия</label>
                        <input style={s.input} type="text" value={fam}
                               onChange={e => setFam(e.target.value)}
                               placeholder="Введите фамилию" required />

                        <label style={s.label}>Имя</label>
                        <input style={s.input} type="text" value={name}
                               onChange={e => setName(e.target.value)}
                               placeholder="Введите имя" required />

                        <label style={s.label}>Email</label>
                        <input style={s.input} type="email" value={email}
                               onChange={e => setEmail(e.target.value)}
                               placeholder="example@imsit.ru" required />

                        <label style={s.label}>Пароль</label>
                        <input style={s.input} type="password" value={password}
                               onChange={e => setPassword(e.target.value)}
                               placeholder="Придумайте пароль" required />

                        <label style={s.label}>Код доступа от администрации</label>
                        <input style={s.input} type="text" value={code}
                               onChange={e => setCode(e.target.value.toUpperCase())}
                               placeholder="Например: TEACH2026" required />

                        {error && <div style={s.error}>{error}</div>}

                        <button type="submit" style={s.btn}>Зарегистрироваться</button>
                    </form>
                )}
            </div>
        </div>
    );
}

const PURPLE = '#6c3fc5';
const PURPLE_DARK = '#5230a0';
const PURPLE_LIGHT = '#f0ebff';

const s = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a0533 0%, #6c3fc5 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: "'Segoe UI', Arial, sans-serif"
    },
    card: {
        background: '#fff', borderRadius: '16px',
        padding: '36px 40px', width: '420px',
        boxShadow: '0 20px 60px rgba(108,63,197,0.3)'
    },
    logo: {
        display: 'flex', alignItems: 'center', gap: '12px',
        marginBottom: '24px'
    },
    logoIcon: {
        width: '48px', height: '48px', borderRadius: '12px',
        background: `linear-gradient(135deg, ${PURPLE}, #9b6dff)`,
        color: '#fff', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontWeight: 'bold', fontSize: '16px'
    },
    logoTitle: { fontWeight: '700', fontSize: '15px', color: '#1a0533' },
    logoSub:   { fontSize: '12px', color: '#888' },
    tabs: {
        display: 'flex', background: PURPLE_LIGHT,
        borderRadius: '8px', padding: '4px', marginBottom: '24px'
    },
    tab: {
        flex: 1, padding: '8px', border: 'none',
        background: 'transparent', cursor: 'pointer',
        borderRadius: '6px', color: '#666', fontSize: '14px'
    },
    tabActive: {
        flex: 1, padding: '8px', border: 'none',
        background: PURPLE, cursor: 'pointer',
        borderRadius: '6px', color: '#fff',
        fontSize: '14px', fontWeight: '600'
    },
    form:  { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontSize: '13px', fontWeight: '600', color: '#444', marginTop: '6px' },
    input: {
        padding: '11px 14px', fontSize: '14px',
        border: '2px solid #e0d6ff', borderRadius: '8px',
        outline: 'none', transition: 'border 0.2s',
        fontFamily: 'inherit'
    },
    btn: {
        marginTop: '16px', padding: '13px',
        background: `linear-gradient(135deg, ${PURPLE}, #9b6dff)`,
        color: '#fff', border: 'none', borderRadius: '8px',
        fontSize: '15px', fontWeight: '600', cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(108,63,197,0.4)'
    },
    error: {
        background: '#fff0f0', border: '1px solid #ffcccc',
        borderRadius: '6px', padding: '8px 12px',
        color: '#c0392b', fontSize: '13px', marginTop: '4px'
    },
    successMsg: {
        background: '#f0fff4', border: '1px solid #b7f5c8',
        borderRadius: '6px', padding: '8px 12px',
        color: '#1a7a3a', fontSize: '13px'
    },
    infoBox: {
        background: PURPLE_LIGHT, borderRadius: '8px',
        padding: '10px 14px', fontSize: '13px',
        color: PURPLE_DARK, marginBottom: '8px',
        border: `1px solid #d5c5ff`
    },
    hint: {
        marginTop: '16px', fontSize: '11px',
        color: '#aaa', lineHeight: '1.6',
        borderTop: '1px solid #f0ebff', paddingTop: '12px'
    }
};

export default Login;
