"use client"
import { useState } from "react"
import axios from "axios"

const AddRetailer = () => {
  const [retailerInfo, setRetailerInfo] = useState({
    full_name: "",
    company_name: "",
    email: "",
    phone_number: "",
    category: "",
    other_category: "",
    password: "",
    confirm_password: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const [passwordMatchError, setPasswordMatchError] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setRetailerInfo((prev) => ({
      ...prev,
      [name]: value
    }))
    if (name === "confirm_password" || name === "password") {
      setPasswordMatchError(
        name === "confirm_password"
          ? value !== retailerInfo.password
          : retailerInfo.confirm_password !== value
      )
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setSuccess(false)

    if (retailerInfo.password !== retailerInfo.confirm_password) {
      setError("Password and Confirm Password do not match.")
      setIsSubmitting(false)
      return
    }

    try {
      const token = localStorage.getItem("accessToken")

      const finalCategory =
        retailerInfo.category === "Others"
          ? retailerInfo.other_category
          : retailerInfo.category

      const response = await axios.post(
        "https://logicx.premierlam.com/api/add-retailer",
        { ...retailerInfo, category: finalCategory },
        {
          headers: {
            authorization: token,
            "Content-Type": "application/json"
          }
        }
      )

      if (response.data) {
        setSuccess(true)
        setRetailerInfo({
          full_name: "",
          company_name: "",
          email: "",
          phone_number: "",
          category: "",
          other_category: "",
          password: "",
          confirm_password: ""
        })
      }
    } catch (err) {
      console.error("Error adding retailer:", err)
      setError(err.response?.data?.message || "Failed to add retailer. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const categories = [
    "Plain Gold Jewellery",
    "Silver Jewellery",
    "Platinum Jewellery",
    "Polki Jewellery",
    "Diamond Jewellery",
    "Temple Jewellery",
    "Antique Jewellery",
    "Kundan Jewellery",
    "Gemstone Jewellery",
    "Jadtar Jewellery",
    "Contemporary / Modern Jewellery",
    "Bridal Jewellery",
    "Customised / Handmade Jewellery",
    "Others"
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Add Retailer</h1>
            <p className="text-gray-500">Create a new Retailer</p>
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
              Retailer added successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  value={retailerInfo.full_name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                <input
                  type="text"
                  name="company_name"
                  value={retailerInfo.company_name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Enter company name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={retailerInfo.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="text"
                  name="phone_number"
                  value={retailerInfo.phone_number}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  name="category"
                  value={retailerInfo.category}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                >
                  <option value="">Select your product category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* ✅ Show "Specify Category" when Others is selected */}
              {retailerInfo.category === "Others" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specify Category
                  </label>
                  <input
                    type="text"
                    name="other_category"
                    value={retailerInfo.other_category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    placeholder="Enter specific category"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={retailerInfo.password}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Enter password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirm_password"
                  value={retailerInfo.confirm_password}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Confirm password"
                />
              </div>
            </div>

            {passwordMatchError && (
              <p className="text-red-500 text-sm mt-0">Passwords do not match</p>
            )}

            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => (window.location.href = "/all-retailers")}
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
                {isSubmitting ? "Adding..." : "Add Retailer"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddRetailer






// "use client"
// import { useState } from "react"
// import axios from "axios"

// const AddRetailer = () => {
//   const [retailerInfo, setRetailerInfo] = useState({
//     full_name: "",
//     company_name: "",
//     email: "",
//     phone_number: "",
//     category: "",
//     password: "",
//     confirm_password: ""
//   })

//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState(null)
//   const [success, setSuccess] = useState(false)
//   const [passwordMatchError, setPasswordMatchError] = useState(false);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target
//     setRetailerInfo((prev) => ({
//       ...prev,
//       [name]: value
//     }))
//     // if (error) setError("");
//     if (name === "confirm_password" || name === "password") {
//         setPasswordMatchError(
//           name === "confirm_password"
//             ? value !== retailerInfo.password
//             : retailerInfo.confirm_password !== value
//         );
//       }
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setIsSubmitting(true)
//     setError(null)
//     setSuccess(false)

//     if (retailerInfo.password !== retailerInfo.confirm_password) {
//         setError("Password and Confirm Password do not match.")
//         return
//       }

//     try {
//       const token = localStorage.getItem("accessToken")

//       const response = await axios.post(
//         "https://logicx.premierlam.com/api/add-retailer",
//         retailerInfo,
//         {
//           headers: {
//             authorization: token,
//             "Content-Type": "application/json"
//           }
//         }
//       )

//       if (response.data) {
//         setSuccess(true)
//         setRetailerInfo({
//           full_name: "",
//           company_name: "",
//           email: "",
//           phone_number: "",
//           category: "",
//           password: "",
//           confirm_password: ""
//         })
//       }
//     } catch (err) {
//       console.error("Error adding retailer:", err)
//       setError(err.response?.data?.message || "Failed to add retailer. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   const categories = [
//     "Plain Gold Jewellery",
//     "Silver Jewellery",
//     "Platinum Jewellery",
//     "Polki Jewellery",
//     "Diamond Jewellery",
//     "Temple Jewellery",
//     "Antique Jewellery",
//     "Kundan Jewellery",
//     "Gemstone Jewellery",
//     "Jadtar Jewellery",
//     "Contemporary / Modern Jewellery",
//     "Bridal Jewellery",
//     "Customised / Handmade Jewellery"
//   ]

//   return (
//     <div className="min-h-screen bg-gray-50 p-2">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-start mb-6">
//           <div>
//             <h1 className="text-2xl font-semibold text-gray-900 mb-1">Add Retailer</h1>
//             <p className="text-gray-500">Create a new Retailer</p>
//           </div>
//         </div>

//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//           {error && (
//             <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
//               {error}
//             </div>
//           )}
//           {success && (
//             <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-600">
//               Retailer added successfully!
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   name="full_name"
//                   value={retailerInfo.full_name}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                   placeholder="Enter full name"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Company Name
//                 </label>
//                 <input
//                   type="text"
//                   name="company_name"
//                   value={retailerInfo.company_name}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                   placeholder="Enter company name"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={retailerInfo.email}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                   placeholder="Enter email"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Phone Number
//                 </label>
//                 <input
//                   type="text"
//                   name="phone_number"
//                   value={retailerInfo.phone_number}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                   placeholder="Enter phone number"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Category
//                 </label>
//                 <select
//                   name="category"
//                   value={retailerInfo.category}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                 >
//                   <option value="">Select your product category</option>
//                   {categories.map((cat) => (
//                     <option key={cat} value={cat}>
//                       {cat}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   name="password"
//                   value={retailerInfo.password}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                   placeholder="Enter password"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Confirm Password
//                 </label>
//                 <input
//                   type="password"
//                   name="confirm_password"
//                   value={retailerInfo.confirm_password}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                   placeholder="Confirm password"
//                 />
//               </div>
//             </div>
//             {passwordMatchError &&
//                       <p className="text-red-500 text-sm mt-0">Passwords do not match</p>
//                     }

//             <div className="flex justify-end gap-4">
//               <button
//                 type="button"
//                 onClick={() => (window.location.href = "/all-retailers")}
//                 className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className={`px-6 py-2 rounded-lg text-white transition-colors ${
//                   isSubmitting
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : "bg-orange-500 hover:bg-orange-600"
//                 }`}
//               >
//                 {isSubmitting ? "Adding..." : "Add Retailer"}
//               </button>
//               {/* // 🟩 added */}
              
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AddRetailer
