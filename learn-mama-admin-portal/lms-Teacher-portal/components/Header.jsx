"use client";

export default function Header() {
  return (
    <div className="h-16 bg-white border-b px-6 flex items-center justify-between">
      
      {/* Left */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          Teacher Dashboard
        </h2>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative">
          🔔
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
            3
          </span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            A
          </div>
          <span className="text-sm font-medium text-gray-700">
            Teacher
          </span>
        </div>
      </div>
    </div>
  );
}
