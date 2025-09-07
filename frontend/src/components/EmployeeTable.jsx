import React, { useState } from "react";
import { Pencil, Trash2, Eye } from "lucide-react";

const employeesData = [
  {
    id: 101,
    name: "Rohit Sharma",
    email: "rohits12@gmail.com",
    business: "OM Sai Mobile Shop",
    location: "Pune",
    date: "2023-04-25, 03:42PM",
    status: "Active",
    color: "bg-green-100 text-green-600",
  },
  {
    id: 102,
    name: "Sakshi Arora",
    email: "sakshi12@gmail.com",
    business: "OM Sai Mobile Shop",
    location: "Mumbai",
    date: "2023-05-20, 12:23PM",
    status: "Inactive",
    color: "bg-red-100 text-red-600",
  },
  {
    id: 103,
    name: "Amit Yadav",
    email: "amitt34@gmail.com",
    business: "OM Sai Mobile Shop",
    location: "Nashik",
    date: "2023-01-02, 10:36AM",
    status: "Active",
    color: "bg-green-100 text-green-600",
  },
  {
    id: 104,
    name: "Neha Chaudhari",
    email: "nehachaudhari56@gmail.com",
    business: "OM Sai Mobile Shop",
    location: "Delhi",
    date: "2023-04-25, 04:22PM",
    status: "Draft",
    color: "bg-gray-100 text-gray-600",
  },
  {
    id: 105,
    name: "Karan Roy",
    email: "karanroy78@gmail.com",
    business: "OM Sai Mobile Shop",
    location: "Nagpur",
    date: "2023-02-15, 05:23PM",
    status: "Active",
    color: "bg-green-100 text-green-600",
  },
];

export default function EmployeeTable() {
  const [search, setSearch] = useState("");

  const filteredEmployees = employeesData.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Employee</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
          + Add Employee
        </button>
      </div>

      <div className="bg-white shadow rounded-xl p-4">
        {/* Search + Show Entries */}
        <div className="flex justify-between items-center mb-4">
          <div>
            Show{" "}
            <select className="border rounded px-2 py-1">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>{" "}
            entries
          </div>
          <div>
            <input
              type="text"
              placeholder="Search..."
              className="border rounded px-3 py-1"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-sm">
              <th className="p-2">ID</th>
              <th className="p-2">Employee Name</th>
              <th className="p-2">Empr Business Name</th>
              <th className="p-2">Location</th>
              <th className="p-2">Date</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id} className="border-t text-sm hover:bg-gray-50">
                <td className="p-2">{emp.id}</td>
                <td className="p-2 flex items-center gap-2">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 font-bold text-gray-700">
                    {emp.name[0]}
                  </div>
                  <div>
                    <p className="font-medium">{emp.name}</p>
                    <p className="text-gray-500 text-xs">{emp.email}</p>
                  </div>
                </td>
                <td className="p-2">{emp.business}</td>
                <td className="p-2 text-blue-600 font-medium">
                  {emp.location}
                </td>
                <td className="p-2">{emp.date}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${emp.color}`}
                  >
                    {emp.status}
                  </span>
                </td>
                <td className="p-2 flex gap-2">
                  <button className="p-1 rounded hover:bg-gray-100">
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-100">
                    <Pencil className="w-4 h-4 text-blue-600" />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-100">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer Pagination */}
        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
          <p>
            Showing 1 to {filteredEmployees.length} of {employeesData.length}{" "}
            entries
          </p>
          <div className="flex gap-2">
            <button className="px-2 py-1 border rounded">Previous</button>
            <button className="px-2 py-1 border rounded bg-blue-600 text-white">
              1
            </button>
            <button className="px-2 py-1 border rounded">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
