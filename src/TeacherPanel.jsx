import React, { useState, useEffect } from "react";

// Панель преподавателя — выставление оценок
function TeacherPanel() {
  const [groups, setGroups] = useState([]);
  const [disciplines, setDisciplines] = useState([]);
  const [students, setStudents] = useState([]);
  const [selGroup, setSelGroup] = useState("");
  const [selDisc, setSelDisc] = useState("");
  const [selType, setSelType] = useState("1");
  const [selSem, setSelSem] = useState("7");
  const [grades, setGrades] = useState({}); // studentId -> оценка
  const [saved, setSaved] = useState({});
  const [msg, setMsg] = useState("");
  const teacherId = localStorage.getItem("userId");

  useEffect(() => {
    fetch("http://localhost:8080/api/groups")
      .then((r) => r.json())
      .then(setGroups)
      .catch(() => {});
    fetch("http://localhost:8080/api/disciplines")
      .then((r) => r.json())
      .then(setDisciplines)
      .catch(() => {});
  }, []);

  
  const loadStudents = async () => {
    if (!selGroup || !selDisc) {
      setMsg("Выберите группу и дисциплину");
      return;
    }
    setMsg("");
    try {
      const res = await fetch(
        `http://localhost:8080/api/students/group/${selGroup}`,
      );
      const data = await res.json();
      setStudents(data);
      
      const gr = await fetch(
        `http://localhost:8080/api/grades/group/${selGroup}/discipline/${selDisc}`,
      );
      const grData = await gr.json();
      const map = {};
      grData.forEach((g) => {
        map[g.studentId] = g.оценка;
      });
      setGrades(map);
    } catch {
      setMsg("Ошибка загрузки данных");
    }
  };

  const ОЦЕНКИ = ["5", "4", "3", "2", "Зачтено", "Не зачтено", "Неявка"];

  const saveGrade = async (studentId) => {
    const оценка = grades[studentId];
    if (!оценка) {
      setMsg("Выберите оценку для студента");
      return;
    }
    try {
      const res = await fetch("http://localhost:8080/api/grades/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: parseInt(studentId),
          disciplineId: parseInt(selDisc),
          teacherId: parseInt(teacherId),
          gradeTypeId: parseInt(selType),
          ocenka: оценка,
          semestr: parseInt(selSem),
        }),
      });
      if (res.ok) {
        setSaved((p) => ({ ...p, [studentId]: true }));
        setMsg("");
      } else {
        const d = await res.json();
        setMsg(d.error || "Ошибка");
      }
    } catch {
      setMsg("Ошибка соединения");
    }
  };

  const getColor = (о) => {
    if (["5", "4", "Зачтено"].includes(о)) return "#e8f5e9";
    if (["3"].includes(о)) return "#fff8e1";
    if (["2", "Не зачтено", "Неявка"].includes(о)) return "#fce4e4";
    return "#fff";
  };

  return (
    <div>
      <h2 style={s.pageTitle}>Выставление оценок</h2>

      {/* Фильтры */}
      <div style={s.card}>
        <div style={s.filterGrid}>
          <div>
            <label style={s.label}>Учебная группа</label>
            <select
              style={s.select}
              value={selGroup}
              onChange={(e) => setSelGroup(e.target.value)}
            >
              <option value="">— Выберите группу —</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.наименование}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={s.label}>Дисциплина</label>
            <select
              style={s.select}
              value={selDisc}
              onChange={(e) => setSelDisc(e.target.value)}
            >
              <option value="">— Выберите дисциплину —</option>
              {disciplines.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.наименование}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={s.label}>Вид контроля</label>
            <select
              style={s.select}
              value={selType}
              onChange={(e) => setSelType(e.target.value)}
            >
              <option value="1">Экзамен</option>
              <option value="2">Зачёт</option>
              <option value="3">Курсовая работа</option>
              <option value="4">Контрольная работа</option>
              <option value="5">Практическая работа</option>
              <option value="6">Лабораторная работа</option>
            </select>
          </div>
          <div>
            <label style={s.label}>Семестр</label>
            <select
              style={s.select}
              value={selSem}
              onChange={(e) => setSelSem(e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button style={s.btnPrimary} onClick={loadStudents}>
          Загрузить студентов
        </button>
      </div>

      {msg && <div style={s.msg}>{msg}</div>}

      {/* Таблица студентов */}
      {students.length > 0 && (
        <div style={s.card}>
          <h3 style={s.cardTitle}>Список студентов — {students.length} чел.</h3>
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>№</th>
                <th style={s.th}>Фамилия Имя Отчество</th>
                <th style={s.th}>Статус</th>
                <th style={s.th}>Оценка</th>
                <th style={s.th}>Действие</th>
              </tr>
            </thead>
            <tbody>
              {students.map((st, i) => (
                <tr key={st.id} style={{ background: getColor(grades[st.id]) }}>
                  <td style={s.td}>{i + 1}</td>
                  <td style={{ ...s.td, fontWeight: "500" }}>
                    {st.фамилия} {st.имя} {st.отчество}
                  </td>
                  <td style={s.td}>
                    <span
                      style={{
                        padding: "2px 10px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        background:
                          st.статус === "Активен" ? "#e8f5e9" : "#fce4e4",
                        color: st.статус === "Активен" ? "#2e7d32" : "#c62828",
                      }}
                    >
                      {st.статус}
                    </span>
                  </td>
                  <td style={s.td}>
                    <select
                      style={s.selectSmall}
                      value={grades[st.id] || ""}
                      onChange={(e) =>
                        setGrades((p) => ({ ...p, [st.id]: e.target.value }))
                      }
                    >
                      <option value="">—</option>
                      {ОЦЕНКИ.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={s.td}>
                    {saved[st.id] ? (
                      <span style={s.savedBadge}>✓ Сохранено</span>
                    ) : (
                      <button
                        style={s.btnSave}
                        onClick={() => saveGrade(st.id)}
                      >
                        Сохранить
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const PURPLE = "#6c3fc5";
const s = {
  pageTitle: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1a0533",
    marginBottom: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "24px",
    marginBottom: "20px",
    boxShadow: "0 2px 12px rgba(108,63,197,0.1)",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1a0533",
    marginBottom: "16px",
  },
  filterGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: "16px",
    marginBottom: "16px",
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: "600",
    color: "#555",
    marginBottom: "6px",
  },
  select: {
    width: "100%",
    padding: "10px 12px",
    border: "2px solid #e0d6ff",
    borderRadius: "8px",
    fontSize: "13px",
    outline: "none",
  },
  selectSmall: {
    padding: "6px 10px",
    border: "2px solid #e0d6ff",
    borderRadius: "6px",
    fontSize: "13px",
  },
  btnPrimary: {
    padding: "11px 28px",
    background: `linear-gradient(135deg,${PURPLE},#9b6dff)`,
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
  },
  btnSave: {
    padding: "6px 16px",
    background: "#6c3fc5",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  savedBadge: { color: "#2e7d32", fontWeight: "600", fontSize: "13px" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    padding: "12px 16px",
    background: "#f0ebff",
    color: "#1a0533",
    fontWeight: "600",
    fontSize: "13px",
    textAlign: "left",
    borderBottom: "2px solid #e0d6ff",
  },
  td: {
    padding: "11px 16px",
    borderBottom: "1px solid #f0ebff",
    fontSize: "13px",
  },
  msg: {
    background: "#fff3cd",
    border: "1px solid #ffc107",
    borderRadius: "8px",
    padding: "10px 16px",
    marginBottom: "16px",
    color: "#856404",
    fontSize: "13px",
  },
};

export default TeacherPanel;
