"use client";

import { useEffect, useState } from "react";
import { Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

const PRIMARY = "#00778B";

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Load demo products or from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products")) || [
      {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2999,
        discount: 10,
        image: "",
      },
      {
        id: 2,
        name: "JEE Advanced Full Course",
        category: "Online Course",
        price: 4999,
        discount: 15,
        image: "",
      },
    ];
    setProducts(stored);
  }, []);

  const handleDelete = (id) => {
    if (confirm("Are you sure to delete this product?")) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      localStorage.setItem("products", JSON.stringify(updated));
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-800">Products</h1>
        <button
          onClick={() => router.push("/store/products/create")}
          className="px-6 py-2.5 rounded-xl text-white font-medium"
          style={{ backgroundColor: PRIMARY }}
        >
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="w-full max-w-sm">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-[#F9FBFB] focus:outline-none"
          style={{ border: "1px solid #00778B33" }}
        />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* Product Image */}
            <div
              className="h-40 bg-[#F9FBFB] flex items-center justify-center"
              style={{
                borderBottom: `1px solid ${PRIMARY}33`,
              }}
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full object-contain"
                />
              ) : (
                <span className="text-[#00778B80] text-lg">No Image</span>
              )}
            </div>

            {/* Product Info */}
            <div className="p-4 space-y-2">
              <h2 className="text-lg font-semibold text-slate-800">
                {p.name}
              </h2>
              <p className="text-sm text-slate-500">{p.category}</p>
              <div className="flex justify-between items-center mt-2">
                <p className="text-slate-800 font-medium">
                  ₹{p.price}{" "}
                  {p.discount > 0 && (
                    <span className="text-sm text-green-600">
                      ({p.discount}% off)
                    </span>
                  )}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      router.push(`/store/products/edit/${p.id}`)
                    }
                    className="p-2 rounded-xl bg-[#00778B10] text-[#00778B] hover:bg-[#00778B20]"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="p-2 rounded-xl bg-red-100 text-red-600 hover:bg-red-200"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="text-center col-span-full text-slate-500 mt-4">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}
