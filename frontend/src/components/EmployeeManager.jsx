
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Eye, Pencil, Trash2 } from "lucide-react";

export default function EmployeeManager({ token }) {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    location: "",
    date: "",
    status: "Active",
  });
  const [editId, setEditId] = useState(null);

  // Fetch employees
  useEffect(() => {
    if (!token) return;
    axios
      .get("http://localhost:4000/api/employees", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setEmployees(res.data));
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.business || !formData.location || !formData.date) {
      alert("Please fill all fields");
      return;
    }
    if (editId) {
      // Update
      const res = await axios.put(
        `http://localhost:4000/api/employees/${editId}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEmployees(employees.map((emp) => (emp._id === editId ? res.data : emp)));
      setEditId(null);
    } else {
      // Create
      const res = await axios.post("http://localhost:4000/api/employees", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees([...employees, res.data]);
    }
    setFormData({ name: "", email: "", business: "", location: "", date: "", status: "Active" });
    setShowForm(false);
  };

  const handleEdit = (emp) => {
    setFormData(emp);
    setEditId(emp._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:4000/api/employees/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEmployees(employees.filter((emp) => emp._id !== id));
  };

  // Search & Pagination
  const filtered = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.location.toLowerCase().includes(search.toLowerCase())
  );
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to right, #0f68a9, #1aa573)' }}>
      <div className="employee-card" style={{ background: 'rgba(255,255,255,0.95)', borderRadius: '1.5rem', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)', padding: '2.5rem 2rem 1.5rem 2rem', maxWidth: 1100, width: '100%', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#222' }}>Employee Management</h2>
          <button
            onClick={() => {
              setShowForm(true);
              setEditId(null);
              setFormData({ name: "", email: "", business: "", location: "", date: "", status: "Active" });
            }}
            style={{ padding: '0.7rem 1.5rem', background: '#0f68a9', color: '#fff', borderRadius: '0.7rem', fontWeight: 600, fontSize: '1rem', border: 'none', boxShadow: '0 2px 8px rgba(31,38,135,0.08)', cursor: 'pointer', transition: 'background 0.2s' }}
          >
            + Add Employee
          </button>
        </div>

        <div style={{ background: '#f3f4f6', borderRadius: '1rem', padding: '1.2rem', boxShadow: '0 2px 8px rgba(31,38,135,0.04)' }}>
          {/* Search & Show Entries */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontSize: '1rem' }}>
            <div>
              Show <select style={{ border: '1px solid #d1d5db', borderRadius: '0.5rem', padding: '0.3rem 0.7rem' }}><option>10</option></select> entries
            </div>
            <input
              type="text"
              placeholder="Search..."
              style={{ border: '1px solid #d1d5db', borderRadius: '0.5rem', padding: '0.5rem 1rem', fontSize: '1rem' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '1rem', overflow: 'hidden' }}>
              <thead>
                <tr style={{ background: '#e0e7ef', color: '#222', fontSize: '1rem', textAlign: 'left' }}>
                  <th style={{ padding: '0.8rem' }}>ID</th>
                  <th style={{ padding: '0.8rem' }}>Employee Name</th>
                  <th style={{ padding: '0.8rem' }}>Business Name</th>
                  <th style={{ padding: '0.8rem' }}>Location</th>
                  <th style={{ padding: '0.8rem' }}>Date</th>
                  <th style={{ padding: '0.8rem' }}>Status</th>
                  <th style={{ padding: '0.8rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((emp, idx) => (
                  <tr key={emp._id} style={{ borderTop: '1px solid #e5e7eb', fontSize: '1rem', background: idx % 2 === 0 ? '#fff' : '#f9fafb', transition: 'background 0.2s' }}>
                    <td style={{ padding: '0.8rem' }}>{idx + 1 + (currentPage - 1) * itemsPerPage}</td>
                    <td style={{ padding: '0.8rem' }}>
                      <div>
                        <p style={{ fontWeight: 600 }}>{emp.name}</p>
                        <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>{emp.email}</p>
                      </div>
                    </td>
                    <td style={{ padding: '0.8rem' }}>{emp.business}</td>
                    <td style={{ padding: '0.8rem', color: '#0f68a9', fontWeight: 500 }}>{emp.location}</td>
                    <td style={{ padding: '0.8rem' }}>{emp.date}</td>
                    <td style={{ padding: '0.8rem' }}>
                      <span style={{ padding: '0.3rem 0.8rem', borderRadius: '0.7rem', fontSize: '0.95rem', fontWeight: 600, background: emp.status === 'Active' ? '#d1fae5' : emp.status === 'Inactive' ? '#fee2e2' : '#e5e7eb', color: emp.status === 'Active' ? '#059669' : emp.status === 'Inactive' ? '#dc2626' : '#6b7280' }}>
                        {emp.status}
                      </span>
                    </td>
                    <td style={{ padding: '0.8rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', borderRadius: '0.5rem', padding: '0.4rem' }}><Eye style={{ width: 18, height: 18, color: '#6b7280' }} /></button>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', borderRadius: '0.5rem', padding: '0.4rem' }} onClick={() => handleEdit(emp)}><Pencil style={{ width: 18, height: 18, color: '#0f68a9' }} /></button>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', borderRadius: '0.5rem', padding: '0.4rem' }} onClick={() => handleDelete(emp._id)}><Trash2 style={{ width: 18, height: 18, color: '#dc2626' }} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {employees.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                      No employees yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.2rem', fontSize: '1rem', color: '#6b7280' }}>
            <p>
              Showing {paginated.length} of {filtered.length} entries
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                style={{ padding: '0.4rem 1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', background: '#fff', cursor: 'pointer', fontWeight: 500 }}
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  style={{ padding: '0.4rem 1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', background: currentPage === i + 1 ? '#0f68a9' : '#fff', color: currentPage === i + 1 ? '#fff' : '#222', fontWeight: 600, cursor: 'pointer' }}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                style={{ padding: '0.4rem 1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', background: '#fff', cursor: 'pointer', fontWeight: 500 }}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Add/Edit Employee Form Popup */}
        {showForm && (
          <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.35)', zIndex: 50 }}>
            <div style={{ background: 'rgba(255,255,255,0.98)', borderRadius: '1.2rem', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.18)', padding: '2.2rem 2rem 1.5rem 2rem', width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.2rem', color: '#222' }}>{editId ? "Edit" : "Add"} Employee</h2>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '0.5rem 0.2rem' }}>
                <input
                  type="text"
                  name="name"
                  placeholder="Employee Name"
                  value={formData.name}
                  onChange={handleChange}
                  style={{ width: '100%', border: '1px solid #d1d5db', borderRadius: '0.7rem', padding: '0.7rem 1rem', fontSize: '1rem', marginBottom: '0.5rem' }}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ width: '100%', border: '1px solid #d1d5db', borderRadius: '0.7rem', padding: '0.7rem 1rem', fontSize: '1rem', marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  name="business"
                  placeholder="Business Name"
                  value={formData.business}
                  onChange={handleChange}
                  style={{ width: '100%', border: '1px solid #d1d5db', borderRadius: '0.7rem', padding: '0.7rem 1rem', fontSize: '1rem', marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  name="location"
                  placeholder="Location"
                  value={formData.location}
                  onChange={handleChange}
                  style={{ width: '100%', border: '1px solid #d1d5db', borderRadius: '0.7rem', padding: '0.7rem 1rem', fontSize: '1rem', marginBottom: '0.5rem' }}
                />
                <input
                  type="datetime-local"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  style={{ width: '100%', border: '1px solid #d1d5db', borderRadius: '0.7rem', padding: '0.7rem 1rem', fontSize: '1rem', marginBottom: '0.5rem' }}
                />
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  style={{ width: '100%', border: '1px solid #d1d5db', borderRadius: '0.7rem', padding: '0.7rem 1rem', fontSize: '1rem', marginBottom: '0.5rem' }}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Draft</option>
                </select>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.7rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    style={{ padding: '0.6rem 1.2rem', border: '1px solid #d1d5db', borderRadius: '0.7rem', background: '#fff', fontWeight: 500, cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{ padding: '0.6rem 1.2rem', background: '#0f68a9', color: '#fff', borderRadius: '0.7rem', fontWeight: 600, border: 'none', cursor: 'pointer' }}
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
