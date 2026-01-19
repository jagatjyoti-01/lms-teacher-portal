"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const PRIMARY = "#00778B";

/* -------- DUMMY ORDER DATA -------- */
const orders = [
  {
    id: 1001,
    customer: {
      name: "Rahul Sharma",
      age: 24,
      email: "rahul@gmail.com",
      phone: "+91 9876543210",
    },
    address: {
      line1: "Flat 302, Green Residency",
      city: "Bhubaneswar",
      state: "Odisha",
      pincode: "751024",
    },
    payment: {
      method: "UPI",
      status: "Paid",
      transactionId: "TXN90876",
    },
    items: [
      { name: "JEE Crash Course", qty: 1, price: 1999 },
      { name: "Physics Notes PDF", qty: 2, price: 499 },
    ],
    status: "Pending",
    date: "2026-01-09",
  },
];

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const order = orders.find((o) => o.id == id);
  if (!order) return <p>Order not found</p>;

  const total = order.items.reduce(
    (sum, i) => sum + i.qty * i.price,
    0
  );

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800"
      >
        <ArrowLeft size={16} /> Back to Orders
      </button>

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Order #{order.id}
          </h1>
          <p className="text-sm text-slate-500">
            Order placed on {order.date}
          </p>
        </div>

        <span
          className="px-4 py-1 rounded-full text-sm font-medium"
          style={{
            backgroundColor:
              order.status === "Completed"
                ? "#DCFCE7"
                : "#FEF3C7",
            color:
              order.status === "Completed"
                ? "#166534"
                : "#92400E",
          }}
        >
          {order.status}
        </span>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Customer */}
        <Card title="Customer Details">
          <Info label="Name" value={order.customer.name} />
          <Info label="Age" value={order.customer.age} />
          <Info label="Email" value={order.customer.email} />
          <Info label="Phone" value={order.customer.phone} />
        </Card>

        {/* Address */}
        <Card title="Delivery Address">
          <p className="text-sm text-slate-600">
            {order.address.line1}
            <br />
            {order.address.city}, {order.address.state}
            <br />
            PIN: {order.address.pincode}
          </p>
        </Card>

        {/* Payment */}
        <Card title="Payment Info">
          <Info label="Method" value={order.payment.method} />
          <Info label="Status" value={order.payment.status} />
          <Info label="Txn ID" value={order.payment.transactionId} />
        </Card>
      </div>

      {/* Items */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-semibold text-slate-800 mb-4">
          Order Items
        </h2>

        <table className="w-full text-sm">
          <thead style={{ backgroundColor: `${PRIMARY}0F` }}>
            <tr>
              <th className="p-3 text-left">Item</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Price</th>
              <th className="p-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((i, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                <td className="p-3">{i.name}</td>
                <td className="p-3 text-center">{i.qty}</td>
                <td className="p-3 text-center">₹ {i.price}</td>
                <td className="p-3 text-center font-medium">
                  ₹ {i.qty * i.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end mt-4">
          <div className="text-right">
            <p className="text-sm text-slate-500">Grand Total</p>
            <p
              className="text-xl font-semibold"
              style={{ color: PRIMARY }}
            >
              ₹ {total}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------- COMPONENTS -------- */

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-2">
      <h3 className="text-sm font-semibold text-slate-700">
        {title}
      </h3>
      {children}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <p className="text-sm">
      <span className="text-slate-500">{label}:</span>{" "}
      <span className="font-medium">{value}</span>
    </p>
  );
}
