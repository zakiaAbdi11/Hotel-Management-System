import React, { useState } from "react";
import { useApi } from "../context/api.context";

const CheckInManagement = () => {
  const { checkIns, deleteCheckIn, createCheckIn, updateCheckIn } = useApi();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    customer: "",
    roomNumber: "",
    checkInDate: "",
    checkOutDate: "",
    status: "Checked-In",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCheckIn(formData);
      setShowModal(false);
      setFormData({ customer: "", roomNumber: "", checkInDate: "", checkOutDate: "", status: "Checked-In" });
    } catch (err) {
      console.error("Failed to create check-in", err);
    }
  };

  const handleCheckOut = async (item) => {
    try {
      await updateCheckIn(item._id, { ...item, status: "Checked-Out" });
    } catch (err) {
      console.error("Failed to check out", err);
    }
  };

  return (
    <div className="p-8 bg-gray-950 min-h-screen text-white">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-wide">Check-In Management</h1>
          <p className="text-gray-400 text-sm mt-1">Manage the information of check in/out of hotel</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg transition-all"
        >
          + Add Check-In
        </button>
      </div>

      <div className="bg-gray-900/80 backdrop-blur-md rounded-2xl overflow-hidden border border-gray-800 shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase tracking-wider">
              <th className="py-4 px-6 w-1/4">Customer Name</th>
              <th className="py-4 px-6 w-1/6">Room Number</th>
              <th className="py-4 px-6 w-1/6">Check-In Date</th>
              <th className="py-4 px-6 w-1/6">Check-Out Date</th>
              <th className="py-4 px-6 w-1/6">Status</th>
              <th className="py-4 px-6 w-1/6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60">
            {checkIns && checkIns.length > 0 ? (
              checkIns.map((item) => (
                <tr key={item._id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="py-4 px-6 font-semibold text-gray-100 whitespace-nowrap">{item.customer}</td>
                  <td className="py-4 px-6 text-pink-400 font-medium">{item.roomNumber}</td>
                  <td className="py-4 px-6 text-gray-300 text-sm">{item.checkInDate}</td>
                  <td className="py-4 px-6 text-gray-300 text-sm">{item.checkOutDate}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border ${
                      item.status === "Checked-Out" 
                        ? "bg-gray-500/10 text-gray-400 border-gray-500/20" 
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right whitespace-nowrap space-x-2">
                    {item.status !== "Checked-Out" && (
                      <button
                        onClick={() => handleCheckOut(item)}
                        className="bg-amber-500/10 hover:bg-amber-600 text-amber-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border border-amber-500/20 shadow-sm"
                      >
                        Check-Out
                      </button>
                    )}
                    <button
                      onClick={() => deleteCheckIn(item._id)}
                      className="bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border border-red-500/20 shadow-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-8 text-center text-gray-400">
                  Wali xog lama helin ama waa madhan yahay.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Add New Check-In</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  value={formData.customer}
                  onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500"
                  placeholder=""
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Room Number</label>
                <input
                  type="text"
                  required
                  value={formData.roomNumber}
                  onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500"
                  placeholder=""
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Check-In Date</label>
                <input
                  type="date"
                  required
                  value={formData.checkInDate}
                  onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Check-Out Date</label>
                <input
                  type="date"
                  required
                  value={formData.checkOutDate}
                  onChange={(e) => setFormData({ ...formData, checkOutDate: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium"
                >
                  Save Check-In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckInManagement;