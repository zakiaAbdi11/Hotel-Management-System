import React, { createContext, useContext, useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api";
const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("hotelToken") || null);
  const [bookings, setBookings] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [checkIns, setCheckIns] = useState([]);
  const [bills, setBills] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load saved user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("hotelUser");
    const savedToken = localStorage.getItem("hotelToken");
    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser));
        setToken(savedToken);
      } catch (e) {
        console.error("Failed to parse stored user", e);
        localStorage.removeItem("hotelUser");
        localStorage.removeItem("hotelToken");
      }
    }
  }, []);

  // ==================== AUTH / FACE LOGIN API ====================
  const loginUser = async (credentials) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/Users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      const authToken = data.token || "dummy-token-session";
      const userData = data.user || data;

      localStorage.setItem("hotelToken", authToken);
      localStorage.setItem("hotelUser", JSON.stringify(userData));

      setToken(authToken);
      setUser(userData);
      setLoading(false);
      return data;
    } catch (err) {
      setLoading(false);
      console.error("Error logging in:", err);
      throw err;
    }
  };

  const registerUser = async (userData) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/Users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");

      setLoading(false);
      return data;
    } catch (err) {
      setLoading(false);
      console.error("Error registering:", err);
      throw err;
    }
  };

  const logoutUser = () => {
    localStorage.removeItem("hotelToken");
    localStorage.removeItem("hotelUser");
    setToken(null);
    setUser(null);
    window.location.href = "/";
  };

  // ==================== BOOKINGS API ====================
  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/Booking`);
      if (res.ok) setBookings(await res.json());
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const createBooking = async (bookingData) => {
    try {
      const res = await fetch(`${API_URL}/Booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create booking");

      setBookings((prev) => (Array.isArray(prev) ? [data, ...prev] : [data]));
      return data;
    } catch (err) {
      console.error("Error creating booking:", err);
      throw err;
    }
  };

  const deleteBooking = async (id) => {
    try {
      const res = await fetch(`${API_URL}/Booking/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete booking");

      setBookings((prev) => (Array.isArray(prev) ? prev.filter((item) => (item._id || item.id) !== id) : []));
    } catch (err) {
      console.error("Error deleting booking:", err);
      throw err;
    }
  };

  // ==================== CUSTOMERS API ====================
  const fetchCustomers = async () => {
    try {
      const res = await fetch(`${API_URL}/Customer`);
      if (res.ok) setCustomers(await res.json());
    } catch (err) {
      console.error("Error fetching customers:", err);
    }
  };

  const createCustomer = async (customerData) => {
    try {
      const res = await fetch(`${API_URL}/Customer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customerData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create customer");

      setCustomers((prev) => (Array.isArray(prev) ? [data, ...prev] : [data]));
      return data;
    } catch (err) {
      console.error("Error creating customer:", err);
      throw err;
    }
  };

  const deleteCustomer = async (id) => {
    try {
      const res = await fetch(`${API_URL}/Customer/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete customer");

      setCustomers((prev) => (Array.isArray(prev) ? prev.filter((item) => (item._id || item.id) !== id) : []));
    } catch (err) {
      console.error("Error deleting customer:", err);
      throw err;
    }
  };

  // ==================== BILLS API ====================
  const fetchBills = async () => {
    try {
      const res = await fetch(`${API_URL}/Billing`);
      if (res.ok) {
        const data = await res.json();
        setBills(data);
      }
    } catch (err) {
      console.error("Error fetching bills:", err);
    }
  };

  const createBill = async (billData) => {
    try {
      const res = await fetch(`${API_URL}/Billing`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(billData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create bill");
      
      setBills((prev) => [data, ...prev]);
      return data;
    } catch (err) {
      console.error("Error creating bill:", err);
      throw err;
    }
  };

  const deleteBill = async (id) => {
    try {
      const res = await fetch(`${API_URL}/Billing/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete bill");

      setBills((prev) => prev.filter((item) => (item._id || item.id) !== id));
    } catch (err) {
      console.error("Error deleting bill:", err);
      throw err;
    }
  };

  // ==================== REPORTS API ====================
  const fetchReports = async () => {
    try {
      const res = await fetch(`${API_URL}/reports`);
      if (res.ok) {
        const data = await res.json();
        setReports(data);
      }
    } catch (err) {
      console.error("Error fetching reports:", err);
    }
  };

  const createReport = async (reportData) => {
    try {
      const res = await fetch(`${API_URL}/reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create report");

      setReports((prev) => (Array.isArray(prev) ? [data, ...prev] : [data]));
      return data;
    } catch (err) {
      console.error("Error creating report:", err);
      throw err;
    }
  };

  const deleteReport = async (id) => {
    try {
      const res = await fetch(`${API_URL}/reports/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete report");

      setReports((prev) => (Array.isArray(prev) ? prev.filter((item) => (item._id || item.id) !== id) : []));
    } catch (err) {
      console.error("Error deleting report:", err);
      throw err;
    }
  };

  // ==================== ROOMS API ====================
  const fetchRooms = async () => {
    try {
      const res = await fetch(`${API_URL}/rooms`);
      if (res.ok) setRooms(await res.json());
    } catch (err) {
      console.error("Error fetching rooms:", err);
    }
  };

  const createRoom = async (roomData) => {
    try {
      const res = await fetch(`${API_URL}/rooms`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(roomData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create room");

      setRooms((prev) => (Array.isArray(prev) ? [data, ...prev] : [data]));
      return data;
    } catch (err) {
      console.error("Error creating room:", err);
      throw err;
    }
  };

  const updateRoom = async (id, roomData) => {
    try {
      const res = await fetch(`${API_URL}/rooms/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(roomData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update room");

      setRooms((prev) =>
        prev.map((room) => ((room._id || room.id) === id ? data : room))
      );
      return data;
    } catch (err) {
      console.error("Error updating room:", err);
      throw err;
    }
  };

  const deleteRoom = async (id) => {
    try {
      const res = await fetch(`${API_URL}/rooms/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete room");

      setRooms((prev) => (Array.isArray(prev) ? prev.filter((item) => (item._id || item.id) !== id) : []));
    } catch (err) {
      console.error("Error deleting room:", err);
      throw err;
    }
  };

  // ==================== CHECK-INS API ====================
  const fetchCheckIns = async () => {
    try {
      const res = await fetch(`${API_URL}/checkInOut`);
      if (res.ok) setCheckIns(await res.json());
    } catch (err) {
      console.error("Error fetching check-ins:", err);
    }
  };

  const createCheckIn = async (checkInData) => {
    try {
      const res = await fetch(`${API_URL}/checkInOut`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checkInData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create check-in");

      setCheckIns((prev) => (Array.isArray(prev) ? [data, ...prev] : [data]));
      return data;
    } catch (err) {
      console.error("Error creating check-in:", err);
      throw err;
    }
  };

  const deleteCheckIn = async (id) => {
    try {
      const res = await fetch(`${API_URL}/checkInOut/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete check-in");

      setCheckIns((prev) => (Array.isArray(prev) ? prev.filter((item) => (item._id || item.id) !== id) : []));
    } catch (err) {
      console.error("Error deleting check-in:", err);
      throw err;
    }
  };

  useEffect(() => {
    if (token) {
      fetchBookings();
      fetchCustomers();
      fetchRooms();
      fetchCheckIns();
      fetchBills();
      fetchReports();
    }
  }, [token]);

  return (
    <ApiContext.Provider
      value={{
        user,
        token,
        bookings,
        customers,
        rooms,
        checkIns,
        bills,
        reports,
        loading,
        loginUser,
        registerUser,
        logoutUser,
        fetchBookings,
        createBooking,
        deleteBooking,
        fetchCustomers,
        createCustomer,
        deleteCustomer,
        fetchBills,
        createBill,
        deleteBill,
        fetchReports,
        createReport,
        deleteReport,
        fetchRooms,
        createRoom,
        updateRoom,
        deleteRoom,
        fetchCheckIns,
        createCheckIn,
        deleteCheckIn,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
};

export const useApi = () => useContext(ApiContext);
export default ApiContext;