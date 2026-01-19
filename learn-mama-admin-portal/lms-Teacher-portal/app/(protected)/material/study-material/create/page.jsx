"use client";

import { useState } from "react";

const departments = {
  Engineering: ["Physics", "Chemistry", "Mathematics"],
  MBA: ["Quant", "Verbal", "LR"],
};

export default function CreateStudyMaterial() {
  const [department, setDepartment] = useState("");
  const [subject, setSubject] = useState("");

  return (
    <div className=" space-y-8">
      <h1 className="text-2xl font-semibold text-slate-900">
        Create Study Material
      </h1>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-6">
        <Field label="Department">
          <select
            className="soft-input"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setSubject("");
            }}
          >
            <option value="">Select Department</option>
            {Object.keys(departments).map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </Field>

        <Field label="Subject">
          <select
            className="soft-input"
            disabled={!department}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option value="">Select Subject</option>
            {department &&
              departments[department].map((s) => (
                <option key={s}>{s}</option>
              ))}
          </select>
        </Field>

        <Field label="Material Title">
          <input
            className="soft-input"
            placeholder="e.g. Laws of Motion Notes"
          />
        </Field>

        <Field label="Material Type">
          <select className="soft-input">
            <option>PDF</option>
            <option>Video</option>
            <option>Document</option>
            <option>Link</option>
          </select>
        </Field>

        <Field label="Upload File / URL">
          <input type="file" className="soft-input" />
        </Field>

        <div className="flex justify-end gap-4">
          <button className="text-slate-600">Cancel</button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg">
            Save Material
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
