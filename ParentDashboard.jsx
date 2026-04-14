import React, { useState } from 'react';
import { 
  Bell, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Award, 
  AlertTriangle, 
  CheckCircle, 
  BookOpen, 
  Brain, 
  Clock,
  User
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ReferenceLine, 
  ResponsiveContainer,
  Cell
} from 'recharts';

// --- MOCK DATA ---
const student = {
  name: "Sarah Jenkins",
  gradeClass: "Grade 8 - Section A",
  overallGrade: "A-",
  attendance: 88, // Try changing to 82 or 65 to see color shifts
  photo: "https://i.pravatar.cc/150?u=sarah"
};

const subjects = [
  { name: 'Math', marks: 85, fill: '#3b82f6' },
  { name: 'Science', marks: 92, fill: '#3b82f6' },
  { name: 'English', marks: 78, fill: '#3b82f6' },
  { name: 'History', marks: 65, fill: '#eab308' },
  { name: 'Art', marks: 95, fill: '#3b82f6' },
];

const insights = {
  strengths: ["Science Concepts", "Creative Arts", "Class Participation"],
  weaknesses: ["Algebraic Equations", "Historical Dates"],
  trend: "Improving", // "Improving", "Stable", "Declining"
};

const recommendations = [
  { id: 1, subject: "Math", icon: Brain, tip: "Practice algebraic expressions for 15 mins daily.", priority: "High" },
  { id: 2, subject: "History", icon: BookOpen, tip: "Review WWII timelines before next week's quiz.", priority: "Medium" },
  { id: 3, subject: "General", icon: Clock, tip: "Maintain consistent sleep schedule for better focus.", priority: "Low" }
];

const notifications = [
  { id: 1, title: "Science Project Graded", time: "2 hours ago", type: "grade" },
  { id: 2, title: "Absent: Homeroom", time: "Yesterday, 8:15 AM", type: "attendance" },
  { id: 3, title: "Math Quiz Tomorrow", time: "Yesterday, 3:00 PM", type: "alert" },
  { id: 4, title: "Weekly Report Available", time: "2 days ago", type: "system" },
  { id: 5, title: "PTA Meeting Reminder", time: "3 days ago", type: "system" }
];

// --- HELPER COMPONENTS ---

