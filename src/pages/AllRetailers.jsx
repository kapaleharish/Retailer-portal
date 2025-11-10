
"use client";

import { useState, useEffect } from "react";
import axios from "axios";

const AllRetailers = () => {
  const [retailers, setRetailers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);

  // 🟠 New States for Manager Assignment
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [selectedRetailer, setSelectedRetailer] = useState(null);
  const [managers, setManagers] = useState([]);
  const [selectedManager, setSelectedManager] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRetailers();
  }, []);

  const fetchRetailers = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URI}/api/get-all-retailer-data`,
        {
          headers: {
            authorization: localStorage.getItem("accessToken"),
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data && response.data.data) {
        setRetailers(response.data.data);
      }
    } catch (err) {
      console.error("Error fetching retailers:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // 🟠 Fetch all managers when dialog opens
  const fetchManagers = async () => {
    try {
      const response = await axios.get(
        "https://logicx.premierlam.com/api/get-all-managers-name-and-email",
        {
          headers: {
            authorization: localStorage.getItem("accessToken"),
          },
        }
      );
      if (response.data && response.data.data) {
        setManagers(response.data.data);
      }
    } catch (err) {
      console.error("Error fetching managers:", err);
    }
  };

  const handleAssignClick = (retailer) => {
    setSelectedRetailer(retailer);
    setIsAssignDialogOpen(true);
    fetchManagers();
  };

  // 🟠 Handle manager assignment
  const handleAssignManager = async (e) => {
    e.preventDefault();
    if (!selectedManager) {
      setError("Please select a manager.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");

      await axios.post(
        "https://logicx.premierlam.com/api/assign-manager-to-retailer",
        {
          retailer_email: selectedRetailer.email,
          manager_email: selectedManager,
        },
        {
          headers: {
            authorization: localStorage.getItem("accessToken"),
            "Content-Type": "application/json",
          },
        }
      );

      setIsAssignDialogOpen(false);
      setSelectedManager("");
      fetchRetailers();
    } catch (err) {
      console.error("Error assigning manager:", err);
      setError("Failed to assign manager. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(retailers.map((r) => r.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Retailers</h1>
            <p className="text-gray-500">All registered retailers</p>
          </div>
          <button
            onClick={() => (window.location.href = "/add-retailer")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Retailer
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 px-4 w-12">
                      <input
                        type="checkbox"
                        checked={selectedItems.length === retailers.length}
                        onChange={handleSelectAll}
                        className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                      />
                    </th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Name</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Company Name</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Email</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Phone no</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Category</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Created On</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Manager</th>

                    {/* 🟠 New Column */}
                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Assign Manager</th>

                    <th className="py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {retailers.map((r) => (
                    <tr key={r.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(r.id)}
                          onChange={() => handleSelectItem(r.id)}
                          className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                        />
                      </td>
                      <td className="py-4 px-4 text-sm">{r.full_name}</td>
                      <td className="py-4 px-4 text-sm">{r.company_name}</td>
                      <td className="py-4 px-4 text-sm">{r.email}</td>
                      <td className="py-4 px-4 text-sm">{r.phone_number}</td>
                      <td className="py-4 px-4 text-sm">{r.category}</td>
                      <td className="py-4 px-4 text-sm">{formatDate(r.created_at)}</td>
                      <td className="py-4 px-4 text-sm">{r.status}</td>
                      <td className="py-4 px-4 text-sm">{r["Manager Name"] || "-"}</td>

                      {/* 🟠 Assign Manager Button */}
                      <td className="py-4 px-4 w-40" >
                        <button
                          onClick={() => handleAssignClick(r)}
                          className="px-1 py-1 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-lg w-36"
                        >
                          Assign Manager
                        </button>
                      </td>

                      <td className="py-4 px-4 opacity-50 cursor-not-allowed">
                        <div className="flex items-center gap-2 text-gray-400">
                        <button disabled className="p-1 text-gray-400 hover:text-blue-600 transition-colors disabled">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg></button>
                            <button disabled className="p-1 text-gray-400 hover:text-blue-600 transition-colors disabled">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg></button>
                            <button disabled className="p-1 text-gray-400 hover:text-blue-600 transition-colors disabled">

                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* 🟠 Assign Manager Dialog */}
      {isAssignDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
              onClick={() => setIsAssignDialogOpen(false)}
            >
              ✖
            </button>

            <h2 className="text-lg font-semibold mb-4">
              Assign Manager to {selectedRetailer?.full_name}
            </h2>

            <form onSubmit={handleAssignManager} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Select Manager
                </label>
                <select
                  value={selectedManager}
                  onChange={(e) => setSelectedManager(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  required
                  disabled={isSubmitting}
                >
                  <option value="">-- Select Manager --</option>
                  {managers.map((m) => (
                    <option key={m.email} value={m.email}>
                      {m.email} ({m.full_name})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsAssignDialogOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg disabled:opacity-50"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Assigning..." : "Assign"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllRetailers;





// "use client";

// import { useState, useEffect } from "react";
// import axios from "axios";

// const AllRetailers = () => {
//   const [retailers, setRetailers] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [selectedItems, setSelectedItems] = useState([]);

//   // ✅ Added states for Assign Manager feature
//   const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
//   const [selectedRetailer, setSelectedRetailer] = useState(null);
//   const [selectedManager, setSelectedManager] = useState("");
//   const [managers, setManagers] = useState([]);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchRetailers();
//     fetchManagers(); // ✅ Fetch available managers for dropdown
//   }, []);

//   const fetchRetailers = async () => {
//     try {
//       setIsLoading(true);
//       const response = await axios.get(
//         `${process.env.REACT_APP_API_URI}/api/get-all-retailer-data`,
//         {
//           headers: {
//             authorization: localStorage.getItem("accessToken"),
//             "Content-Type": "application/json",
//           },
//         }
//       );
//       if (response.data && response.data.data) {
//         setRetailers(response.data.data);
//       }
//     } catch (err) {
//       console.error("Error fetching retailers:", err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ✅ New function to fetch managers
//   const fetchManagers = async () => {
//     try {
//       const res = await axios.get(`${process.env.REACT_APP_API_URI}/api/get-all-managers`, {
//         headers: {
//           authorization: localStorage.getItem("accessToken"),
//           "Content-Type": "application/json",
//         },
//       });
//       if (res.data?.data) setManagers(res.data.data);
//     } catch (err) {
//       console.error("Error fetching managers:", err);
//     }
//   };

//   // ✅ Handle Assign Manager button click
//   const handleAssignClick = (retailer) => {
//     setSelectedRetailer(retailer);
//     setSelectedManager("");
//     setIsAssignDialogOpen(true);
//   };

//   // ✅ Handle Assign Manager API call
//   const handleAssignManager = async (e) => {
//     e.preventDefault();
//     if (!selectedManager) {
//       setError("Please select a manager.");
//       return;
//     }
//     try {
//       setIsSubmitting(true);
//       await axios.post(
//         `${process.env.REACT_APP_API_URI}/api/assign-manager-to-retailer`,
//         {
//           retailer_email: selectedRetailer.email,
//           manager_email: selectedManager,
//         },
//         {
//           headers: {
//             authorization: localStorage.getItem("accessToken"),
//             "Content-Type": "application/json",
//           },
//         }
//       );
//       setIsAssignDialogOpen(false);
//       fetchRetailers(); // refresh data
//     } catch (err) {
//       console.error("Error assigning manager:", err);
//       setError("Failed to assign manager.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleSelectAll = (e) => {
//     if (e.target.checked) {
//       setSelectedItems(retailers.map((r) => r.id));
//     } else {
//       setSelectedItems([]);
//     }
//   };

//   const handleSelectItem = (id) => {
//     setSelectedItems((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-2">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-start mb-6">
//           <div>
//             <h1 className="text-2xl font-semibold text-gray-900 mb-1">
//               Retailers
//             </h1>
//             <p className="text-gray-500">All registered retailers</p>
//           </div>
//           <button
//             onClick={() => (window.location.href = "/add-retailer")}
//             className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
//           >
//             <svg
//               className="w-4 h-4"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M12 4v16m8-8H4"
//               />
//             </svg>
//             Add Retailer
//           </button>
//         </div>

//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//           <div className="overflow-x-auto">
//             {isLoading ? (
//               <div className="flex justify-center items-center py-8">
//                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
//               </div>
//             ) : (
//               <table className="w-full">
//                 <thead>
//                   <tr className="border-b border-gray-200">
//                     <th className="py-3 px-4 w-12">
//                       <input
//                         type="checkbox"
//                         checked={selectedItems.length === retailers.length}
//                         onChange={handleSelectAll}
//                         className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
//                       />
//                     </th>
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">Name</th>
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">Company</th>
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">Email</th>
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">Phone</th>
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">Category</th>
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">Created</th>
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">Status</th>
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">Manager</th>

//                     {/* ✅ New Column */}
//                     <th className="py-3 px-4 text-sm font-medium text-gray-600">
//                       Assign Manager
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {retailers.map((r) => (
//                     <tr key={r.id} className="border-b hover:bg-gray-50">
//                       <td className="py-3 px-4">
//                         <input
//                           type="checkbox"
//                           checked={selectedItems.includes(r.id)}
//                           onChange={() => handleSelectItem(r.id)}
//                           className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
//                         />
//                       </td>
//                       <td className="py-3 px-4">{r.full_name}</td>
//                       <td className="py-3 px-4">{r.company_name}</td>
//                       <td className="py-3 px-4">{r.email}</td>
//                       <td className="py-3 px-4">{r.phone_number}</td>
//                       <td className="py-3 px-4">{r.category}</td>
//                       <td className="py-3 px-4 text-gray-600">{formatDate(r.created_at)}</td>
//                       <td className="py-3 px-4">{r.status}</td>
//                       <td className="py-3 px-4">{r["Manager Name"] || "-"}</td>

//                       {/* ✅ New button for Assign Manager */}
//                       <td className="py-3 px-4">
//                         <button
//                           onClick={() => handleAssignClick(r)}
//                           className="bg-sky-500 hover:bg-sky-600 text-white text-sm px-3 py-1 rounded-lg"
//                         >
//                           Assign Manager
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* ✅ Assign Manager Dialog */}
//       {isAssignDialogOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
//           <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
//             <button
//               className="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
//               onClick={() => setIsAssignDialogOpen(false)}
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>

//             <h2 className="text-lg font-semibold mb-4">Assign Manager</h2>
//             <form onSubmit={handleAssignManager} className="space-y-4">
//               {error && (
//                 <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
//                   <p className="text-sm text-red-600">{error}</p>
//                 </div>
//               )}

//               <div className="space-y-1">
//                 <label className="block text-sm font-medium text-gray-700">
//                   Select Manager
//                 </label>
//                 <select
//                   value={selectedManager}
//                   onChange={(e) => setSelectedManager(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                   required
//                   disabled={isSubmitting}
//                 >
//                   <option value="">Select a manager</option>
//                   {managers.map((m) => (
//                     <option key={m.id} value={m.email}>
//                       {m.full_name} ({m.email})
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="flex justify-end gap-3 mt-6">
//                 <button
//                   type="button"
//                   onClick={() => setIsAssignDialogOpen(false)}
//                   className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
//                   disabled={isSubmitting}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg disabled:opacity-50"
//                   disabled={isSubmitting}
//                 >
//                   {isSubmitting ? "Assigning..." : "Assign"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllRetailers;









// "use client";

// import { useState, useEffect } from "react";
// import axios from "axios";

// const AllRetailers = () => {
//   const [retailers, setRetailers] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [selectedItems, setSelectedItems] = useState([]);

//   useEffect(() => {
//     fetchRetailers();
//   }, []);

//   const fetchRetailers = async () => {
//     try {
//       setIsLoading(true);
//       const response = await axios.get(
//         `${process.env.REACT_APP_API_URI}/api/get-all-retailer-data`,
//         {
//           headers: {
//             authorization: localStorage.getItem("accessToken"),
//             "Content-Type": "application/json",
//           },
//         }
//       );
//       if (response.data && response.data.data) {
//         setRetailers(response.data.data);
//       }
//     } catch (err) {
//       console.error("Error fetching retailers:", err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSelectAll = (e) => {
//     if (e.target.checked) {
//       setSelectedItems(retailers.map((r) => r.id));
//     } else {
//       setSelectedItems([]);
//     }
//   };

//   const handleSelectItem = (id) => {
//     setSelectedItems((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-2">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-start mb-6">
//           <div>
//             <h1 className="text-2xl font-semibold text-gray-900 mb-1">
//               Retailers
//             </h1>
//             <p className="text-gray-500">All registered retailers</p>
//           </div>
//           <button
//           onClick={() => window.location.href = '/add-retailer' }
         
//           className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
//           >
//             <svg
//               className="w-4 h-4"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M12 4v16m8-8H4"
//               />
//             </svg>
//             Add Retailer
//           </button>
//         </div>

//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//           <div className="overflow-x-auto">
//             {isLoading ? (
//               <div className="flex justify-center items-center py-8">
//                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
//               </div>
//             ) : (
//               <table className="w-full">
//                 <thead>
//                   <tr className="border-b border-gray-200">
//                     <th className="text-left py-3 px-4 w-12">
//                       <input
//                         type="checkbox"
//                         checked={selectedItems.length === retailers.length}
//                         onChange={handleSelectAll}
//                         className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
//                       />
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Name
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Company Name
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Email
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Phone no
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Category
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Created On
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Status
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Manager
//                     </th>
//                     <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {retailers.map((r) => (
//                     <tr
//                       key={r.id}
//                       className="border-b border-gray-100 hover:bg-gray-50"
//                     >
//                       <td className="py-4 px-4">
//                         <input
//                           type="checkbox"
//                           checked={selectedItems.includes(r.id)}
//                           onChange={() => handleSelectItem(r.id)}
//                           className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
//                         />
//                       </td>
//                       <td className="py-4 px-4 text-sm text-gray-900">
//                         {r.full_name}
//                       </td>
//                       <td className="py-4 px-4 text-sm text-gray-900">
//                         {r.company_name}
//                       </td>
//                       <td className="py-4 px-4 text-sm text-gray-900">
//                         {r.email}
//                       </td>
//                       <td className="py-4 px-4 text-sm text-gray-900">
//                         {r.phone_number}
//                       </td>
//                       <td className="py-4 px-4 text-sm text-gray-900">
//                         {r.category}
//                       </td>
                      
//                       <td className="py-4 px-4 text-sm text-gray-600">
//                         {formatDate(r.created_at)}
//                       </td>
//                       <td className="py-4 px-4 text-sm text-gray-900">
//                         {r.status}
//                       </td>
//                       <td className="py-4 px-4 text-sm text-gray-900">
//                         {r["Manager Name"]}
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="flex items-center gap-2 opacity-50 cursor-not-allowed">
//                           <button disabled className="p-1 text-gray-400">
//                             <svg
//                               className="w-4 h-4"
//                               fill="none"
//                               stroke="currentColor"
//                               viewBox="0 0 24 24"
//                             >
//                               <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 strokeWidth={2}
//                                 d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                               />
//                               <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 strokeWidth={2}
//                                 d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                               />
//                             </svg>
//                           </button>
//                           <button disabled className="p-1 text-gray-400">
//                             <svg
//                               className="w-4 h-4"
//                               fill="none"
//                               stroke="currentColor"
//                               viewBox="0 0 24 24"
//                             >
//                               <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 strokeWidth={2}
//                                 d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
//                               />
//                             </svg>
//                           </button>
//                           <button disabled className="p-1 text-gray-400">
//                             <svg
//                               className="w-4 h-4"
//                               fill="none"
//                               stroke="currentColor"
//                               viewBox="0 0 24 24"
//                             >
//                               <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 strokeWidth={2}
//                                 d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
//                               />
//                             </svg>
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AllRetailers;
