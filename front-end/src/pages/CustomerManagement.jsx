import React, { useState, useEffect } from "react";
import { useApi as useApiContext } from "../context/api.context.jsx";

const CustomerManagement = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const {
    customers = [],
    fetchCustomers,
    createCustomer,
    deleteCustomer,
  } = useApiContext();

  useEffect(() => {
    if (fetchCustomers) {
      fetchCustomers();
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createCustomer(formData);
      setShowModal(false);
      setFormData({ name: "", email: "", phone: "", address: "" });
      if (fetchCustomers) fetchCustomers();
    } catch (error) {
      console.error("Customer Creation Failed:", error);
      alert(error.message || "Cillad ayaa ka dhacday diiwaangelinta macmiilka.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this customer")) {
      try {
        await deleteCustomer(id);
        if (fetchCustomers) fetchCustomers();
      } catch (error) {
        alert("Cillad ayaa ka dhacday tirista macmiilka.");
      }
    }
  };

  return (
    <div className="p-8 text-white bg-[#0f172a] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customer Management</h1>
          <p className="text-slate-400 text-sm mt-1">Manage the information of the customer and Hottel</p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-full font-medium transition shadow-lg shadow-purple-600/20"
        >
          + Add Customer
        </button>
      </div>

      <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
        {customers && customers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 text-slate-400 text-sm">
                  <th className="pb-4 font-semibold">Name</th>
                  <th className="pb-4 font-semibold">Email</th>
                  <th className="pb-4 font-semibold">Phone</th>
                  <th className="pb-4 font-semibold">Address</th>
                  <th className="pb-4 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {customers.map((cust) => {
                  const customerId = cust._id || cust.id;
                  return (
                    <tr key={customerId} className="hover:bg-slate-800/40 transition">
                      <td className="py-4 font-medium text-slate-200">{cust.name || cust.fullName || "N/A"}</td>
                      <td className="py-4 text-purple-300">{cust.email || "N/A"}</td>
                      <td className="py-4 text-slate-300">{cust.phone || "N/A"}</td>
                      <td className="py-4 text-slate-300">{cust.address || "N/A"}</td>
                      <td className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleDelete(customerId)}
                          className="bg-red-500/15 text-red-400 hover:bg-red-500 hover:text-white px-4 py-1.5 rounded-full text-xs transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400">Muu jiro wax macmiil ah oo diiwaangashan haatan.</div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/80 rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4">Add New Customer</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder=""
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder=""
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  placeholder=""
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder=""
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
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
                  {loading ? "Saving..." : "Save Customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManagement;