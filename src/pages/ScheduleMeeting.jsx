"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";

const ScheduleMeeting = () => {
  const [meetingInfo, setMeetingInfo] = useState({
    meeting_mode: "",
    retailer_email: "",
    vendor_email: "",
    meeting_link: "",
    meeting_date: "",
    meeting_time: "",
    manager_email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [retailers, setRetailers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [managers, setManagers] = useState([]);

  const [userRole, setUserRole] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const storedUser = localStorage.getItem("userData");
    const parsedUser = storedUser ? JSON.parse(storedUser) : {};
    const role = parsedUser.role || "retailer";
    const companyEmail = parsedUser.companyEmail || "";

    setUserRole(role);
    setUserEmail(companyEmail);

    const fetchData = async () => {
      try {
        // Retailer API depends on role
        const retailerUrl =
          role === "manager"
            ? "https://logicx.premierlam.com/api/get-all-retailer-data-for-manager"
            : "https://logicx.premierlam.com/api/get-all-retailer-data";

        const [retRes, manRes, venRes] = await Promise.all([
          axios.get(retailerUrl, { headers: { authorization: token } }),
          axios.get("https://logicx.premierlam.com/api/get-all-managers-name-and-email", {
            headers: { authorization: token },
          }),
          axios.get("https://logicx.premierlam.com/api/get-all-vendors-data", {
            headers: { authorization: token },
          }),
        ]);

        // Retailers
        setRetailers(
          (retRes.data.data || []).map((r) => ({
            value: r.email,
            label: `${r.email} (${r["Manager Name"] || "N/A"})`,
          }))
        );

        // Managers
        const allManagers =
          (manRes.data.data || []).map((m) => ({
            value: m.email,
            label: `${m.email} (${m.full_name})`,
          })) || [];
        setManagers(allManagers);

        // Vendors
        setVendors(
          (venRes.data.data || []).map((v) => ({
            value: v.email,
            label: `${v.email} (${v.company_name})`,
          }))
        );

        // ✅ Auto-set manager email if role is manager
        if (role === "manager" && companyEmail) {
          setMeetingInfo((prev) => ({ ...prev, manager_email: companyEmail }));
        }
      } catch (err) {
        console.error("Error fetching dropdown data:", err);
      }
    };

    fetchData();
  }, []);

  const handleSelectChange = (selectedOption, { name }) => {
    setMeetingInfo((prev) => ({ ...prev, [name]: selectedOption?.value || "" }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMeetingInfo((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "meeting_mode" && value === "offline" ? { meeting_link: "NA" } : {}),
    }));
  };

  const handleDateChange = (e) => {
    const date = new Date(e.target.value);
    const formattedDate = date
      ? `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(
          2,
          "0"
        )}-${date.getFullYear()}`
      : "";
    setMeetingInfo((prev) => ({ ...prev, meeting_date: formattedDate }));
  };

  const handleTimeChange = (type, value) => {
    const [hrs, mins] = meetingInfo.meeting_time.split(":");
    const newTime =
      type === "hour" ? `${value}:${mins || "00"}` : `${hrs || "00"}:${value}`;
    setMeetingInfo((prev) => ({ ...prev, meeting_time: newTime }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.post(
        "https://logicx.premierlam.com/api/add-meetings",
        meetingInfo,
        {
          headers: { authorization: token, "Content-Type": "application/json" },
        }
      );

      if (response.data) {
        setSuccess(true);
        setMeetingInfo({
          meeting_mode: "",
          retailer_email: "",
          vendor_email: "",
          meeting_link: "",
          meeting_date: "",
          meeting_time: "",
          manager_email: userRole === "manager" ? userEmail : "",
        });
      }
    } catch (err) {
      console.error("Error scheduling meeting:", err);
      setError(err.response?.data?.message || "Failed to schedule meeting. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Schedule Meeting</h1>
            <p className="text-gray-500">Create a new meeting</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-600">
              Meeting scheduled successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Meeting Mode */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meeting Mode
                </label>
                <select
                  name="meeting_mode"
                  value={meetingInfo.meeting_mode}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                >
                  <option value="">Select meeting mode</option>
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                </select>
              </div>

              {/* Meeting Link */}
              {meetingInfo.meeting_mode === "online" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meeting Link
                  </label>
                  <input
                    type="text"
                    name="meeting_link"
                    value={meetingInfo.meeting_link}
                    onChange={handleInputChange}
                    placeholder="Enter meeting link"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  />
                </div>
              )}

              {/* Retailer Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Retailer (Email - Manager)
                </label>
                <Select
                  name="retailer_email"
                  options={retailers}
                  value={
                    retailers.find((r) => r.value === meetingInfo.retailer_email) || null
                  }
                  onChange={handleSelectChange}
                  placeholder="Select or search retailer..."
                  isSearchable
                  required
                />
              </div>

              {/* Vendor Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vendor (Email - Company)
                </label>
                <Select
                  name="vendor_email"
                  options={vendors}
                  value={vendors.find((v) => v.value === meetingInfo.vendor_email) || null}
                  onChange={handleSelectChange}
                  placeholder="Select or search vendor..."
                  isSearchable
                  required
                />
              </div>

              {/* Manager Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Manager (Email - Name)
                </label>
                {userRole === "manager" ? (
                  <input
                    type="text"
                    value={userEmail}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
                  />
                ) : (
                  <Select
                    name="manager_email"
                    options={managers}
                    value={
                      managers.find((m) => m.value === meetingInfo.manager_email) || null
                    }
                    onChange={handleSelectChange}
                    placeholder="Select or search manager..."
                    isSearchable
                    required
                  />
                )}
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meeting Date
                </label>
                <input
                  type="date"
                  onChange={handleDateChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meeting Time
                </label>
                <div className="flex gap-2">
                  <select
                    onChange={(e) => handleTimeChange("hour", e.target.value)}
                    className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    required
                  >
                    <option value="">HH</option>
                    {[...Array(24).keys()].map((h) => (
                      <option key={h} value={String(h).padStart(2, "0")}>
                        {String(h).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  <select
                    onChange={(e) => handleTimeChange("minute", e.target.value)}
                    className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    required
                  >
                    <option value="">MM</option>
                    {[...Array(60).keys()].map((m) => (
                      <option key={m} value={String(m).padStart(2, "0")}>
                        {String(m).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => (window.location.href = "/all-meetings")}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2 rounded-lg text-white transition-colors ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600"
                }`}
              >
                {isSubmitting ? "Scheduling..." : "Schedule Meeting"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ScheduleMeeting;
