import React from "react";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white shadow rounded p-4">
            <h2 className="text-xl font-bold">Customers</h2>
            <p className="text-2xl">125</p>
          </div>
          <div className="bg-white shadow rounded p-4">
            <h2 className="text-xl font-bold">Appointments</h2>
            <p className="text-2xl">42</p>
          </div>
          <div className="bg-white shadow rounded p-4">
            <h2 className="text-xl font-bold">Pending Orders</h2>
            <p className="text-2xl">8</p>
          </div>
        </div>
      </div>
    </div>
  );
}
