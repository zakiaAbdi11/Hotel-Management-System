import React, { useState, useEffect } from "react";
import { useApi as useApiContext } from "../context/api.context.jsx";

const BillingManagement = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    customerName: "",
    roomNumber: "",
    amount: "",
    paymentMethod: "Cash",
    status: "Paid",
  });

  const {
    bills = [],
    fetchBills,
    createBill,
    deleteBill,
  } = useApiContext();

  useEffect(() => {
    if (fetchBills) {
      fetchBills();
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createBill({
        ...formData,
        amount: Number(formData.amount),
      });
      setShowModal(false);
      setFormData({
        customerName: "",
        roomNumber: "",
        amount: "",
        paymentMethod: "Cash",
        status: "Paid",
      });
      if (fetchBills) fetchBills();
    } catch (error) {
      console.error("Billing Creation Failed:", error);
      alert(error.message || "Cillad ayaa ka dhacday abuurista biilka.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete?")) {
      try {
        await deleteBill(id);
        if (fetchBills) fetchBills();
      } catch (error) {
        alert("Cillad ayaa ka dhacday tirtirista.");
      }
    }
  };

  return (
    <div className="p-8 text-white bg-[#0f172a] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Billing Management</h1>
          <p className="text-slate-400 text-sm mt-1">Manage Billing and Payments of hotel</p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-full font-medium transition shadow-lg shadow-purple-600/20"
        >
          + Add Bill
        </button>
      </div>

      <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
        {bills && bills.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 text-slate-400 text-sm">
                  <th className="pb-4 font-semibold">Customer Name</th>
                  <th className="pb-4 font-semibold">Room Number</th>
                  <th className="pb-4 font-semibold">Amount</th>
                  <th className="pb-4 font-semibold">Method</th>
                  <th className="pb-4 font-semibold">Status</th>
                  <th className="pb-4 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {bills.map((item) => {
                  const billId = item._id || item.id;
                  return (
                    <tr key={billId} className="hover:bg-slate-800/40 transition">
                      <td className="py-4 font-medium text-slate-200">{item.customerName || "N/A"}</td>
                      <td className="py-4 text-purple-300 font-medium">Room {item.roomNumber || "N/A"}</td>
                      <td className="py-4 text-emerald-400 font-semibold">${item.amount || 0}</td>
                      <td className="py-4 text-slate-300">
                        {item.paymentMethod || item.Method || "Cash"}
                      </td>
                      <td className="py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          (item.status || "").toLowerCase() === "paid" 
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                            : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                        }`}>
                          {item.status || "Paid"}
                        </span>
                      </td>
                      <td className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleDelete(billId)}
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
          <div className="text-center py-12 text-slate-400">Ma jiro wax biil ah oo diwaan gashan.</div>
        )}
      </div>

      {/* Modal-ka Foomka */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4 overflow-y-auto">
          <div className="bg-[#1e293b] border border-slate-700/80 rounded-2xl w-full max-w-md p-6 shadow-2xl my-8">
            <h2 className="text-xl font-bold text-white mb-4">Add New Bill</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              
              {/* Customer Name */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Customer Name</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Room Number */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Room Number</label>
                <input
                  type="text"
                  name="roomNumber"
                  value={formData.roomNumber}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Amount ($)</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Payment Method</label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500 cursor-pointer"
                >
                  <option value="Cash" className="bg-[#0f172a] text-white py-1">Cash</option>
                  <option value="Card" className="bg-[#0f172a] text-white py-1">Card</option>
                  <option value="Bank Transfer" className="bg-[#0f172a] text-white py-1">Bank Transfer</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500 cursor-pointer"
                >
                  <option value="Paid" className="bg-[#0f172a] text-white py-1">Paid</option>
                  <option value="Pending" className="bg-[#0f172a] text-white py-1">Pending</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition"
                >
                  {loading ? "Saving..." : "Save Bill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingManagement;