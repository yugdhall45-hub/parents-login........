import { useState, useEffect, useRef } from "react";
import "./App.css";

// ── Data ────────────────────────────────────────────────────────────────────
const student = {
  name: "Aanya Sharma",
  class: "Grade 8 – Section B",
  avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Aanya&backgroundColor=b6e3f4",
  overallGrade: "A–",
  gradeScore: 88,
};

const attendance = { percent: 76, total: 120, present: 91 };

const subjects = [
  { name: "Mathematics",  marks: 82, max: 100, icon: "📐" },
  { name: "Science",      marks: 91, max: 100, icon: "🔬" },
  { name: "English",      marks: 67, max: 100, icon: "📖" },
  { name: "History",      marks: 74, max: 100, icon: "🏛️" },
  { name: "Computer Sci", marks: 95, max: 100, icon: "💻" },
  { name: "Art",          marks: 88, max: 100, icon: "🎨" },
];
const PASS_MARK = 70;

const insights = {
  strengths: ["Computer Science", "Science", "Art"],
  weakAreas: [
    "English grammar needs attention — 3 assignments below average",
    "Mathematics word problems: 58% accuracy last month",
  ],
  trend: "improving", // "improving" | "stable" | "declining"
};

const recommendations = [
  { subject: "English",     icon: "📖", tip: "Practice reading comprehension for 20 min daily. Try BBC Learning English podcasts.", priority: "high" },
  { subject: "Mathematics", icon: "📐", tip: "Focus on word-problem strategies. Khan Academy Units 4–6 recommended.", priority: "medium" },
  { subject: "History",     icon: "🏛️", tip: "Create a timeline flashcard set for the next chapter assessment.", priority: "low" },
];

const notifications = [
  { id: 1, type: "exam",      text: "Mid-term schedule released – Math on 22 Apr", time: "2h ago" },
  { id: 2, type: "grade",     text: "Science project graded: 47/50 — Excellent!", time: "Yesterday" },
  { id: 3, type: "attendance",text: "Absent recorded on 11 Apr. Please submit leave note.", time: "3 days ago" },
  { id: 4, type: "feedback",  text: "English teacher: 'Focus on grammar exercises this week.'", time: "5 days ago" },
  { id: 5, type: "event",     text: "Annual Science Fair registrations open until 30 Apr.", time: "1 week ago" },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
const attendanceColor = (p) =>
  p > 85 ? "#22c55e" : p >= 70 ? "#f59e0b" : "#ef4444";

const trendConfig = {
  improving: { label: "↑ Improving", cls: "trend-up" },
  stable:    { label: "→ Stable",    cls: "trend-stable" },
  declining: { label: "↓ Declining", cls: "trend-down" },
};

const notifIcon = { exam: "📅", grade: "⭐", attendance: "📋", feedback: "💬", event: "🎉" };

// ── Circular Progress ────────────────────────────────────────────────────────
function CircularProgress({ percent }) {
  const r = 54, c = 2 * Math.PI * r;
  const dash = (percent / 100) * c;
  const color = attendanceColor(percent);
  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="12" />
      <circle
        cx="70" cy="70" r={r} fill="none"
        stroke={color} strokeWidth="12"
        strokeDasharray={`${dash} ${c}`}
        strokeLinecap="round"
        transform="rotate(-90 70 70)"
        style={{ transition: "stroke-dasharray 1.2s cubic-bezier(.4,0,.2,1)" }}
      />
      <text x="70" y="65" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="700" fontFamily="'Playfair Display', serif">{percent}%</text>
      <text x="70" y="84" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="'DM Sans', sans-serif">attendance</text>
    </svg>
  );
}

