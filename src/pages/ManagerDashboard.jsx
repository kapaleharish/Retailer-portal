"use client"

import { useState, useEffect } from "react"
import axios from "axios"

const ManagerDashboard = () => {
  const [requirements, setRequirements] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchRequirements()
  }, [])

  const fetchRequirements = async () => {
    try {
      setIsLoading(true)
      const response = await axios.get(
        "https://logicx.premierlam.com/api/get-all-retailer-requirement-for-manager",
        {
          headers: {
            authorization: localStorage.getItem("accessToken"),
            "Content-Type": "application/json",
          },
        }
      )

      if (response.data && response.data.data) {
        const sorted = [...response.data.data].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        )
        setRequirements(sorted.slice(0, 5)) // ✅ Show only latest 5
      }
    } catch (err) {
      console.error("Error fetching manager requirements:", err)
      setError("Failed to fetch manager requirements")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">
              Latest Requirements (Manager)
            </h1>
            <p className="text-gray-500">Recently added retailer requirements</p>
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
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Image</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Requirement</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Created At</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Retailer ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Manager ID</th>
                  </tr>
                </thead>
                <tbody>
                  {requirements.map((req, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">
                        <img
                          src={req.images}
                          alt="Requirement"
                          className="w-16 h-16 object-cover rounded-md border"
                        />
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{req.v_requirements}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {new Date(req.created_at).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{req.retailer_id}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{req.manager_id}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManagerDashboard
