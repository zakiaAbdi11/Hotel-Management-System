import React, { useState } from 'react';
import { useApi } from '../context/api.context';

const RoomManagement = () => {
  const { rooms, updateRoom, deleteRoom, loading } = useApi();
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [newStatus, setNewStatus] = useState('Available');
  const [showAddModal, setShowAddModal] = useState(false);

  // States-ka foomka qolka cusub
  const [roomNumber, setRoomNumber] = useState('');
  const [type, setType] = useState('normal');
  const [price, setPrice] = useState('');
  const [capacity, setCapacity] = useState('');

  // Handle status update
  const handleStatusSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRoom) return;

    try {
      await updateRoom(selectedRoom._id, { ...selectedRoom, status: newStatus });
      setSelectedRoom(null);
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  // Handle create room
  const handleCreateRoom = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomNumber, type, price: Number(price), capacity: Number(capacity), status: "Available" }),
      });

      if (res.ok) {
        setShowAddModal(false);
        setRoomNumber('');
        setType('normal');
        setPrice('');
        setCapacity('');
        window.location.reload();
      }
    } catch (err) {
      console.error("Failed to create room", err);
    }
  };

  if (loading) {
    return <div className="p-8 text-purple-300 bg-gray-950 min-h-screen">Loading rooms...</div>;
  }

  return (
    <div className="p-8 bg-gray-950 min-h-screen text-white">
      {/* Header iyo Add Room Button */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-wide">Room Management</h1>
          <p className="text-xs text-purple-300 mt-1">look and manage the situation and Rooms of hottel</p>
        </div>
        
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-lg transition"
        >
          + Add Room
        </button>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.length > 0 ? (
          rooms.map((room) => (
            <div key={room._id} className="bg-gray-900 border border-gray-800 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold">Room {room.roomNumber}</h3>
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-purple-500/10 text-purple-300 px-2.5 py-0.5 rounded-full border border-purple-500/20">
                      {room.type || "normal"}
                    </span>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${
                      room.status === "Occupied" ? "bg-red-500/10 text-red-400" : "bg-emerald-500/10 text-emerald-400"
                    }`}>
                      {room.status || "Available"}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-4">Capacity: {room.capacity || "1"} Persons</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-pink-400 mb-4">${room.price} <span className="text-[10px] text-gray-400">/ night</span></p>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSelectedRoom(room)}
                    className="flex-1 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 py-2 rounded-xl text-xs font-medium transition"
                  >
                    Change Status
                  </button>
                  <button 
                    onClick={() => deleteRoom(room._id)}
                    className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-3 py-2 rounded-xl text-xs font-medium transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-purple-300 text-xs">Qolal lama helin database-ka.</p>
        )}
      </div>

      {/* Modal-ka Add Room */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center p-4 z-50">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl w-full max-w-sm shadow-2xl">
            <h3 className="text-base font-bold mb-4">Add New Room</h3>
            <form onSubmit={handleCreateRoom} className="space-y-3">
              <div>
                <label className="block text-xs text-purple-300 mb-1">Room Number</label>
                <input 
                  type="text" 
                  value={roomNumber} 
                  onChange={(e) => setRoomNumber(e.target.value)} 
                  required
                  placeholder=""
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs text-purple-300 mb-1">Room Type</label>
                <select 
                  value={type} 
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="normal">Normal</option>
                  <option value="VIP">VIP</option>
                  <option value="Deluxe">Deluxe</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-purple-300 mb-1">Price ($ / night)</label>
                <input 
                  type="number" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)} 
                  required
                  placeholder=""
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs text-purple-300 mb-1">Capacity (Persons)</label>
                <input 
                  type="number" 
                  value={capacity} 
                  onChange={(e) => setCapacity(e.target.value)} 
                  required
                  placeholder=""
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs bg-gray-800 text-gray-300 hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs bg-purple-600 text-white hover:bg-purple-700 font-semibold"
                >
                  Save Room
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal-ka Change Status */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center p-4 z-50">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl w-full max-w-sm shadow-2xl">
            <h3 className="text-base font-bold mb-4">Change Status for Room {selectedRoom.roomNumber}</h3>
            <form onSubmit={handleStatusSubmit}>
              <div className="mb-4">
                <label className="block text-xs text-purple-300 mb-2">Select Status</label>
                <select 
                  value={newStatus} 
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                </select>
              </div>

              <div className="flex justify-end gap-2">
                <button 
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  className="px-4 py-2 rounded-xl text-xs bg-gray-800 text-gray-300 hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs bg-purple-600 text-white hover:bg-purple-700 font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomManagement;