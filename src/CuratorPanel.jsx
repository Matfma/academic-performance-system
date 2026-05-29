import React, { useState, useEffect } from 'react';

// Панель куратора — просмотр успеваемости группы
function CuratorPanel() {
    const [groups,   setGroups]   = useState([]);
    const [selGroup, setSelGroup] = useState('');
    const [students, setStudents] = useState([]);
    const [grades,   setGrades]   = useState([]);
    const [tab,      setTab]      = useState('students'); // 'students' | 'debts' | 'report'

    useEffect(() => {
        fetch('http://localhost:8080/api/groups').then(r=>r.json()).then(setGroups).catch(()=>{});
    }, []);

    const loadData = async () => {
        if (!selGroup) return;
        try {
            const [sRes, gRes] = await Promise.all([
                fetch(`http://localhost:8080/api/students/group/${selGroup}`),
                fetch(`http://localhost:8080/api/grades/group/${selGroup}/all`)
            ]);
            setStudents(await sRes.json());
            setGrades(await gRes.json());
        } catch {}
    };

    // Подсчёт статистики по студенту
    const getStats = (studentId) => {
        const sg = grades.filter(g => g.studentId === studentId);
        const passed = sg.filter(g => ['5','4','3','Зачтено'].includes(g.оценка)).length;
        const failed = sg.filter(g => ['2','Не зачтено','Неявка'].includes(g.оценка)).length;
        return { total: sg.length, passed, failed };
    };

    const debts = students.filter(st => {
        const { failed } = getStats(st.id);
        return failed > 0;
    });

    return (
        <div>
            <h2 style={s.pageTitle}>Успеваемость группы</h2>

            {/* Выбор группы */}
            <div style={s.card}>
                <div style={{display:'flex', gap:'16px', alignItems:'flex-end'}}>
                    <div style={{flex:1}}>
                        <label style={s.label}>Учебная группа</label>
                        <select style={s.select} value={selGroup} onChange={e=>setSelGroup(e.target.value)}>
                            <option value="">— Выберите группу —</option>
                            {groups.map(g=><option key={g.id} value={g.id}>{g.наименование}</option>)}
                        </select>
                    </div>
                    <button style={s.btnPrimary} onClick={loadData}>Загрузить</button>
                </div>
            </div>

            {students.length > 0 && (
                <>
                    {/* Статистика */}
                    <div style={s.statsRow}>
                        <div style={s.statCard}>
                            <div style={s.statNum}>{students.length}</div>
                            <div style={s.statLabel}>Студентов</div>
                        </div>
                        <div style={s.statCard}>
                            <div style={{...s.statNum, color:'#2e7d32'}}>{students.filter(st=>getStats(st.id).failed===0 && getStats(st.id).total>0).length}</div>
                            <div style={s.statLabel}>Без задолженностей</div>
                        </div>
                        <div style={{...s.statCard, borderLeft:'4px solid #c62828'}}>
                            <div style={{...s.statNum, color:'#c62828'}}>{debts.length}</div>
                            <div style={s.statLabel}>Задолженности</div>
                        </div>
                    </div>

                    {/* Вкладки */}
                    <div style={s.tabRow}>
                        {[['students','Список студентов'],['debts','Задолженности'],['report','Отчёт']].map(([key,label])=>(
                            <button key={key} style={tab===key ? s.tabActive : s.tab} onClick={()=>setTab(key)}>{label}</button>
                        ))}
                    </div>

                    {/* Список студентов */}
                    {tab==='students' && (
                        <div style={s.card}>
                            <table style={s.table}>
                                <thead>
                                    <tr>
                                        <th style={s.th}>№</th>
                                        <th style={s.th}>Студент</th>
                                        <th style={s.th}>Статус</th>
                                        <th style={s.th}>Всего оценок</th>
                                        <th style={s.th}>Сдано</th>
                                        <th style={s.th}>Задолженности</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((st,i)=>{
                                        const { total, passed, failed } = getStats(st.id);
                                        return (
                                            <tr key={st.id} style={{background: failed>0?'#fff5f5':'#fff'}}>
                                                <td style={s.td}>{i+1}</td>
                                                <td style={{...s.td,fontWeight:'500'}}>{st.фамилия} {st.имя} {st.отчество}</td>
                                                <td style={s.td}>
                                                    <span style={{padding:'2px 10px',borderRadius:'12px',fontSize:'12px',
                                                        background:st.статус==='Активен'?'#e8f5e9':'#fce4e4',
                                                        color:st.статус==='Активен'?'#2e7d32':'#c62828'}}>{st.статус}</span>
                                                </td>
                                                <td style={{...s.td,textAlign:'center'}}>{total}</td>
                                                <td style={{...s.td,textAlign:'center',color:'#2e7d32',fontWeight:'600'}}>{passed}</td>
                                                <td style={{...s.td,textAlign:'center',color: failed>0?'#c62828':'#888',fontWeight: failed>0?'700':'400'}}>{failed}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Задолженности */}
                    {tab==='debts' && (
                        <div style={s.card}>
                            {debts.length===0
                                ? <div style={s.empty}>✓ Задолженностей нет</div>
                                : (
                                    <table style={s.table}>
                                        <thead>
                                            <tr>
                                                <th style={s.th}>Студент</th>
                                                <th style={s.th}>Дисциплина</th>
                                                <th style={s.th}>Оценка</th>
                                                <th style={s.th}>Семестр</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {grades.filter(g=>['2','Не зачтено','Неявка'].includes(g.оценка)).map((g,i)=>(
                                                <tr key={i} style={{background:'#fff5f5'}}>
                                                    <td style={s.td}>{g.studentФамилия} {g.studentИмя}</td>
                                                    <td style={s.td}>{g.disciplineНаименование}</td>
                                                    <td style={{...s.td,color:'#c62828',fontWeight:'700'}}>{g.оценка}</td>
                                                    <td style={s.td}>{g.семестр}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )
                            }
                        </div>
                    )}

                    {/* Отчёт */}
                    {tab==='report' && (
                        <div style={s.card}>
                            <h3 style={s.cardTitle}>Сводный отчёт по группе</h3>
                            {students.map(st=>{
                                const sg = grades.filter(g=>g.studentId===st.id);
                                return (
                                    <div key={st.id} style={s.reportRow}>
                                        <div style={s.reportName}>{st.фамилия} {st.имя}</div>
                                        <div style={s.reportGrades}>
                                            {sg.length===0
                                                ? <span style={{color:'#aaa',fontSize:'13px'}}>Нет оценок</span>
                                                : sg.map((g,i)=>(
                                                    <span key={i} style={{
                                                        ...s.gradeBadge,
                                                        background: ['5','4','Зачтено'].includes(g.оценка)?'#e8f5e9':['3'].includes(g.оценка)?'#fff8e1':'#fce4e4',
                                                        color: ['5','4','Зачтено'].includes(g.оценка)?'#2e7d32':['3'].includes(g.оценка)?'#f57f17':'#c62828'
                                                    }}>
                                                        {g.оценка}
                                                    </span>
                                                ))
                                            }
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

const PURPLE = '#6c3fc5';
const s = {
    pageTitle:  { fontSize:'22px', fontWeight:'700', color:'#1a0533', marginBottom:'20px' },
    card:       { background:'#fff', borderRadius:'12px', padding:'24px', marginBottom:'20px', boxShadow:'0 2px 12px rgba(108,63,197,0.1)' },
    cardTitle:  { fontSize:'16px', fontWeight:'600', color:'#1a0533', marginBottom:'16px' },
    label:      { display:'block', fontSize:'12px', fontWeight:'600', color:'#555', marginBottom:'6px' },
    select:     { width:'100%', padding:'10px 12px', border:'2px solid #e0d6ff', borderRadius:'8px', fontSize:'13px', outline:'none' },
    btnPrimary: { padding:'11px 28px', background:`linear-gradient(135deg,${PURPLE},#9b6dff)`, color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer', fontSize:'14px', fontWeight:'600', whiteSpace:'nowrap' },
    statsRow:   { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'16px', marginBottom:'20px' },
    statCard:   { background:'#fff', borderRadius:'12px', padding:'20px 24px', boxShadow:'0 2px 12px rgba(108,63,197,0.1)', borderLeft:'4px solid #6c3fc5' },
    statNum:    { fontSize:'32px', fontWeight:'700', color:'#1a0533' },
    statLabel:  { fontSize:'13px', color:'#888', marginTop:'4px' },
    tabRow:     { display:'flex', gap:'8px', marginBottom:'16px' },
    tab:        { padding:'9px 20px', border:'2px solid #e0d6ff', borderRadius:'8px', background:'#fff', cursor:'pointer', fontSize:'13px', color:'#555' },
    tabActive:  { padding:'9px 20px', border:'2px solid #6c3fc5', borderRadius:'8px', background:'#6c3fc5', cursor:'pointer', fontSize:'13px', color:'#fff', fontWeight:'600' },
    table:      { width:'100%', borderCollapse:'collapse' },
    th:         { padding:'12px 16px', background:'#f0ebff', color:'#1a0533', fontWeight:'600', fontSize:'13px', textAlign:'left', borderBottom:'2px solid #e0d6ff' },
    td:         { padding:'11px 16px', borderBottom:'1px solid #f0ebff', fontSize:'13px' },
    empty:      { textAlign:'center', padding:'32px', color:'#2e7d32', fontSize:'16px', fontWeight:'600' },
    reportRow:  { display:'flex', alignItems:'center', padding:'12px 0', borderBottom:'1px solid #f0ebff', gap:'16px' },
    reportName: { width:'200px', fontWeight:'600', fontSize:'14px', color:'#1a0533' },
    reportGrades:{ display:'flex', gap:'8px', flexWrap:'wrap' },
    gradeBadge: { padding:'3px 10px', borderRadius:'12px', fontSize:'13px', fontWeight:'600' }
};

export default CuratorPanel;
