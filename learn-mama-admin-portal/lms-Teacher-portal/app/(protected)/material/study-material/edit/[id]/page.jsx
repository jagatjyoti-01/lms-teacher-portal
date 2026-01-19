"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

const departments = {
  Engineering: ["Physics", "Chemistry", "Mathematics"],
  MBA: ["Quant", "Verbal", "LR"],
};

// Dummy fetch (later API)
const dummyMaterial = {
  title: "Physics – Laws of Motion",
  department: "Engineering",
  subject: "Physics",
  type: "PDF",
};

export default function EditStudyMaterial() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState(dummyMaterial);

  useEffect(() => {
    // later: fetch by id
  }, [id]);

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Edit Study Material
        </h1>
        <p className="text-sm text-slate-500">
          Material ID: {id}
        </p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-6">
        <Field label="Department">
          <select
            className="soft-input"
            value={form.department}
            onChange={(e) =>
              setForm({ ...form, department: e.target.value, subject: "" })
            }
          >
            {Object.keys(departments).map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </Field>

        <Field label="Subject">
          <select
            className="soft-input"
            value={form.subject}
            onChange={(e) =>
              setForm({ ...form, subject: e.target.value })
            }
          >
            {departments[form.department].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>

        <Field label="Title">
          <input
            className="soft-input"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />
        </Field>

        <Field label="Material Type">
          <select
            className="soft-input"
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option>PDF</option>
            <option>Video</option>
            <option>Document</option>
            <option>Link</option>
          </select>
        </Field>

        <div className="flex justify-end gap-4">
          <button
            onClick={() => router.back()}
            className="text-slate-600"
          >
            Cancel
          </button>

          <button
            onClick={() => alert("Updated successfully (dummy)")}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg"
          >
            Update Material
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-600">
        {label}
      </label>
      {children}
    </div>
  );
}
