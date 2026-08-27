import React, { useState } from "react";
import { useApi } from "../context/api.context"; // Hubi wadada saxda ah ee context-kaaga

const Topbar = ({ activeTab, setActiveTab, toggleSidebar }) => {
  const { user, logoutUser } = useApi(); // Soo qaado user-ka saxda ah ee Context-ka
  const [showProfile, setShowProfile] = useState(false);

  // Hubi haddii uu yahay Admin
  const isAdmin = user?.role === "admin" || user?.isAdmin === true;

  // Xogta user-ka ee la tusayo
  const currentUser = {
    name: user?.name || "Admin User",
    email: user?.email || "admin@hotel.com",
    role: user?.role || (isAdmin ? "Manager" : "Staff"),
    avatar: user?.avatar || ""
  };

  // Shaqada Logout-ka oo isticmaashaysa tan Context-ka ama nadiifinaysa
  const handleLogout = () => {
    setShowProfile(false);
    if (logoutUser) {
      logoutUser();
    } else {
      localStorage.removeItem("hotelUser");
      window.location.reload();
    }
  };

  // Muujinta xarafka hore ee magaca
  const initial = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : "A";

  return (
    <header className="bg-black border-b border-purple-300/20 py-4 px-8 flex justify-between items-center relative">
      {/* Left side: Menu Toggle Button & Page Title */}
      <div className="flex items-center gap-4">
        <button 
          type="button"
          onClick={toggleSidebar}
          className="p-2 rounded-lg border border-purple-300/30 text-purple-300 hover:bg-purple-300 hover:text-black transition-all"
          title="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h2 className="text-xl font-bold text-white capitalize">
          {activeTab.replace('-', ' ')}
        </h2>
      </div>

      {/* Right side: Action Buttons & Admin/Staff Profile */}
      <div className="flex items-center gap-3">
        
        {/* HADDII UU ADMIN TAHAY OO KELIYA TUS BADHANNADA DEGDEGGA AH */}
        {isAdmin && (
          <>
            {/* Quick Add Staff Button */}
            <button
              type="button"
              onClick={() => setActiveTab('staff')}
              className="bg-zinc-900 border border-purple-300/30 hover:border-purple-300 text-purple-300 px-3 py-2 rounded-xl text-sm transition-all"
            >
              + Add Staff
            </button>

            {/* Quick Add Customer Button */}
            <button
              type="button"
              onClick={() => setActiveTab('customers')}
              className="bg-zinc-900 border border-purple-300/30 hover:border-purple-300 text-purple-300 px-3 py-2 rounded-xl text-sm transition-all"
            >
              + Add Customer
            </button>

            {/* Quick Add Booking Button */}
            <button
              type="button"
              onClick={() => setActiveTab('booking')}
              className="bg-purple-300 hover:bg-purple-400 text-black font-semibold px-4 py-2 rounded-xl text-sm transition-all shadow-md shadow-purple-300/20 flex items-center gap-1"
            >
              <span className="text-lg font-bold">+</span> Add Booking
            </button>
          </>
        )}

        {/* Profile Toggle (Labada dhinacba waa arkaan laakiin xogtooda ayaa kala duwan) */}
        <div className="relative border-l border-zinc-800 pl-4 ml-2">
          <button 
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-3 focus:outline-none"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-white">{currentUser.name}</p>
              <p className="text-xs text-purple-300 capitalize">{currentUser.role}</p>
            </div>
            
            {/* User Avatar / Picture */}
            <div className="w-10 h-10 rounded-full bg-purple-300 text-black font-bold flex items-center justify-center border border-white hover:ring-2 hover:ring-purple-300 transition-all overflow-hidden">
              {currentUser.avatar ? (
                <img src={currentUser.avatar} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                initial
              )}
            </div>
          </button>

          {/* Profile Dropdown Modal */}
          {showProfile && (
            <div className="absolute right-0 mt-3 w-64 bg-black border border-purple-300/30 rounded-2xl shadow-2xl p-4 z-50">
              <div className="text-center pb-3 border-b border-zinc-800">
                <div className="w-16 h-16 rounded-full bg-purple-300 text-black font-bold text-2xl flex items-center justify-center mx-auto mb-2 overflow-hidden border border-white">
                  {currentUser.avatar ? (
                    <img src={currentUser.avatar} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    initial
                  )}
                </div>
                <h4 className="font-bold text-white">{currentUser.name}</h4>
                <p className="text-xs text-purple-300">{currentUser.email}</p>
                <span className="inline-block mt-2 text-[10px] bg-purple-300/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-300/30 capitalize">
                  {currentUser.role}
                </span>
              </div>

              {/* Menu-yada dheeraadka ah ee dropdown-ka (Admin keliya ayaa arka Manage Staff ama qofka doonaya) */}
              {isAdmin && (
                <div className="py-2 space-y-1">
                  <button 
                    type="button"
                    onClick={() => { setActiveTab('staff'); setShowProfile(false); }}
                    className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-zinc-900 rounded-lg transition-all flex justify-between items-center"
                  >
                    <span>Manage Staff</span>
                    <span className="text-xs text-purple-300">→</span>
                  </button>
                </div>
              )}

              <div className="pt-2 border-t border-zinc-800">
                <button 
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-zinc-900 rounded-lg transition-all font-medium"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;