import React, { useState, useEffect } from 'react';

function GradesJournal() {

    const [groups,             setGroups]             = useState([]);
    const [disciplines,        setDisciplines]        = useState([]);
    const [grades,             setGrades]             = useState([]);
    const [selectedGroup,      setSelectedGroup]      = useState('');
    const [selectedDiscipline, setSelectedDiscipline] = useState('');
    const [message,            setMessage]            = useState('');

    const teacherId = localStorage.getItem('userId');

    useEffect(() => {
        fetchGroups();
        fetchDisciplines();
    }, []);

    const fetchGroups = async () => {
        try {
            const res  = await fetch('http://localhost:8080/api/groups');
            const data = await res.json();
            setGroups(data);
        } catch (e) {
            console.log('Ошибка загрузки групп', e);
        }
    };

    const fetchDisciplines = async () => {
        try {
            const res  = await fetch('http://localhost:8080/api/disciplines');
            const data = await res.json();
            setDisciplines(data);
        } catch (e) {
            console.log('Ошибка загрузки дисциплин', e);
        }
    };

    const fetchGrades = async () => {
        if (!selectedGroup || !selectedDiscipline) return;
        try {
            const res = await fetch(
                `http://localhost:8080/api/grades/group/${selectedGroup}/discipline/${selectedDiscipline}`
            );
            const data = await res.json();
            setGrades(data);
        } catch (e) {
            console.log('Ошибка загрузки оценок', e);
        }
    };

    const saveGrade = async (studentId, ocenka, gradeTypeId) => {
        try {
            const res = await fetch('http://localhost:8080/api/grades/add', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    studentId,
                    disciplineId: parseInt(selectedDiscipline),
                    teacherId:    parseInt(teacherId),
                    gradeTypeId,
                    ocenka:  ocenka,
                    semestr: 7
                })
            });
            const data = await res.json();
            if (res.ok) { setMessage('Оценка сохранена'); fetchGrades(); }
            else        { setMessage(data.error || 'Ошибка'); }
        } catch (e) {
            setMessage('Ошибка соединения с сервером');
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Журнал успеваемости</h2>

            <div style={styles.filters}>
                <select value={selectedGroup}
                        onChange={(e) => setSelectedGroup(e.target.value)}
                        style={styles.select}>
                    <option value="">— Выберите группу —</option>
                    {groups.map(g =>
                        <option key={g.id} value={g.id}>{g.наименование}</option>
                    )}
                </select>

                <select value={selectedDiscipline}
                        onChange={(e) => setSelectedDiscipline(e.target.value)}
                        style={styles.select}>
                    <option value="">— Выберите дисциплину —</option>
                    {disciplines.map(d =>
                        <option key={d.id} value={d.id}>{d.наименование}</option>
                    )}
                </select>

                <button onClick={fetchGrades} style={styles.button}>
                    Загрузить
                </button>
            </div>

            {message && <p style={styles.message}>{message}</p>}

            {grades.length > 0 && (
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.thead}>
                            <th style={styles.th}>Студент</th>
                            <th style={styles.th}>Оценка</th>
                            <th style={styles.th}>Действие</th>
                        </tr>
                    </thead>
                    <tbody>
                        {grades.map(g =>
                            <GradeRow key={g.id} grade={g} onSave={saveGrade} />
                        )}
                    </tbody>
                </table>
            )}

            {grades.length === 0 && selectedGroup && selectedDiscipline && (
                <p style={styles.empty}>Оценки не найдены</p>
            )}
        </div>
    );
}

function GradeRow({ grade, onSave }) {
    const [ocenka, setOcenka] = useState(grade.ocenka || '');
    const оценки = ['5','4','3','2','Зачтено','Не зачтено','Неявка'];

    return (
        <tr style={styles.tr}>
            <td style={styles.td}>{grade.фамилия} {grade.имя}</td>
            <td style={styles.td}>
                <select value={ocenka}
                        onChange={(e) => setOcenka(e.target.value)}
                        style={styles.selectSmall}>
                    <option value="">—</option>
                    {оценки.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
            </td>
            <td style={styles.td}>
                <button onClick={() => onSave(grade.studentId, ocenka, 1)}
                        style={styles.saveBtn}>
                    Сохранить
                </button>
            </td>
        </tr>
    );
}

const styles = {
    container:   { padding: '24px', fontFamily: 'Arial, sans-serif' },
    title:       { color: '#333', marginBottom: '16px' },
    filters:     { display: 'flex', gap: '12px', marginBottom: '16px',
                   flexWrap: 'wrap' },
    select:      { padding: '8px', fontSize: '14px', borderRadius: '4px',
                   border: '1px solid #ccc', minWidth: '220px' },
    selectSmall: { padding: '4px', fontSize: '13px', borderRadius: '4px',
                   border: '1px solid #ccc' },
    button:      { padding: '8px 20px', backgroundColor: '#4a6fa5',
                   color: '#fff', border: 'none', borderRadius: '4px',
                   cursor: 'pointer' },
    saveBtn:     { padding: '4px 12px', backgroundColor: '#5cb85c',
                   color: '#fff', border: 'none', borderRadius: '4px',
                   cursor: 'pointer' },
    message:     { color: '#5cb85c', fontWeight: 'bold' },
    empty:       { color: '#888', fontStyle: 'italic' },
    table:       { width: '100%', borderCollapse: 'collapse',
                   marginTop: '12px' },
    thead:       { backgroundColor: '#4a6fa5', color: '#fff' },
    th:          { padding: '10px', textAlign: 'left',
                   border: '1px solid #ddd', fontSize: '14px' },
    td:          { padding: '8px', border: '1px solid #ddd',
                   fontSize: '13px' },
    tr:          { backgroundColor: '#fff' }
};

export default GradesJournal;