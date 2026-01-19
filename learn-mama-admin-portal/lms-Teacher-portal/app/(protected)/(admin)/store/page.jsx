"use client";

import { useEffect, useState } from "react";
import {
  Package,
  ShoppingCart,
  IndianRupee,
  TrendingUp,
} from "lucide-react";

export default function StoreDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    revenue: 0,
  });

  useEffect(() => {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const revenue = orders.reduce(
      (sum, o) => sum + Number(o.total || 0),
      0
    );

    setStats({
      products: products.length,
      orders: orders.length,
      revenue,
    });
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">
          Store Dashboard
        </h1>
        <p className="text-sm text-slate-500">
          Overview of products, orders and revenue
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Products"
          value={stats.products}
          icon={<Package />}
          gradient="from-[#00778B] to-[#00A5A5]"
        />
        <StatCard
          title="Total Orders"
          value={stats.orders}
          icon={<ShoppingCart />}
          gradient="from-[#0F766E] to-[#14B8A6]"
        />
        <StatCard
          title="Revenue"
          value={`₹ ${stats.revenue}`}
          icon={<IndianRupee />}
          gradient="from-[#0369A1] to-[#38BDF8]"
        />
        <StatCard
          title="Growth"
          value="+12%"
          icon={<TrendingUp />}
          gradient="from-[#7C3AED] to-[#A78BFA]"
        />
      </div>

      {/* Recent Products Preview */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="font-semibold text-slate-800 mb-4">
          Recently Added Products
        </h2>

        <RecentProducts />
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function StatCard({ title, value, icon, gradient }) {
  return (
    <div
      className={`rounded-xl p-5 text-white bg-linear-to-br ${gradient} shadow-md`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90">{title}</p>
          <h2 className="text-2xl font-bold mt-1">{value}</h2>
        </div>
        <div className="bg-white/20 p-3 rounded-lg">
          {icon}
        </div>
      </div>
    </div>
  );
}

function RecentProducts() {
  const products =
    JSON.parse(localStorage.getItem("products")) || [];

  if (products.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No products added yet.
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.slice(-3).reverse().map((p) => (
        <div
          key={p.id}
          className="p-4 rounded-lg bg-slate-50 hover:shadow transition"
        >
          <img
            src={p.image}
            alt={p.name}
            className="h-32 w-full object-cover rounded-md mb-3"
          />
          <h3 className="font-medium text-slate-800">
            {p.name}
          </h3>
          <p className="text-sm text-slate-500">
            ₹{p.price} · {p.discount}% OFF
          </p>
        </div>
      ))}
    </div>
  );
}
