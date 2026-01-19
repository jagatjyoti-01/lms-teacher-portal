"use client";
import Header from "@/components/Header";
import Table from "@/components/Table";
import { useState } from "react";

const columns = ["ID", "Name", "Instructor", "Actions"];
const mockData = [
  { id: 1, name: "React Basics", instructor: "John Doe" },
  { id: 2, name: "Node.js API", instructor: "Jane Smith" },
];

export default function CoursesPage() {
  const [data, setData] = useState(mockData);

  return (
    <div>
      <Header title="Courses" />
      <div className="mb-4 flex justify-end">
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Add Course</button>
      </div>
      <Table columns={columns} data={data} />
    </div>
  );
}
