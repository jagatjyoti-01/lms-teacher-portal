"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";

const materials = [
  {
    id: 1,
    title: "Physics – Laws of Motion Notes",
    department: "Engineering",
    subject: "Physics",
    type: "PDF",
  },
  {
    id: 2,
    title: "Chemistry – Organic Basics",
    department: "Engineering",
    subject: "Chemistry",
    type: "Video",
  },
];

export default function StudyMaterialPage() {
  const [data, setData] = useState(materials);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Study Material
          </h1>
          <p className="text-sm text-slate-500">
            Manage notes, videos, PDFs and resources
          </p>
        </div>

        <Link href="/material/study-material/create">
          <button className="flex items-center gap-2 px-5 py-2 bg-[#00778B] text-white rounded-lg hover:bg-[#005f6d] shadow transition">
            <Plus size={16} /> Add Material
          </button>
        </Link>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-xl shadow overflow-hidden">
        <table className="min-w-full text-sm md:text-base">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-4 py-3">Title</th>
              <th className="text-left px-4 py-3">Department</th>
              <th className="text-left px-4 py-3">Subject</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-[#e0f4f7] transition-colors">
                <td className="px-4 py-3 font-medium text-slate-800">{item.title}</td>
                <td className="px-4 py-3">{item.department}</td>
                <td className="px-4 py-3">{item.subject}</td>
                <td className="px-4 py-3">{item.type}</td>
                <td className="px-4 py-3 text-right flex justify-end gap-2">
                  <Link href={`/material/study-material/edit/${item.id}`}>
                    <button className="p-2 hover:bg-[#d6f0f4] rounded transition">
                      <Pencil size={16} className="text-[#00778B]" />
                    </button>
                  </Link>
                  <button
                    onClick={() => setDeleteId(item.id)}
                    className="p-2 hover:bg-red-100 rounded transition"
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden flex flex-col gap-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-500">{item.department} • {item.subject}</p>
                <p className="text-xs text-slate-400 mt-1">Type: {item.type}</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-3 flex-wrap">
              <Link href={`/material/study-material/edit/${item.id}`}>
                <button className="px-3 py-1.5 text-sm rounded-md bg-[#e0f4f7] text-[#00778B] hover:bg-[#c0e7ec] transition">
                  Edit
                </button>
              </Link>
              <button
                onClick={() => setDeleteId(item.id)}
                className="px-3 py-1.5 text-sm rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Modal */}
      <DeleteModal
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          setData(data.filter((d) => d.id !== deleteId));
          setDeleteId(null);
        }}
      />
    </div>
  );
}

/* ---------------- Delete Modal ---------------- */
function DeleteModal({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm space-y-4 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-900">Delete Material</h2>
        <p className="text-sm text-slate-500">
          Are you sure? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-600 rounded-lg hover:bg-slate-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
