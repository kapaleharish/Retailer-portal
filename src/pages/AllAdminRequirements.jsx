"use client"

import { useState, useEffect } from "react"
import axios from "axios"

const AllAdminRequirements = () => {
  const [requirements, setRequirements] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchRequirements()
  }, [])

  // const fetchRequirements = async () => {
  //   try {
  //     setIsLoading(true)
  //     const response = await axios.get(
  //       "https://logicx.premierlam.com/api/get-all-retailer-requirement-for-admin",
  //       {
  //         headers: {
  //            'authorization': localStorage.getItem("accessToken"),
  //           'Content-Type': 'application/json'
  //         }
  //       }
  //     )
  //     if (response.data && response.data.data) {
  //       setRequirements(response.data.data)
  //     }
  //   } catch (err) {
  //     console.error("Error fetching requirements:", err)
  //     setError("Failed to fetch requirements")
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }

  const fetchRequirements = async () => {
  try {
    setIsLoading(true);
    const response = await axios.get(
      "https://logicx.premierlam.com/api/get-all-retailer-requirement-for-admin",
      {
        headers: {
          authorization: localStorage.getItem("accessToken"),
          "Content-Type": "application/json",
        },
      }
    );

    if (response.data && response.data.data) {
      const requirementsWithNames = await Promise.all(
        response.data.data.map(async (req) => {
          try {
            const nameRes = await axios.post(
              "https://logicx.premierlam.com/api/get-the-managers-name-and-retailer-name",
              {
                manager_id: req.manager_id,
                retailer_id: req.retailer_id,
              },
              {
                headers: {
                  authorization: localStorage.getItem("accessToken"),
                  "Content-Type": "application/json",
                },
              }
            );
            return {
              ...req,
              manager_name: nameRes.data.manager_name  || "Manager to be assigned",
              retailer_name: nameRes.data.retailer_name,
            };
          } catch {
            return { ...req, manager_name: "-", retailer_name: "-" };
          }
        })
      );

      setRequirements(requirementsWithNames);
    }
  } catch (err) {
    console.error("Error fetching requirements:", err);
    setError("Failed to fetch requirements");
  } finally {
    setIsLoading(false);
  }
};


  const filteredData = requirements.filter((item) =>
    item.v_requirements?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const [selectedImage, setSelectedImage] = useState(null) // ✅ New state
  const [showModal, setShowModal] = useState(false)
   const handleImageClick = (imgUrl) => {
    setSelectedImage(imgUrl)
    setShowModal(true)
  }
  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">
              All Retailer Requirements
            </h1>
            <p className="text-gray-500">Manage retailer requirements</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="relative">
              <svg
                className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search by requirement"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none w-64"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
              </div>
            ) : error ? (
              <p className="text-center text-red-500">{error}</p>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Image</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Requirement</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Created At</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Submitted by</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Assigned Manager</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((req, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">
                        <img
                          src={req.images}
                          alt="Requirement"
                           onClick={()=>handleImageClick(req.images)}
                          className="w-16 h-16 object-cover rounded-md border"
                        />
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{req.v_requirements}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {new Date(req.created_at).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{req.retailer_name}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{req.manager_name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50"
        >
          <img
            src={selectedImage}
            alt="Enlarged"
            className="max-w-3xl max-h-[90vh] rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>
  )
}

export default AllAdminRequirements
