import React, { useState, useEffect } from "react";
import { useApi as useApiContext } from "../context/api.context.jsx";

const ReportsManagement = () => {
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    reportTitle: "",
    category: "Finance",
    date: "",
    summary: "",
  });

  const {
    reports = [],
    fetchReports,
    createReport,
    deleteReport,
    bills = [],
    bookings = [],
    customers = [],
    fetchBills,
    fetchBookings,
    fetchCustomers,
  } = useApiContext();

  useEffect(() => {
    if (fetchReports) fetchReports();
    if (fetchBills) fetchBills();
    if (fetchBookings) fetchBookings();
    if (fetchCustomers) fetchCustomers();
  }, []);

  const totalRevenue = bills.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
  const totalBookings = bookings.length;
  const activeCustomers = customers.length;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createReport(formData);
      setShowModal(false);
      setFormData({
        reportTitle: "",
        category: "Finance",
        date: "",
        summary: "",
      });
      if (fetchReports) fetchReports();
    } catch (error) {
      console.error("Report Creation Failed:", error);
      alert(error.message || "Cillad ayaa ka dhacday abuurista warbixinta.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this information?")) {
      try {
        await deleteReport(id);
        if (fetchReports) fetchReports();
      } catch (error) {
        alert("Cillad ayaa ka dhacday tirista.");
      }
    }
  };

  return (
    <div className="p-8 text-white bg-[#0f172a] min-h-screen">
      
       {/* Header-ka oo ay ku wada jiraan cinwaanka iyo Badhanka Add Report */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-slate-400 text-sm mt-1">information and movements of hotel</p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-full font-medium transition shadow-lg shadow-purple-600/20 flex items-center gap-2"
        >
          <span>+ Add Report</span>
        </button>
      </div>

      {/* Kaararka Sare (Statistics Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
          <p className="text-slate-400 text-sm font-medium">Total Revenue</p>
          <h3 className="text-3xl font-extrabold text-emerald-400 mt-2">${totalRevenue.toLocaleString()}</h3>
        </div>
        <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
          <p className="text-slate-400 text-sm font-medium">Total Bookings</p>
          <h3 className="text-3xl font-extrabold text-purple-400 mt-2">{totalBookings}</h3>
        </div>
        <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
          <p className="text-slate-400 text-sm font-medium">Active Customers</p>
          <h3 className="text-3xl font-extrabold text-cyan-400 mt-2">{activeCustomers}</h3>
        </div>
      </div>

      {/* Miiska Warbixinnada (Reports Table) */}
      <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
        {reports && reports.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 text-slate-400 text-sm">
                  <th className="pb-4 font-semibold">Report Title</th>
                  <th className="pb-4 font-semibold">Category</th>
                  <th className="pb-4 font-semibold">Date</th>
                  <th className="pb-4 font-semibold">Total / Summary</th>
                  <th className="pb-4 font-semibold text-center">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {reports.map((item) => {
                  const reportId = item._id || item.id;
                  return (
                    <tr key={reportId} className="hover:bg-slate-800/40 transition">
                      <td className="py-4 font-medium text-slate-200">{item.reportTitle || "N/A"}</td>
                      <td className="py-4 text-purple-400 font-medium">{item.category || "Finance"}</td>
                      <td className="py-4 text-slate-300">{item.date ? item.date.substring(0, 10) : "N/A"}</td>
                      <td className="py-4 text-slate-300 font-semibold">{item.summary || "$0"}</td>
                      <td className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleDelete(reportId)}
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
          <div className="text-center py-12 text-slate-400">Ma jiraan wax warbixin ah oo la diwaan geliyey.</div>
        )}
      </div>

      {/* Modal-ka lagu darayo Report-ka cusub */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4 overflow-y-auto">
          <div className="bg-[#1e293b] border border-slate-700/80 rounded-2xl w-full max-w-md p-6 shadow-2xl my-8">
            <h2 className="text-xl font-bold text-white mb-4">Add New Report</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Report Title</label>
                <input
                  type="text"
                  name="reportTitle"
                  placeholder=""
                  value={formData.reportTitle}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                >
                  <option value="Finance">Finance</option>
                  <option value="Bookings">Bookings</option>
                  <option value="Service">Service</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Total / Summary</label>
                <input
                  type="text"
                  name="summary"
                  placeholder=""
                  value={formData.summary}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-2.5 text-slate-200 text-sm focus:outline-none focus:border-purple-500"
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
                  {loading ? "Saving..." : "Save Report"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsManagement;