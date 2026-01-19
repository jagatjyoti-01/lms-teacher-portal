"use client";

import { useEffect, useState } from "react";
import { Search, Eye, CheckCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

const PRIMARY = "#00778B";

const dummyOrders = [
  { id: 1001, customer: "Rahul Sharma", total: 1999, status: "Pending", date: "2026-01-08" },
  { id: 1002, customer: "Anjali Verma", total: 3499, status: "Completed", date: "2026-01-07" },
  { id: 1003, customer: "Amit Das", total: 1499, status: "Pending", date: "2026-01-09" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const router = useRouter();

  useEffect(() => {
    setOrders(dummyOrders);
  }, []);

  const filteredOrders = orders.filter((o) => {
    const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toString().includes(search);
    const matchStatus = filter === "All" ? true : o.status === filter;
    return matchSearch && matchStatus;
  });

  const updateStatus = (id) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: "Completed" } : o)));
  };

  const deleteOrder = (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const completedCount = orders.filter((o) => o.status === "Completed").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Orders Management</h1>
        <p className="text-sm text-slate-500">Manage, track and review customer orders</p>
      </div>

      {/* Top Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-3 text-slate-400" size={16} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or customer"
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 focus:outline-none focus:ring-2"
            style={{ "--tw-ring-color": PRIMARY }}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 rounded-xl bg-slate-50 focus:outline-none w-full md:w-auto"
        >
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-3">
        <StatusTab label="Pending Orders" count={pendingCount} active={filter === "Pending"} onClick={() => setFilter("Pending")} />
        <StatusTab label="Completed Orders" count={completedCount} active={filter === "Completed"} onClick={() => setFilter("Completed")} />
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead style={{ backgroundColor: `${PRIMARY}0F` }}>
            <tr>
              <th className="p-4 text-left">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Date</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50 transition cursor-pointer">
                <td className="p-4 font-medium">#{o.id}</td>
                <td className="p-4">{o.customer}</td>
                <td className="p-4 text-slate-500">{o.date}</td>
                <td className="p-4 font-semibold">₹ {o.total}</td>
                <td className="p-4">
                  <StatusBadge status={o.status} />
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button onClick={() => router.push(`/store/orders/${o.id}`)} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200">
                    <Eye size={16} />
                  </button>

                  {o.status === "Pending" && (
                    <button onClick={() => updateStatus(o.id)} className="p-2 rounded-xl bg-green-50 text-green-600 hover:bg-green-100">
                      <CheckCircle size={16} />
                    </button>
                  )}

                  <button onClick={() => deleteOrder(o.id)} className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-400">
                  No matching orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden flex flex-col gap-4">
        {filteredOrders.map((o) => (
          <div key={o.id} className="bg-white p-4 rounded-2xl shadow hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500">Order #{o.id}</p>
                <h2 className="text-lg font-semibold text-slate-800">{o.customer}</h2>
                <p className="text-sm text-slate-500">{o.date}</p>
                <p className="text-sm font-medium mt-1">Amount: ₹ {o.total}</p>
                <div className="mt-2">
                  <StatusBadge status={o.status} />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2 mt-3">
              <button onClick={() => router.push(`/store/orders/${o.id}`)} className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 transition flex items-center gap-1">
                <Eye size={16} /> View
              </button>

              {o.status === "Pending" && (
                <button onClick={() => updateStatus(o.id)} className="px-3 py-1.5 rounded-md bg-green-50 text-green-600 hover:bg-green-100 transition flex items-center gap-1">
                  <CheckCircle size={16} /> Complete
                </button>
              )}

              <button onClick={() => deleteOrder(o.id)} className="px-3 py-1.5 rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition flex items-center gap-1">
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="p-6 text-center text-slate-400 bg-white rounded-2xl shadow">
            No matching orders found
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */
function StatusBadge({ status }) {
  const map = { Pending: "bg-yellow-50 text-yellow-700", Completed: "bg-green-50 text-green-700" };
  return <span className={`px-3 py-1 rounded-full text-xs font-medium ${map[status]}`}>{status}</span>;
}

function StatusTab({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
        active ? "text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
      }`}
      style={active ? { backgroundColor: PRIMARY } : {}}
    >
      {label} ({count})
    </button>
  );
}
