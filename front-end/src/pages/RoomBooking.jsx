import React, { useState, useEffect } from "react";
import { useApi as useApiContext } from "../context/api.context.jsx";

const RoomBooking = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    customerName: "",
    roomNumber: "",
    checkInDate: "",
    checkOutDate: "",
    totalPrice: "",
  });

  const {
    bookings = [],
    rooms = [],
    fetchBookings,
    createBooking,
    deleteBooking,
  } = useApiContext();

  useEffect(() => {
    if (fetchBookings) {
      fetchBookings();
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createBooking(formData);
      setShowModal(false);
      setFormData({
        customerName: "",
        roomNumber: "",
        checkInDate: "",
        checkOutDate: "",
        totalPrice: "",
      });
      if (fetchBookings) fetchBookings();
    } catch (error) {
      console.error("Booking Creation Failed:", error);
      alert(error.message || "Cillad ayaa ka dhacday abuurista booking-ka.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete?")) {
      try {
        await deleteBooking(id);
        if (fetchBookings) fetchBookings();
      } catch (error) {
        alert("Cillad ayaa ka dhacday tirista.");
      }
    }
  };

  return (
    <div className="p-8 text-white bg-[#0f172a] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Room Bookings</h1>
          <p className="text-slate-400 text-sm mt-1">Manage booking information of hotell</p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-full font-medium transition shadow-lg shadow-purple-600/20"
        >
          + Add Booking
        </button>
      </div>

      <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
        {bookings && bookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 text-slate-400 text-sm">
                  <th className="pb-4 font-semibold">Name</th>
                  <th className="pb-4 font-semibold">Room Number</th>
                  <th className="pb-4 font-semibold">Check-In</th>
                  <th className="pb-4 font-semibold">Check-Out</th>
                  <th className="pb-4 font-semibold">Price</th>
                  <th className="pb-4 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {bookings.map((item) => {
                  const bookingId = item._id || item.id;
                  return (
                    <tr key={bookingId} className="hover:bg-slate-800/40 transition">
                      <td className="py-4 font-medium text-slate-200">{item.customerName || "N/A"}</td>
                      <td className="py-4 text-purple-300 font-medium">Room {item.roomNumber || "N/A"}</td>
                      <td className="py-4 text-slate-300">
                        {item.checkInDate ? String(item.checkInDate).split("T")[0] : "N/A"}
                      </td>
                      <td className="py-4 text-slate-300">
                        {item.checkOutDate ? String(item.checkOutDate).split("T")[0] : "N/A"}
                      </td>
                      <td className="py-4 text-emerald-400 font-semibold">${item.totalPrice || 0}</td>
                      <td className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleDelete(bookingId)}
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
          <div className="text-center py-12 text-slate-400">Ma jiro wax booking ah oo diwaan gashan.</div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4 overflow-y-auto">
          <div className="bg-[#1e293b] border border-slate-700/80 rounded-2xl w-full max-w-md p-6 shadow-2xl my-8">
            <h2 className="text-xl font-bold text-white mb-4">Add New Booking</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              
              {/* Customer Name */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Customer Name</label>
                <input
                  type="text"
                  name="customerName"
                  placeholder=""
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Room Number Input or Select */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Room Number</label>
                <input
                  type="text"
                  name="roomNumber"
                  placeholder=""
                  value={formData.roomNumber}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Check-In</label>
                  <input
                    type="date"
                    name="checkInDate"
                    value={formData.checkInDate}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Check-Out</label>
                  <input
                    type="date"
                    name="checkOutDate"
                    value={formData.checkOutDate}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm text-white"
                  />
                </div>
              </div>

              {/* Price */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Price ($)</label>
                <input
                  type="number"
                  name="totalPrice"
                  placeholder=""
                  value={formData.totalPrice}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm"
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
                  {loading ? "Saving..." : "Save Booking"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomBooking;