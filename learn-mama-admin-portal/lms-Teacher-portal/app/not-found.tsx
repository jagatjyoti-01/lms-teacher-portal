"use client";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full p-8 bg-white rounded-xl shadow">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Coming Soon</h1>
        <p className="text-slate-600 mb-6">This page is not available yet. We're working on it — check back soon!</p>
        <div className="flex gap-3">
          <a href="/" className="inline-block px-4 py-2 rounded bg-[#00778B] text-white">Go Home</a>
          <button onClick={() => router.back()} className="px-4 py-2 rounded border border-slate-200">Go Back</button>
        </div>
      </div>
    </main>
  );
}