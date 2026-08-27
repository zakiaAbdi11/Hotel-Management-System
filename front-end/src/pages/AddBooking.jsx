import React, { useState } from 'react';
import { useApi } from '../context/api.context';
const AddBooking = ({ setActiveTab }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    roomNumber: '',
    checkIn: '',
    checkOut: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.customerName || !formData.roomNumber) {
      return alert('plese enter name ');
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/Booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('allready Booked!');
        if (setActiveTab) setActiveTab('booking');
      } else {
        alert('Eror!');
      }
    } catch (err) {
      console.error('Error adding booking:', err);
      alert('Eror(Port 5000)!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-[#111319] text-white min-h-screen">
      <div className="max-w-2xl mx-auto bg-[#1b1e29] border border-gray-800 p-8 rounded-xl shadow-xl">
        <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold">Add New Booking</h1>
            <p className="text-gray-400 text-sm">Enter information of the new customer</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab && setActiveTab('booking')}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            ← Cancel
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Customer Name</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="E.g. Ali Hassan"
              className="w-full bg-[#111319] border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Room Number</label>
            <input
              type="text"
              name="roomNumber"
              value={formData.roomNumber}
              onChange={handleChange}
              placeholder="E.g. Room 102"
              className="w-full bg-[#111319] border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Check-In Date</label>
              <input
                type="date"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                className="w-full bg-[#111319] border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Check-Out Date</label>
              <input
                type="date"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                className="w-full bg-[#111319] border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition"
              />
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition text-center disabled:opacity-50"
            >
              {loading ? 'Saving Booking...' : 'Save Booking'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab && setActiveTab('booking')}
              className="px-6 bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium py-3 rounded-lg border border-gray-700 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBooking;