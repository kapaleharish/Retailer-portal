"use client"
import { useState } from "react"
import axios from "axios"

const AddVendor = () => {
  // 🟠 Changed state fields to match vendor data
  const [vendorInfo, setVendorInfo] = useState({
    full_name: "",
    company_name: "",
    email: "",
    phone_number: "",
    category: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  // 🟠 Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setVendorInfo(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // 🟠 Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setSuccess(false)

    try {
        const token = localStorage.getItem("accessToken")
      const response = await axios.post(
        "https://logicx.premierlam.com/api/add-vendors",
        vendorInfo,
        {
          headers: {
             authorization: token,
            "Content-Type": "application/json"
          }
        }
      )

      if (response.data) {
        setSuccess(true)
        setVendorInfo({
          full_name: "",
          company_name: "",
          email: "",
          phone_number: "",
          category: ""
        })
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add vendor")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Add Vendor</h1>
            <p className="text-gray-500">Create a new Vendor</p>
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
              Vendor added successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={vendorInfo.full_name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Enter full name"

                />
              </div>

              {/* Company Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company_name"
                  value={vendorInfo.company_name}
                  onChange={handleInputChange}
                  required
                   placeholder="Enter Company Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={vendorInfo.email}
                  onChange={handleInputChange}
                  required
                   placeholder="Enter email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone_number"
                  value={vendorInfo.phone_number}
                  onChange={handleInputChange}
                  required
                   placeholder="Enter phone number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  value={vendorInfo.category}
                  onChange={handleInputChange}
                  required
                   placeholder="Enter Category"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => window.location.href = '/all-vendors'}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2 rounded-lg text-white transition-colors 
                  ${isSubmitting 
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600"
                  }`}
              >
                {isSubmitting ? "Adding..." : "Add Vendor"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddVendor
