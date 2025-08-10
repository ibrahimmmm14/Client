import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-blue-800 text-white p-4">
      <h2 className="text-2xl font-bold mb-6">Hearing Center</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/dashboard" className="hover:bg-blue-600 p-2 rounded">
          Dashboard
        </Link>
        <Link to="/customers" className="hover:bg-blue-600 p-2 rounded">
          Customers
        </Link>
      </nav>
    </div>
  );
}
