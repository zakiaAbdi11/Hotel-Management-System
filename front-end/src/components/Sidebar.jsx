import React from 'react';
import { useApi } from '../context/api.context';

const Sidebar = ({ activeTab, setActiveTab, isOpen }) => {
  const { user, logoutUser } = useApi();

  // Hubi haddii uu yahay Admin
  const isAdmin = user?.role === 'admin' || user?.isAdmin === true;

  // Dhammaan qaybaha nidaamka iyo xakameyntooda
  const allModules = [
    { id: 'dashboard', name: 'Dashboard', adminOnly: true },
    { id: 'rooms', name: 'Room Management', adminOnly: true },
    { id: 'customers', name: 'Customer Management', adminOnly: true },
    { id: 'booking', name: 'Room Booking', adminOnly: true },
    { id: 'checkin', name: 'Check-in / Check-out', adminOnly: true },
    { id: 'billing', name: 'BillingPayments', adminOnly: true },
    { id: 'staff', name: 'Staff Management', adminOnly: false },
    { id: 'reports', name: 'Reports', adminOnly: true },
  ];

  // Haddii uu yahay Admin wuxuu arkayaa wax walba, haddii uu Staff yahay wuxuu arkayaa Staff Management oo keliya
  const modules = isAdmin 
    ? allModules 
    : allModules.filter(item => !item.adminOnly);

  if (!isOpen) return null;

  return (
    <aside className="w-64 bg-black text-white border-r border-purple-300/25 min-h-screen p-5 flex flex-col justify-between transition-all duration-300">
      <div>
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-purple-300 tracking-wide">
            HOTEL<span className="text-white">SYS</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            {isAdmin ? 'Admin Portal' : 'Staff Portal'}
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          {modules.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-purple-300 text-black font-semibold shadow-lg shadow-purple-300/20'
                    : 'text-gray-300 hover:bg-zinc-900 hover:text-purple-300'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-zinc-800">
        <button 
          type="button"
          onClick={logoutUser}
          className="w-full text-left px-4 py-2 rounded-lg text-sm text-red-400 hover:bg-zinc-900 transition-all"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;