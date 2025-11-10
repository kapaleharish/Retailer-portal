"use client";

import { useState, useEffect } from "react";
import axios from "axios";

const AllAdminMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        "https://logicx.premierlam.com/api/get-all-the-meeting-for-admin",
        {
          headers: {
            authorization: localStorage.getItem("accessToken"),
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data && response.data.data) {
        const sorted = [...response.data.data].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );

        setMeetings(
          sorted.map((m) => ({
            ...m,
            get_meeting_status: m.get_meeting_status || "scheduled",
          }))
        );
      }
    } catch (err) {
      console.error("Error fetching meetings:", err);
      setError("Failed to fetch meetings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (meeting_id, newStatus) => {
    try {
      await axios.post(
        "https://logicx.premierlam.com/api/update-meeting-status",
        { meeting_id, get_meeting_status: newStatus },
        {
          headers: {
            authorization: localStorage.getItem("accessToken"),
            "Content-Type": "application/json",
          },
        }
      );

      // ✅ Re-fetch from backend to ensure updated data
      await fetchMeetings();
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">
              All Meetings (Admin)
            </h1>
            <p className="text-gray-500">Manage all scheduled meetings</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
              </div>
            ) : error ? (
              <p className="text-center text-red-500">{error}</p>
            ) : meetings.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No meetings found</p>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Mode</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Retailer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Vendor</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Manager</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Time</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Meeting Link</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {meetings.map((m) => (
                    <tr key={m.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900 capitalize">
                        {m.meeting_mode || "offline"}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{m.retailer_name}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{m.vendor_name}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{m.manager_name}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{m.meeting_date}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{m.meeting_time}</td>
                      <td className="py-3 px-4 text-sm text-blue-600">
                        {m.meeting_link === "NA" ? (
                          <span className="text-gray-500">N/A</span>
                        ) : (
                          <a
                            href={m.meeting_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline"
                          >
                            {m.meeting_link}
                          </a>
                        )}
                      </td>
                      <td
                        className={`py-3 px-4 text-sm font-medium ${
                          m.get_meeting_status === "completed"
                            ? "text-green-600"
                            : "text-yellow-600"
                        }`}
                      >{
                        m.meeting_status
                      }
                        {/* {m.get_meeting_status.charAt(0).toUpperCase() +
                          m.get_meeting_status.slice(1)} */}
                      </td>
                      <td className="py-3 px-4">
                        {m.meeting_status === "scheduled" ? (
                          <button
                            onClick={() =>
                              handleStatusUpdate(m.id, "completed")
                            }
                            className="px-3 py-1 bg-green-500 text-white rounded-md text-sm hover:bg-green-600 transition-colors"
                          >
                            Mark as Completed
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              handleStatusUpdate(m.id, "scheduled")
                            }
                            className="px-3 py-1 bg-yellow-500 text-white rounded-md text-sm hover:bg-yellow-600 transition-colors"
                          >
                            Mark as scheduled
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllAdminMeetings;
