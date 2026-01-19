"use client";

import { useState } from "react";

/* -------------------- Dummy Data -------------------- */

const students = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    course: "Engineering UG",
    status: "Active",
    progress: "75%",
  },
  {
    id: 2,
    name: "Ananya Gupta",
    email: "ananya@gmail.com",
    course: "JEE Foundation",
    status: "Active",
    progress: "60%",
  },
  {
    id: 3,
    name: "Suresh Kumar",
    email: "suresh@gmail.com",
    course: "MBA",
    status: "Blocked",
    progress: "20%",
  },
  {
    id: 4,
    name: "Priya Singh",
    email: "priya@gmail.com",
    course: "MCA",
    status: "Completed",
    progress: "100%",
  },
];

/* -------------------- Page -------------------- */

export default function StudentsPage() {
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Student Management
        </h1>
        <p className="text-sm text-gray-500">
          Manage all students, enrollments, progress, and status
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard title="Total Students" value="1200" color="bg-blue-500" />
        <StatCard title="Active Students" value="980" color="bg-green-500" />
        <StatCard title="Completed" value="150" color="bg-purple-500" />
        <StatCard title="Blocked" value="70" color="bg-red-500" />
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm shadow-blue-100 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <input
          type="text"
          placeholder="Search student..."
          className="w-full md:w-64 px-3 py-2 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex flex-wrap gap-3">
          <select className="px-3 py-2 rounded-md bg-gray-50">
            <option>All Courses</option>
            <option>Engineering UG</option>
            <option>JEE</option>
            <option>MBA</option>
            <option>MCA</option>
          </select>

          <select className="px-3 py-2 rounded-md bg-gray-50">
            <option>All Status</option>
            <option>Active</option>
            <option>Completed</option>
            <option>Blocked</option>
          </select>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            + Add Student
          </button>
        </div>
      </div>

      {/* ---------------- DESKTOP TABLE ---------------- */}
      <div className="hidden md:block bg-white rounded-lg shadow-sm shadow-blue-100">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Course</th>
              <th className="px-6 py-3 text-center">Progress</th>
              <th className="px-6 py-3 text-center">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{student.name}</td>
                <td className="px-6 py-4 text-gray-600">{student.email}</td>
                <td className="px-6 py-4">{student.course}</td>
                <td className="px-6 py-4 text-center">{student.progress}</td>
                <td className="px-6 py-4 text-center">
                  <StatusBadge status={student.status} />
                </td>
                <td className="px-6 py-4">
                  <ActionButtons />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---------------- MOBILE CARDS ---------------- */}
      <div className="md:hidden space-y-4">
        {filteredStudents.map((student) => (
          <div
            key={student.id}
            className="bg-white rounded-lg shadow-sm shadow-blue-100 p-4 space-y-3"
          >
            <div>
              <h3 className="font-semibold text-gray-800">
                {student.name}
              </h3>
              <p className="text-sm text-gray-500">{student.email}</p>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Course</span>
              <span className="font-medium">{student.course}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Progress</span>
              <span className="font-medium">{student.progress}</span>
            </div>

            <div className="flex justify-between items-center">
              <StatusBadge status={student.status} />
              <ActionButtons />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function StatCard({ title, value, color }) {
  return (
    <div className={`${color} text-white p-4 rounded-lg shadow`}>
      <p className="text-sm opacity-90">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}

function StatusBadge({ status }) {
  const base = "px-3 py-1 rounded-full text-xs font-medium";

  if (status === "Active")
    return <span className={`${base} bg-green-100 text-green-700`}>Active</span>;

  if (status === "Completed")
    return (
      <span className={`${base} bg-purple-100 text-purple-700`}>
        Completed
      </span>
    );

  return <span className={`${base} bg-red-100 text-red-700`}>Blocked</span>;
}

function ActionButtons() {
  return (
    <div className="flex gap-2">
      <button className="px-3 py-1.5 text-xs rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100">
        View
      </button>
      <button className="px-3 py-1.5 text-xs rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100">
        Edit
      </button>
      <button className="px-3 py-1.5 text-xs rounded-md bg-red-50 text-red-600 hover:bg-red-100">
        Block
      </button>
    </div>
  );
}
