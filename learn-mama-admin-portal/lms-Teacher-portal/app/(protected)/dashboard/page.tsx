"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

import {
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  UserCheck,
  Video,
} from "lucide-react";

/* ---------------- DATA ---------------- */

const statsData = [
  { title: "Students", value: "12,450", color: "bg-blue-600", icon: Users },
  { title: "Teachers", value: "320", color: "bg-green-600", icon: GraduationCap },
  { title: "Courses", value: "85", color: "bg-purple-600", icon: BookOpen },
  { title: "Exams", value: "42", color: "bg-orange-600", icon: ClipboardList },
  { title: "Attendance", value: "92%", color: "bg-teal-600", icon: UserCheck },
  { title: "Live", value: "18", color: "bg-indigo-600", icon: Video },
];

const lineData = [
  { month: "Jan", students: 400, teachers: 30 },
  { month: "Feb", students: 600, teachers: 32 },
  { month: "Mar", students: 500, teachers: 35 },
  { month: "Apr", students: 700, teachers: 40 },
  { month: "May", students: 800, teachers: 42 },
];

const barData = [
  { teacher: "Sharma", present: 20, absent: 2 },
  { teacher: "Gupta", present: 18, absent: 4 },
  { teacher: "Singh", present: 22, absent: 0 },
];

const pieData = [
  { name: "Completed", value: 600 },
  { name: "Ongoing", value: 400 },
  { name: "Pending", value: 200 },
];

const COLORS = ["#2563eb", "#22c55e", "#f59e0b"];

/* ---------------- PAGE ---------------- */

export default function DashboardPage() {
  return (
    <div className="space-y-6 p-3 sm:p-4 lg:p-6 bg-gray-50 min-h-screen">

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {statsData.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              className={`${s.color} relative rounded-xl p-4 text-white shadow-md`}
            >
              <div className="absolute top-3 right-3 bg-white/20 p-2 rounded-md">
                <Icon size={16} />
              </div>
              <p className="text-sm opacity-90">{s.title}</p>
              <h2 className="text-xl sm:text-2xl font-bold">{s.value}</h2>
            </div>
          );
        })}
      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Line Chart */}
        <ChartCard title="Student & Teacher Growth">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line dataKey="students" stroke="#2563eb" strokeWidth={3} />
              <Line dataKey="teachers" stroke="#22c55e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Bar Chart */}
        <ChartCard title="Teacher Attendance">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="teacher" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" fill="#22c55e" />
              <Bar dataKey="absent" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Pie Chart */}
        <ChartCard title="Course Status" full>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>

      {/* ================= TABLES ================= */}
      <TableCard title="Latest Courses">
        <table className="w-full text-xs sm:text-sm">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="py-2">Course</th>
              <th>Category</th>
              <th className="text-center">Enroll</th>
              <th className="text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="py-2">Engineering UG</td>
              <td>College</td>
              <td className="text-center">200</td>
              <td className="text-center text-green-600">Active</td>
            </tr>
            <tr className="border-t">
              <td className="py-2">JEE Foundation</td>
              <td>Entrance</td>
              <td className="text-center">150</td>
              <td className="text-center text-green-600">Active</td>
            </tr>
          </tbody>
        </table>
      </TableCard>

    </div>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

function ChartCard({ title, children, full }) {
  return (
    <div
      className={`bg-white rounded-xl shadow-md p-4 ${
        full ? "xl:col-span-2" : ""
      }`}
    >
      <h3 className="font-semibold mb-3">{title}</h3>
      {children}
    </div>
  );
}

function TableCard({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 overflow-x-auto">
      <h3 className="font-semibold mb-3">{title}</h3>
      {children}
    </div>
  );
}
