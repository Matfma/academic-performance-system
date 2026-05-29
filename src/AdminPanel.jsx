import React, { useState, useEffect } from 'react';

function AdminPanel() {
    const [tab,         setTab]         = useState('overview');
    const [students,    setStudents]    = useState([]);
    const [groups,      setGroups]      = useState([]);
    const [disciplines, setDisciplines] = useState([]);
    const [grades,      setGrades]      = useState([]);

    useEffect(() => {
        fetch('http://localhost:8080/api/students').then(r=>r.json()).then(d=>setStudents(Array.isArray(d)?d:[])).catch(()=>{});
        fetch('http://localhost:8080/api/groups').then(r=>r.json()).then(d=>setGroups(Array.isArray(d)?d:[])).catch(()=>{});
        fetch('http://localhost:8080/api/disciplines').then(r=>r.json()).then(d=>setDisciplines(Array.isArray(d)?d:[])).catch(()=>{});
        fetch('http://localhost:8080/api/grades/all').then(r=>r.json()).then(d=>setGrades(Array.isArray(d)?d:[])).catch(()=>{});
    }, []);

    // Безопасно получить значение поля (нативный SQL может вернуть разный регистр)
    const get = (obj, ...keys) => {
        for (const k of keys) {
            if (obj[k] !== undefined && obj[k] !== null) return obj[k];
        }
        return '—';
    };

    const debts = grades.filter(g =>
        ['2','Не зачтено','Неявка'].includes(get(g,'оценка','ocenka'))
    );

    const statusBadge = (st) => ({
        padding:'2px 10px', borderRadius:'12px', fontSize:'12px',
        background: st==='Активен'?'#e8f5e9':'#fce4e4',
        color:      st==='Активен'?'#2e7d32':'#c62828'
    });

    const gradeBadge = (о) => ({
        padding:'2px 10px', borderRadius:'12px', fontSize:'12px', fontWeight:'600',
        background: ['5','4','Зачтено'].includes(о)?'#e8f5e9':['2','Не зачтено','Неявка'].includes(о)?'#fce4e4':'#fff8e1',
        color:      ['5','4','Зачтено'].includes(о)?'#2e7d32':['2','Не зачтено','Неявка'].includes(о)?'#c62828':'#f57f17'
    });

    const TABS = [
        ['overview','📊 Обзор'],['students','👥 Студенты'],
        ['groups','🏫 Группы'],['disciplines','📚 Дисциплины'],
        ['debts','⚠️ Задолженности']
    ];

    return (
        <div style={{display:'flex',gap:'24px'}}>
            <div style={s.sidebar}>
                <div style={s.sideTitle}>Панель администрации</div>
                {TABS.map(([key,label])=>(
                    <button key={key} style={tab===key?s.sideActive:s.sideItem} onClick={()=>setTab(key)}>{label}</button>
                ))}
            </div>

            <div style={{flex:1}}>

                {/* ОБЗОР */}
                {tab==='overview' && <>
                    <h2 style={s.title}>Обзор системы</h2>
                    <div style={s.statsGrid}>
                        {[[students.length,'Студентов','#6c3fc5'],[groups.length,'Групп','#6c3fc5'],
                          [disciplines.length,'Дисциплин','#6c3fc5'],[debts.length,'Задолженностей','#c62828']
                        ].map(([n,l,c],i)=>(
                            <div key={i} style={{...s.statCard,borderColor:c}}>
                                <div style={{...s.statNum,color:c}}>{n}</div>
                                <div style={s.statLabel}>{l}</div>
                            </div>
                        ))}
                    </div>
                    <div style={s.card}>
                        <h3 style={s.cardTitle}>Последние оценки</h3>
                        <table style={s.table}><thead><tr>
                            <th style={s.th}>Студент</th><th style={s.th}>Дисциплина</th>
                            <th style={s.th}>Оценка</th><th style={s.th}>Семестр</th>
                            <th style={s.th}>Преподаватель</th>
                        </tr></thead><tbody>
                            {grades.slice(0,8).map((g,i)=>{
                                const oc = get(g,'оценка','ocenka');
                                return (<tr key={i}>
                                    <td style={{...s.td,fontWeight:'500'}}>
                                        {get(g,'studentФамилия','studentфамилия')} {get(g,'studentИмя','studentимя')}
                                    </td>
                                    <td style={s.td}>{get(g,'disciplineНаименование','disciplineнаименование')}</td>
                                    <td style={s.td}><span style={gradeBadge(oc)}>{oc}</span></td>
                                    <td style={s.td}>{get(g,'semestr','семестр')}</td>
                                    <td style={s.td}>{get(g,'teacherФамилия','teacherфамилия')}</td>
                                </tr>);
                            })}
                        </tbody></table>
                    </div>
                </>}

                {/* СТУДЕНТЫ */}
                {tab==='students' && <>
                    <h2 style={s.title}>Управление студентами</h2>
                    <div style={s.card}>
                        <table style={s.table}><thead><tr>
                            <th style={s.th}>№</th><th style={s.th}>Фамилия Имя Отчество</th>
                            <th style={s.th}>Группа</th><th style={s.th}>Статус</th>
                        </tr></thead><tbody>
                            {students.map((st,i)=>{
                                const fam = get(st,'фамилия'); const im = get(st,'имя'); const ot = get(st,'отчество');
                                const stat = get(st,'статус'); const gid = st.groupId || st.group_id;
                                const grp = groups.find(g=>g.id===gid);
                                return (<tr key={i}>
                                    <td style={s.td}>{i+1}</td>
                                    <td style={{...s.td,fontWeight:'500'}}>{fam} {im} {ot}</td>
                                    <td style={s.td}>{grp ? get(grp,'наименование') : '—'}</td>
                                    <td style={s.td}><span style={statusBadge(stat)}>{stat}</span></td>
                                </tr>);
                            })}
                        </tbody></table>
                    </div>
                </>}

                {/* ГРУППЫ */}
                {tab==='groups' && <>
                    <h2 style={s.title}>Учебные группы</h2>
                    <div style={s.card}>
                        <table style={s.table}><thead><tr>
                            <th style={s.th}>№</th><th style={s.th}>Наименование</th>
                            <th style={s.th}>Курс</th><th style={s.th}>Специальность</th>
                            <th style={s.th}>Студентов</th>
                        </tr></thead><tbody>
                            {groups.map((g,i)=>(
                                <tr key={g.id}>
                                    <td style={s.td}>{i+1}</td>
                                    <td style={{...s.td,fontWeight:'600',color:'#1a0533'}}>{get(g,'наименование')}</td>
                                    <td style={s.td}>{get(g,'курс')}</td>
                                    <td style={s.td}>{get(g,'специальность')}</td>
                                    <td style={{...s.td,textAlign:'center'}}>
                                        {students.filter(st=>(st.groupId||st.group_id)===g.id).length}
                                    </td>
                                </tr>
                            ))}
                        </tbody></table>
                    </div>
                </>}

                {/* ДИСЦИПЛИНЫ */}
                {tab==='disciplines' && <>
                    <h2 style={s.title}>Дисциплины</h2>
                    <div style={s.card}>
                        <table style={s.table}><thead><tr>
                            <th style={s.th}>№</th><th style={s.th}>Наименование</th>
                            <th style={s.th}>Семестр</th><th style={s.th}>Часов</th>
                        </tr></thead><tbody>
                            {disciplines.map((d,i)=>(
                                <tr key={d.id}>
                                    <td style={s.td}>{i+1}</td>
                                    <td style={{...s.td,fontWeight:'500'}}>{get(d,'наименование')}</td>
                                    <td style={{...s.td,textAlign:'center'}}>{get(d,'семестр','semestr')}</td>
                                    <td style={{...s.td,textAlign:'center'}}>{get(d,'количествоЧасов','количество_часов')}</td>
                                </tr>
                            ))}
                        </tbody></table>
                    </div>
                </>}

                {/* ЗАДОЛЖЕННОСТИ */}
                {tab==='debts' && <>
                    <h2 style={s.title}>Академические задолженности</h2>
                    <div style={s.card}>
                        {debts.length===0
                            ? <div style={s.empty}>✓ Задолженностей нет</div>
                            : <table style={s.table}><thead><tr>
                                <th style={s.th}>Студент</th><th style={s.th}>Дисциплина</th>
                                <th style={s.th}>Оценка</th><th style={s.th}>Семестр</th>
                                <th style={s.th}>Преподаватель</th>
                            </tr></thead><tbody>
                                {debts.map((g,i)=>{
                                    const oc = get(g,'оценка','ocenka');
                                    return (<tr key={i} style={{background:'#fff5f5'}}>
                                        <td style={{...s.td,fontWeight:'500'}}>
                                            {get(g,'studentФамилия','studentфамилия')} {get(g,'studentИмя','studentимя')}
                                        </td>
                                        <td style={s.td}>{get(g,'disciplineНаименование','disciplineнаименование')}</td>
                                        <td style={{...s.td,color:'#c62828',fontWeight:'700'}}>{oc}</td>
                                        <td style={s.td}>{get(g,'semestr','семестр')}</td>
                                        <td style={s.td}>{get(g,'teacherФамилия','teacherфамилия')}</td>
                                    </tr>);
                                })}
                            </tbody></table>
                        }
                    </div>
                </>}
            </div>
        </div>
    );
}

