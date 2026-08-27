import React, { useState, useEffect } from 'react';
import { ApiProvider, useApi } from './context/api.context';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

// Page Imports
import FaceLoginAuth from './pages/FaceLoginAuth.jsx';
import DashboardOverview from './pages/DashboardOverview';
import RoomManagement from './pages/RoomManagement';
import CustomerManagement from './pages/CustomerManagement';
import RoomBooking from './pages/RoomBooking';
import AddBooking from './pages/AddBooking';
import CheckInOut from './pages/CheckInManagement';
import StaffManagement from './pages/StaffManagement';
import BillingManagement from './pages/BillingManagement';
import Reports from './pages/ReportsManagement';

// Qaybta hoose waxay hubineysaa xaaladda user-ka
function MainContent() {
  const { user, token } = useApi();
  
  // Hubi inuu yahay Admin ama Staff
  const isAdmin = user?.role === 'admin' || user?.isAdmin === true;

  // Haddii uu yahay Admin ha ku billowdo 'dashboard', haddii uu Staff yahay ha ka billowdo 'staff'
  const [activeTab, setActiveTab] = useState(() => {
    return (user?.role === 'admin' || user?.isAdmin === true) ? 'dashboard' : 'staff';
  });
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Marka uu user-ku soo galo ama uu Refresh dhaco, hubi doorkisa
  useEffect(() => {
    if (user) {
      const isUserAdmin = user.role === 'admin' || user.isAdmin === true;
      // Haddii uusan ahayn Admin oo uu isku dayo inuu galo dashboard, u leexi staff
      if (!isUserAdmin && activeTab === 'dashboard') {
        setActiveTab('staff');
      }
    }
  }, [user, activeTab]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // HADDII AANAN USER HAYSAN (NOT LOGGED IN): Tusi foomka Login-ka
  if (!token || !user) {
    return <FaceLoginAuth />;
  }

  // HADDII UU USER-KU JIRO (LOGGED IN): Tusi Dashboard-ka iyo nidaamka oo dhan
  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar Component */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        <Topbar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          toggleSidebar={toggleSidebar} 
        />
        
        <main className="flex-1 p-8 bg-zinc-950">
          {/* Haddii uusan ahayn Admin, u diid inuu arko Dashboard xitaa haddii tab-ku is beddelo */}
          {activeTab === 'dashboard' && (isAdmin ? <DashboardOverview setActiveTab={setActiveTab} /> : <StaffManagement setActiveTab={setActiveTab} />)}
          {activeTab === 'reports' && isAdmin && <Reports setActiveTab={setActiveTab} />}
          {(activeTab === 'billing-management' || activeTab === 'billing' || activeTab === 'bills') && isAdmin && <BillingManagement setActiveTab={setActiveTab} />}
          {(activeTab === 'rooms' || activeTab === 'room-management') && isAdmin && <RoomManagement setActiveTab={setActiveTab} />}
          {(activeTab === 'customers' || activeTab === 'customer-management') && isAdmin && <CustomerManagement setActiveTab={setActiveTab} />}
          {(activeTab === 'booking' || activeTab === 'room-booking') && isAdmin && <RoomBooking setActiveTab={setActiveTab} />}
          {activeTab === 'add-booking' && isAdmin && <AddBooking setActiveTab={setActiveTab} />}
          {(activeTab === 'check-in-out' || activeTab === 'checkin') && isAdmin && <CheckInOut setActiveTab={setActiveTab} />}
          {(activeTab === 'staff' || activeTab === 'staff-management') && <StaffManagement setActiveTab={setActiveTab} />}
        </main>
      </div>
    </div>
  );
}

// App-ka weyn oo ku dhex jira ApiProvider
function App() {
  return (
    <ApiProvider>
      <MainContent />
    </ApiProvider>
  );
}

export default App;