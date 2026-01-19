"use client";

import { useState } from "react";

export default function TeachersPage() {
  const [search, setSearch] = useState("");

  const teachers = [
    {
      id: 1,
      name: "Dr. Amit Sharma",
      email: "amit@lms.com",
      subject: "Engineering Mathematics",
      courses: 3,
      attendance: "95%",
      classesToday: 2,
      status: "Active",
    },
    {
      id: 2,
      name: "Ms. Neha Gupta",
      email: "neha@lms.com",
      subject: "Physics (JEE)",
      courses: 2,
      attendance: "88%",
      classesToday: 1,
      status: "Active",
    },
    {
      id: 3,
      name: "Mr. Rakesh Singh",
      email: "rakesh@lms.com",
      subject: "MBA – Business Studies",
      courses: 1,
      attendance: "70%",
      classesToday: 0,
      status: "On Leave",
    },
    {
      id: 4,
      name: "Dr. Priya Rao",
      email: "priya@lms.com",
      subject: "Computer Science",
      courses: 4,
      attendance: "98%",
      classesToday: 3,
      status: "Blocked",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Teacher Management
        </h1>
        <p className="text-sm text-gray-500">
          Monitor teachers, workload, attendance & performance
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        <Kpi title="Total Teachers" value="45" color="bg-blue-600" />
        <Kpi title="Active Today" value="32" color="bg-green-600" />
        <Kpi title="On Leave" value="6" color="bg-yellow-500" />
        <Kpi title="Classes Today" value="18" color="bg-purple-600" />
        <Kpi title="Blocked" value="2" color="bg-red-600" />
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <input
          type="text"
          placeholder="Search teacher..."
          className="border rounded px-3 py-2 w-full md:w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-3 flex-wrap">
          <select className="border rounded px-3 py-2">
            <option>All Subjects</option>
            <option>Engineering</option>
            <option>JEE</option>
            <option>MBA</option>
            <option>MCA</option>
          </select>

          <select className="border rounded px-3 py-2">
            <option>All Status</option>
            <option>Active</option>
            <option>On Leave</option>
            <option>Blocked</option>
          </select>

          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            + Add Teacher
          </button>
        </div>
      </div>

      {/* INTERACTIVE TEACHER CARDS */}
      <div className="space-y-4">
        {teachers
          .filter((t) =>
            t.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-xl border shadow-sm hover:shadow-md transition p-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                
                {/* Profile */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-orange-600 to-brown-700 text-white flex items-center justify-center font-bold text-lg">
                    {teacher.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {teacher.name}
                    </h3>
                    <p className="text-sm text-gray-500">{teacher.email}</p>
                    <span className="inline-block mt-1 px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">
                      {teacher.subject}
                    </span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <Metric label="Courses" value={teacher.courses} />
                  <Metric label="Classes Today" value={teacher.classesToday} />

                  <div>
                    <p className="text-gray-500">Attendance</p>
                    <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className={`h-2 rounded-full ${
                          parseInt(teacher.attendance) >= 90
                            ? "bg-green-500"
                            : parseInt(teacher.attendance) >= 75
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{ width: teacher.attendance }}
                      />
                    </div>
                    <p className="text-xs mt-1">{teacher.attendance}</p>
                  </div>

                  <div>
                    <p className="text-gray-500">Status</p>
                    <StatusBadge status={teacher.status} />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Action text="View" color="blue" />
                  <Action text="Assign" color="green" />
                  <Action text="Block" color="red" />
                </div>
              </div>

              {/* Expanded Info */}
              <div className="mt-4 pt-4 border-t grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Last Login:</span> Today 09:30 AM
                </div>
                <div>
                  <span className="font-medium">Teaching Mode:</span> Online + Offline
                </div>
                <div>
                  <span className="font-medium">Performance:</span>{" "}
                  <span className="text-green-600 font-semibold">
                    Excellent
                  </span>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function Kpi({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div className={`${color} text-white p-4 rounded-xl shadow`}>
      <p className="text-sm opacity-90">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      <p className="font-semibold text-gray-800">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Active")
    return (
      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
        Active
      </span>
    );

  if (status === "On Leave")
    return (
      <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm">
        On Leave
      </span>
    );

  return (
    <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm">
      Blocked
    </span>
  );
}

function Action({
  text,
  color,
}: {
  text: string;
  color: "blue" | "green" | "red";
}) {
  const styles = {
    blue: "bg-blue-100 text-blue-700 hover:bg-blue-200",
    green: "bg-green-100 text-green-700 hover:bg-green-200",
    red: "bg-red-100 text-red-700 hover:bg-red-200",
  };

  return (
    <button
      className={`px-3 py-1 rounded text-sm font-medium transition ${styles[color]}`}
    >
      {text}
    </button>
  );
}