const CircularProgress = ({ percentage }) => {
  const sqSize = 120;
  const strokeWidth = 12;
  const radius = (sqSize - strokeWidth) / 2;
  const viewBox = `0 0 ${sqSize} ${sqSize}`;
  const dashArray = radius * Math.PI * 2;
  const dashOffset = dashArray - dashArray * percentage / 100;

  let color = "text-green-500";
  if (percentage < 85 && percentage >= 70) color = "text-amber-500";
  if (percentage < 70) color = "text-red-500";

  return (
    <div className="relative flex items-center justify-center">
      <svg width={sqSize} height={sqSize} viewBox={viewBox} className="transform -rotate-90">
        <circle
          className="text-gray-200 stroke-current"
          fill="none"
          cx={sqSize / 2}
          cy={sqSize / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className={`${color} stroke-current transition-all duration-1000 ease-in-out`}
          fill="none"
          cx={sqSize / 2}
          cy={sqSize / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={dashArray}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-gray-800">{percentage}%</span>
      </div>
    </div>
  );
};

// --- MAIN DASHBOARD COMPONENT ---

const ParentDashboard = () => {
  const PASSING_MARK = 70;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-gray-900">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* 1. HEADER SECTION */}
        <header className="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row items-center md:justify-between gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative">
              <img 
                src={student.photo} 
                alt={student.name} 
                className="w-20 h-20 rounded-full object-cover border-4 border-indigo-50"
              />
              <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full border-2 border-white">
                {student.overallGrade}
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{student.name}</h1>
              <p className="text-gray-500 font-medium">{student.gradeClass}</p>
            </div>
          </div>
          <div className="w-full md:w-auto flex justify-end">
            <button className="bg-white border border-gray-200 p-2 rounded-full hover:bg-gray-50 relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: Attendance & AI Insights */}
          <div className="space-y-6 lg:col-span-1">
            
            {/* 2. ATTENDANCE CARD */}
            <section className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center">
              <h2 className="text-lg font-semibold mb-4 w-full text-left">Attendance</h2>
              <CircularProgress percentage={student.attendance} />
              <p className="mt-4 text-sm text-gray-500 text-center">
                {student.attendance >= 85 ? "Great attendance record!" : 
                 student.attendance >= 70 ? "Approaching warning limit." : 
                 "Critical attendance concern."}
              </p>
            </section>

            {/* 4. AI INSIGHTS PANEL */}
            <section className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl shadow-sm border border-indigo-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold flex items-center gap-2 text-indigo-900">
                  <Brain className="w-5 h-5 text-indigo-600" /> AI Insights
                </h2>
                <div className="bg-white px-3 py-1 rounded-full shadow-sm flex items-center gap-1 text-sm font-medium">
                  {insights.trend === "Improving" && <TrendingUp className="w-4 h-4 text-green-500" />}
                  {insights.trend === "Stable" && <Minus className="w-4 h-4 text-amber-500" />}
                  {insights.trend === "Declining" && <TrendingDown className="w-4 h-4 text-red-500" />}
                  <span className="text-gray-700">{insights.trend}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
                    <Award className="w-4 h-4 text-green-600" /> Strengths
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {insights.strengths.map((str, idx) => (
                      <span key={idx} className="bg-green-100 text-green-800 text-xs px-2.5 py-1 rounded-full font-medium border border-green-200">
                        {str}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-amber-600" /> Needs Focus
                  </h3>
                  <ul className="space-y-1">
                    {insights.weaknesses.map((weak, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                        {weak}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* MIDDLE/RIGHT COLUMN: Charts & Recommendations */}
          <div className="space-y-6 lg:col-span-2">
            
            {/* 3. SUBJECT PERFORMANCE CHART */}
            <section className="bg-white p-6 rounded-2xl shadow-sm">
              <h2 className="text-lg font-semibold mb-6">Subject Performance</h2>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjects} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#6b7280', fontSize: 12 }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#6b7280', fontSize: 12 }} 
                      domain={[0, 100]}
                    />
                    <RechartsTooltip 
                      cursor={{fill: '#f9fafb'}}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <ReferenceLine y={PASSING_MARK} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'right', value: 'Pass', fill: '#ef4444', fontSize: 12 }} />
                    <Bar dataKey="marks" radius={[4, 4, 0, 0]} maxBarSize={50}>
                      {subjects.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.marks < PASSING_MARK ? '#ef4444' : entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* 5. RECOMMENDATIONS LIST */}
            <section className="bg-white p-6 rounded-2xl shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Actionable Recommendations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendations.map((rec) => {
                  const Icon = rec.icon;
                  const priorityStyles = {
                    High: "bg-red-100 text-red-700",
                    Medium: "bg-amber-100 text-amber-700",
                    Low: "bg-blue-100 text-blue-700"
                  };

                  return (
                    <div key={rec.id} className="border border-gray-100 rounded-xl p-4 flex gap-4 hover:shadow-md transition-shadow">
                      <div className="bg-indigo-50 p-3 rounded-lg h-fit">
                        <Icon className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-semibold text-gray-900">{rec.subject}</h4>
                          <span className={`${priorityStyles[rec.priority]} text-xs font-bold px-2 py-0.5 rounded`}>
                            {rec.priority}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 leading-snug">{rec.tip}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>

        {/* 6. NOTIFICATIONS FEED */}
        <section className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Recent Updates</h2>
            <button className="text-indigo-600 text-sm font-medium hover:text-indigo-800">View All</button>
          </div>
          <div className="space-y-4">
            {notifications.map((notif, idx) => (
              <div key={notif.id} className={`flex items-start gap-4 pb-4 ${idx !== notifications.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="mt-1">
                  {notif.type === 'grade' && <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                  {notif.type === 'attendance' && <div className="w-2 h-2 rounded-full bg-red-500"></div>}
                  {notif.type === 'alert' && <div className="w-2 h-2 rounded-full bg-amber-500"></div>}
                  {notif.type === 'system' && <div className="w-2 h-2 rounded-full bg-gray-400"></div>}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{notif.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{notif.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ParentDashboard;
