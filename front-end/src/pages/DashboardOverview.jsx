import React from 'react';
import { useApi } from '../context/api.context';

const DashboardOverview = ({ setActiveTab }) => {
  const { rooms = [], customers = [], bookings = [], loading } = useApi();

  // Xisaabinta xogta dhabta ah iyadoo la isticmaalayo Optional Chaining (?) si uusan qalad u dhicin
  const totalRooms = rooms?.length || 0;
  const availableRooms = rooms?.filter((r) => r.status === "Available" || !r.status).length || 0;
  const bookedRooms = rooms?.filter((r) => r.status === "Occupied").length || 0;
  const totalCustomers = customers?.length || 0;
  const activeBookings = bookings?.length || 0;
  const totalRevenue = bookings?.reduce((acc, curr) => acc + (Number(curr?.totalPrice) || Number(curr?.price) || 0), 0) || 0;

  if (loading) {
    return <div className="p-8 text-purple-300 bg-black min-h-screen">Loading dashboard data...</div>;
  }

  return (
    <div className="space-y-6 text-white">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-black border border-purple-300/30 p-5 rounded-2xl">
          <p className="text-xs text-purple-300">Total Rooms</p>
          <h3 className="text-2xl font-bold text-white mt-1">{totalRooms}</h3>
          <p className="text-[11px] text-purple-300/80 mt-1">{availableRooms} Available | {bookedRooms} Booked</p>
        </div>

        <div className="bg-black border border-purple-300/30 p-5 rounded-2xl">
          <p className="text-xs text-purple-300">Total Customers</p>
          <h3 className="text-2xl font-bold text-white mt-1">{totalCustomers}</h3>
          <p className="text-[11px] text-purple-300/80 mt-1">Registered users</p>
        </div>

        <div className="bg-black border border-purple-300/30 p-5 rounded-2xl">
          <p className="text-xs text-purple-300">Active Bookings</p>
          <h3 className="text-2xl font-bold text-white mt-1">{activeBookings}</h3>
          <p className="text-[11px] text-purple-300/80 mt-1">Current bookings</p>
        </div>

        <div className="bg-black border border-purple-300/30 p-5 rounded-2xl">
          <p className="text-xs text-purple-300">Total Revenue</p>
          <h3 className="text-2xl font-bold text-pink-400 mt-1">${totalRevenue}</h3>
          <p className="text-[11px] text-purple-300/80 mt-1">Overall earnings</p>
        </div>
      </div>

      {/* Overview Tables / Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Rooms */}
        <div className="bg-black border border-purple-300/20 p-5 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-base font-bold text-white">Room Status</h4>
            <button 
              onClick={() => setActiveTab('rooms')}
              className="text-xs text-purple-300 hover:underline"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {rooms && rooms.length > 0 ? (
              rooms.slice(0, 3).map((room) => (
                <div key={room._id} className="flex justify-between items-center p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <div>
                    <p className="font-semibold text-xs text-white">Room {room.roomNumber}</p>
                    <p className="text-[11px] text-purple-300">{room.type || 'Standard Room'}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${
                      room.status === 'Occupied' ? 'bg-red-500/10 text-red-400' : 'bg-purple-300/20 text-purple-300'
                    }`}>
                      {room.status || 'Available'}
                    </span>
                    <p className="text-[11px] text-white mt-1">${room.price}/night</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-purple-300">Qolal lama helin.</p>
            )}
          </div>
        </div>

        {/* Recent Customers */}
        <div className="bg-black border border-purple-300/20 p-5 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-base font-bold text-white">Recent Customers</h4>
            <button 
              onClick={() => setActiveTab('customers')}
              className="text-xs text-purple-300 hover:underline"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {customers && customers.length > 0 ? (
              customers.slice(-3).reverse().map((customer, i) => (
                <div key={customer._id || i} className="flex justify-between items-center p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <div>
                    <p className="font-semibold text-xs text-white">{customer.name || customer.fullName || 'Customer'}</p>
                    <p className="text-[11px] text-purple-300">{customer.phone || '+252 61xxxxxxx'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-white">Room {customer.roomNumber || '102'}</p>
                    <p className="text-[10px] text-purple-300">Recent</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-purple-300">Macmiil lama helin.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;