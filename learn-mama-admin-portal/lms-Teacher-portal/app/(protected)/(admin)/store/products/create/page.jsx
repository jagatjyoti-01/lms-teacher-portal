"use client";

import { useState } from "react";
import { Plus, Upload } from "lucide-react";
import { useRouter } from "next/navigation";

const PRIMARY = "#00778B";

export default function CreateProductPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    price: "",
    discount: "",
    category: "",
    description: "",
    image: null, // file object
    imagePreview: "", // preview url
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({
        ...form,
        image: file,
        imagePreview: URL.createObjectURL(file),
      });
    }
  };

  const handleSubmit = () => {
    if (!form.name || !form.price) {
      alert("Please fill at least Name and Price");
      return;
    }

    const products = JSON.parse(localStorage.getItem("products")) || [];

    // Convert image to base64 for demo storage
    const reader = new FileReader();
    reader.onload = () => {
      const newProduct = {
        ...form,
        id: Date.now(),
        image: reader.result, // base64 string
      };

      products.push(newProduct);
      localStorage.setItem("products", JSON.stringify(products));

      alert("Product created successfully!");
      router.push("/store/products"); // redirect
    };

    if (form.image) {
      reader.readAsDataURL(form.image);
    } else {
      // No image uploaded
      const newProduct = { ...form, id: Date.now(), image: "" };
      products.push(newProduct);
      localStorage.setItem("products", JSON.stringify(products));

      alert("Product created successfully!");
      router.push("/store/products");
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Add New Product
        </h1>
        <p className="text-slate-500 mt-1">
          Create and manage products for your store
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">

        {/* Image Upload */}
        <div>
          <label className="text-sm font-medium text-slate-600">
            Product Image
          </label>

          <div
            className="mt-2 h-36 rounded-2xl flex flex-col items-center justify-center cursor-pointer bg-[#F9FBFB] relative"
            style={{ border: "1px dashed #00778B55" }}
            onClick={() => document.getElementById("productImage").click()}
          >
            {form.imagePreview ? (
              <img
                src={form.imagePreview}
                alt="preview"
                className="h-full object-contain rounded-2xl"
              />
            ) : (
              <>
                <Upload size={36} className="text-[#00778B]" />
                <p className="mt-2 text-sm text-slate-500">
                  Click to upload or drag & drop
                </p>
                <p className="text-xs text-slate-400">
                  PNG, JPG (max 2MB)
                </p>
              </>
            )}
            <input
              type="file"
              id="productImage"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Product Name"
            placeholder="e.g. Wireless Headphones"
            value={form.name}
            onChange={(v) => handleChange("name", v)}
          />

          <Select
            label="Category"
            value={form.category}
            onChange={(v) => handleChange("category", v)}
            options={["Electronics", "Books", "Fashion", "Accessories", "Courses"]}
          />

          <Input
            label="Price (₹)"
            type="number"
            placeholder="e.g. 2999"
            value={form.price}
            onChange={(v) => handleChange("price", v)}
          />

          <Input
            label="Discount (%)"
            type="number"
            placeholder="e.g. 10"
            value={form.discount}
            onChange={(v) => handleChange("discount", v)}
          />
        </div>

        {/* Description */}
        <Textarea
          label="Product Description"
          placeholder="Write product details here..."
          value={form.description}
          onChange={(v) => handleChange("description", v)}
        />

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-6">
          <button
            className="px-6 py-2 rounded-xl text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-7 py-2.5 rounded-xl text-white font-medium flex items-center gap-2 transition hover:opacity-90"
            style={{ backgroundColor: PRIMARY }}
          >
            <Plus size={18} />
            Create Product
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- REUSABLE COMPONENTS ---------------- */

function Input({ label, type = "text", value, onChange, placeholder }) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-600">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-4 py-2.5 rounded-xl bg-[#F9FBFB] focus:outline-none transition"
        style={{ border: "1px solid #00778B33" }}
        onFocus={(e) => (e.target.style.borderColor = "#00778B66")}
        onBlur={(e) => (e.target.style.borderColor = "#00778B33")}
      />
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-600">{label}</label>
      <textarea
        rows={4}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-4 py-2.5 rounded-xl bg-[#F9FBFB] focus:outline-none transition"
        style={{ border: "1px solid #00778B33" }}
        onFocus={(e) => (e.target.style.borderColor = "#00778B66")}
        onBlur={(e) => (e.target.style.borderColor = "#00778B33")}
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-600">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-4 py-2.5 rounded-xl bg-[#F9FBFB] focus:outline-none transition"
        style={{ border: "1px solid #00778B33" }}
        onFocus={(e) => (e.target.style.borderColor = "#00778B66")}
        onBlur={(e) => (e.target.style.borderColor = "#00778B33")}
      >
        <option value="">Select category</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
