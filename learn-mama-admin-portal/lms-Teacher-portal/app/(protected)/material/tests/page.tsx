"use client";

import { FileText, Clock, BookOpen } from "lucide-react";

const tests = [
  {
    id: 1,
    title: "JEE Main Full Test – 1",
    department: "Engineering",
    subject: "Physics",
    questions: 90,
    duration: "180 mins",
    status: "Published",
  },
  {
    id: 2,
    title: "MBA Entrance Mock – Quant",
    department: "MBA",
    subject: "Quantitative Aptitude",
    questions: 50,
    duration: "60 mins",
    status: "Draft",
  },
];

export default function TestSeriesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Test Series / Test Modules
          </h1>
          <p className="text-sm text-gray-500">
            Create and manage online test modules
          </p>
        </div>

        <a href="/material/tests/create" className="w-full md:w-auto">
          <button className="w-full md:w-auto bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition">
            + Create Test
          </button>
        </a>
      </div>

      {/* Test Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tests.map((test) => (
          <div
            key={test.id}
            className="bg-white p-5 rounded-xl shadow-sm shadow-blue-100 hover:shadow-md transition"
          >
            {/* Title + Status */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {test.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {test.department} • {test.subject}
                </p>
              </div>

              <span
                className={`self-start px-3 py-1 text-xs rounded-full font-medium ${
                  test.status === "Published"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {test.status}
              </span>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <FileText size={16} />
                {test.questions} Questions
              </div>
              <div className="flex items-center gap-1">
                <Clock size={16} />
                {test.duration}
              </div>
              <div className="flex items-center gap-1">
                <BookOpen size={16} />
                Online Test
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-col sm:flex-row sm:justify-end gap-2">
              <button className="w-full sm:w-auto px-3 py-1.5 text-sm rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
                View
              </button>

              <button className="w-full sm:w-auto px-3 py-1.5 text-sm rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition">
                Edit
              </button>

              <button className="w-full sm:w-auto px-3 py-1.5 text-sm rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
