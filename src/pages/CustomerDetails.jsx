import React from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function CustomerDetails() {
  const { id } = useParams();

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Customer Details #{id}</h1>
        <div className="bg-white shadow rounded p-4">
          <p>
            <strong>Name:</strong> Ahmed Ali
          </p>
          <p>
            <strong>Phone:</strong> 0501234567
          </p>
          <p>
            <strong>Device:</strong> Hearing Aid Model X
          </p>
        </div>
        <div className="mt-6">
          <button className="bg-green-600 text-white py-2 px-4 rounded mr-4 hover:bg-green-700">
            Add Visit
          </button>
          <button className="bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700">
            Order Mold
          </button>
        </div>
      </div>
    </div>
  );
}
