import React from "react";
import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";

export default function Customers() {
  const customers = [
    { id: 1, name: "Ahmed Ali", phone: "0501234567" },
    { id: 2, name: "Sara Hassan", phone: "0507654321" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Customers</h1>
        <table className="min-w-full bg-white shadow rounded">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Name</th>
              <th className="py-2 px-4 border-b">Phone</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="py-2 px-4 border-b">{c.name}</td>
                <td className="py-2 px-4 border-b">{c.phone}</td>
                <td className="py-2 px-4 border-b">
                  <Link
                    to={`/customers/${c.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