const PURPLE='#6c3fc5';
const s={
    sidebar:{width:'220px',flexShrink:0},
    sideTitle:{fontSize:'11px',fontWeight:'700',color:'#888',textTransform:'uppercase',letterSpacing:'1px',marginBottom:'12px',padding:'0 12px'},
    sideItem:{display:'block',width:'100%',padding:'11px 16px',background:'transparent',border:'none',borderRadius:'8px',cursor:'pointer',fontSize:'13px',color:'#444',textAlign:'left',marginBottom:'2px'},
    sideActive:{display:'block',width:'100%',padding:'11px 16px',background:'#f0ebff',border:'none',borderRadius:'8px',cursor:'pointer',fontSize:'13px',color:PURPLE,textAlign:'left',marginBottom:'2px',fontWeight:'600'},
    title:{fontSize:'22px',fontWeight:'700',color:'#1a0533',marginBottom:'20px'},
    card:{background:'#fff',borderRadius:'12px',padding:'24px',marginBottom:'20px',boxShadow:'0 2px 12px rgba(108,63,197,0.1)'},
    cardTitle:{fontSize:'16px',fontWeight:'600',color:'#1a0533',marginBottom:'16px'},
    statsGrid:{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'16px',marginBottom:'20px'},
    statCard:{background:'#fff',borderRadius:'12px',padding:'20px',boxShadow:'0 2px 12px rgba(108,63,197,0.1)',borderLeft:'4px solid #6c3fc5'},
    statNum:{fontSize:'32px',fontWeight:'700',color:'#1a0533'},
    statLabel:{fontSize:'13px',color:'#888',marginTop:'4px'},
    table:{width:'100%',borderCollapse:'collapse'},
    th:{padding:'12px 16px',background:'#f0ebff',color:'#1a0533',fontWeight:'600',fontSize:'13px',textAlign:'left',borderBottom:'2px solid #e0d6ff'},
    td:{padding:'11px 16px',borderBottom:'1px solid #f0ebff',fontSize:'13px'},
    empty:{textAlign:'center',padding:'32px',color:'#2e7d32',fontSize:'16px',fontWeight:'600'}
};

export default AdminPanel;