// ── Bar Chart ────────────────────────────────────────────────────────────────
function BarChart({ data, passLine }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 300); return () => clearTimeout(t); }, []);
  const max = 100;
  const passY = 100 - (passLine / max) * 100;

  return (
    <div className="bar-chart">
      <div className="bars-wrap">
        {data.map((s, i) => {
          const h = animated ? `${(s.marks / max) * 100}%` : "0%";
          const barColor = s.marks >= passLine ? "#6366f1" : "#ef4444";
          return (
            <div key={s.name} className="bar-col" style={{ animationDelay: `${i * 80}ms` }}>
              <span className="bar-value">{s.marks}</span>
              <div className="bar-bg">
                <div className="bar-fill" style={{ height: h, background: barColor, transitionDelay: `${i * 80}ms` }} />
              </div>
              <span className="bar-label">{s.icon}</span>
              <span className="bar-name">{s.name.split(" ")[0]}</span>
            </div>
          );
        })}
        {/* Pass line */}
        <div className="pass-line" style={{ bottom: `${(passLine / max) * 100}%` }}>
          <span className="pass-line-label">Pass {passLine}</span>
        </div>
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const trend = trendConfig[insights.trend];

  return (
    <div className="app">
      {/* Background noise texture */}
      <div className="bg-texture" />

      <div className="dashboard">

        {/* ── HEADER ── */}
        <header className="header-card card">
          <div className="header-left">
            <div className="avatar-wrap">
              <img src={student.avatar} alt={student.name} className="avatar" />
              <span className="avatar-badge">{student.overallGrade}</span>
            </div>
            <div className="header-info">
              <p className="header-class">{student.class}</p>
              <h1 className="header-name">{student.name}</h1>
              <div className="grade-pill">
                <div className="grade-bar" style={{ width: `${student.gradeScore}%` }} />
                <span>Overall Score: {student.gradeScore}/100</span>
              </div>
            </div>
          </div>
          <div className="header-right">
            <div className="stat-chip">
              <span className="stat-chip-value">{subjects.length}</span>
              <span className="stat-chip-label">Subjects</span>
            </div>
            <div className="stat-chip">
              <span className="stat-chip-value">{attendance.present}</span>
              <span className="stat-chip-label">Days Present</span>
            </div>
            <div className={`trend-badge ${trend.cls}`}>{trend.label}</div>
          </div>
        </header>

        {/* ── GRID ── */}
        <div className="grid">

          {/* Attendance */}
          <section className="card attendance-card">
            <h2 className="card-title">Attendance</h2>
            <div className="attendance-body">
              <CircularProgress percent={attendance.percent} />
              <div className="attendance-meta">
                <div className="att-row">
                  <span className="att-dot green" />
                  <span>Present</span>
                  <strong>{attendance.present}</strong>
                </div>
                <div className="att-row">
                  <span className="att-dot red" />
                  <span>Absent</span>
                  <strong>{attendance.total - attendance.present}</strong>
                </div>
                <div className="att-row">
                  <span className="att-dot gray" />
                  <span>Total Days</span>
                  <strong>{attendance.total}</strong>
                </div>
                <div className="att-status" style={{ color: attendanceColor(attendance.percent) }}>
                  {attendance.percent > 85 ? "🟢 On Track" : attendance.percent >= 70 ? "🟡 Needs Attention" : "🔴 Critical"}
                </div>
              </div>
            </div>
          </section>

          {/* Subject Performance */}
          <section className="card subjects-card">
            <h2 className="card-title">Subject Performance</h2>
            <p className="card-sub">Marks out of 100 · Pass line at {PASS_MARK}</p>
            <BarChart data={subjects} passLine={PASS_MARK} />
            <div className="legend">
              <span><span className="leg-dot indigo" />Above passing</span>
              <span><span className="leg-dot red" />Below passing</span>
              <span><span className="leg-line" />Pass mark</span>
            </div>
          </section>

          {/* AI Insights */}
          <section className="card insights-card">
            <div className="insights-header">
              <h2 className="card-title">AI Insights</h2>
              <span className={`trend-badge sm ${trend.cls}`}>{trend.label}</span>
            </div>

            <div className="insights-block">
              <p className="insights-label">✨ Strengths</p>
              <div className="chips">
                {insights.strengths.map(s => (
                  <span key={s} className="chip chip-green">{s}</span>
                ))}
              </div>
            </div>

            <div className="insights-block">
              <p className="insights-label">⚠️ Areas to Watch</p>
              <ul className="warn-list">
                {insights.weakAreas.map((w, i) => (
                  <li key={i} className="warn-item">
                    <span className="warn-dot" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Recommendations */}
          <section className="card reco-card">
            <h2 className="card-title">Recommendations</h2>
            <div className="reco-list">
              {recommendations.map((r) => (
                <div key={r.subject} className="reco-item">
                  <div className="reco-icon">{r.icon}</div>
                  <div className="reco-body">
                    <div className="reco-top">
                      <span className="reco-subject">{r.subject}</span>
                      <span className={`priority-badge ${r.priority}`}>{r.priority}</span>
                    </div>
                    <p className="reco-tip">{r.tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Notifications */}
          <section className="card notif-card">
            <h2 className="card-title">Recent Updates</h2>
            <ul className="notif-list">
              {notifications.map((n, i) => (
                <li key={n.id} className="notif-item" style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="notif-icon">{notifIcon[n.type]}</span>
                  <div className="notif-content">
                    <p className="notif-text">{n.text}</p>
                    <span className="notif-time">{n.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

        </div>

        <footer className="dash-footer">
          <span>Student Dashboard · Last updated {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
        </footer>
      </div>
    </div>
  );
}
