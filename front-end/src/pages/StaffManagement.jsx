import React, { useState, useEffect } from "react";
import { useApi } from "../context/api.context";

const StaffManagement = () => {
  const { user } = useApi(); // Soo qaado user-ka hadda soo galay
  const [staffList, setStaffList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    salary: "",
  });

  const API_URL = "http://localhost:5000/api/staff";

  // Hubi haddii user-ka soo galay uu yahay Admin
  const isAdmin = user?.role === "admin" || user?.isAdmin === true;

  // 1. Soo akhrinta dhammaan staff-ka
  const fetchStaff = async () => {
    try {
      const res = await fetch(API_URL);
      if (res.ok) {
        const data = await res.json();
        
        if (isAdmin) {
          // Admin wuxuu arkayaa dhammaan liiska shaqaalaha
          setStaffList(data);
        } else {
          // Staff-ka caadiga ah waxaa loo filtaramayaa oo keliya xogtiisa (tusaale emailkiisa)
          const myData = data.filter((item) => item.email === user?.email);
          setStaffList(myData);
        }
      }
    } catch (err) {
      console.error("Error fetching staff:", err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchStaff();
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. Abuurista Staff cusub (Admin keliya ayaa ku darsan kara)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAdmin) {
      alert("Waan ka xumahay, keligiis Admin-ka ayaan ogolayn inuu shaqaale ku daro!");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create staff");
      }

      setShowModal(false);
      setFormData({ name: "", email: "", phone: "", role: "", salary: "" });
      fetchStaff();
    } catch (error) {
      alert(error.message || "Cillad ayaa dhacday.");
    } finally {
      setLoading(false);
    }
  };

  // 3. Tirtiridda Staff (Admin keliya ayaa tirtiri kara)
  const handleDelete = async (id) => {
    if (!isAdmin) {
      alert("Waan ka xumahay, ma haysatid awood aad ku tirtirto shaqaalaha!");
      return;
    }

    if (window.confirm("Are you sure to delete?")) {
      try {
        const res = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });

        if (!res.ok) {
          throw new Error("Failed to delete staff");
        }

        fetchStaff();
      } catch (error) {
        alert("Cillad ayaa ka dhacday tirtiridda.");
      }
    }
  };

  return (
    <div className="p-8 text-white bg-[#0f172a] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isAdmin ? "Staff Management (Admin View)" : "My Staff Profile (Staff View)"}
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {isAdmin ? "Manage all staff of the hotel" : "View your personal staff details"}
          </p>
        </div>

        {/* Badhanka Add Staff waxaa la tusayaa oo keliya Admin-ka */}
        {isAdmin && (
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-full font-medium transition shadow-lg shadow-purple-600/20"
          >
            + Add Staff
          </button>
        )}
      </div>

      <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
        {staffList && staffList.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 text-slate-400 text-sm">
                  <th className="pb-4 font-semibold">Name</th>
                  <th className="pb-4 font-semibold">Email</th>
                  <th className="pb-4 font-semibold">Phone</th>
                  <th className="pb-4 font-semibold">Role</th>
                  <th className="pb-4 font-semibold">Salary</th>
                  {/* Qeybta Action waxaa la arkayaa oo keliya haddii uu Admin yahay */}
                  {isAdmin && <th className="pb-4 font-semibold text-center">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {staffList.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-800/40 transition">
                    <td className="py-4 font-medium text-slate-200">{item.name}</td>
                    <td className="py-4 text-slate-300">{item.email}</td>
                    <td className="py-4 text-slate-300">{item.phone}</td>
                    <td className="py-4 text-purple-300 font-medium">{item.role}</td>
                    <td className="py-4 text-emerald-400 font-semibold">${item.salary}</td>
                    
                    {/* Delete button waxaa la tusayaa oo keliya Admin-ka */}
                    {isAdmin && (
                      <td className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id)}
                          className="bg-red-500/15 text-red-400 hover:bg-red-500 hover:text-white px-4 py-1.5 rounded-full text-xs transition"
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400">Ma jiraan xog shaqaale oo la helay.</div>
        )}
      </div>

      {/* Modal-ka oo furmi kara keliya haddii uu Admin yahay */}
      {isAdmin && showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4 overflow-y-auto">
          <div className="bg-[#1e293b] border border-slate-700/80 rounded-2xl w-full max-w-md p-6 shadow-2xl my-8">
            <h2 className="text-xl font-bold text-white mb-4">Add New Staff</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Role</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Salary ($)</label>
                <input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex justify-end gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold"
                >
                  {loading ? "Saving..." : "Save Staff"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;