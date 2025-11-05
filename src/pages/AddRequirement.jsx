"use client";

import { useRef, useState } from "react";
import axios from "axios";

const AddRequirement = () => {
  const [requirement, setRequirement] = useState("");
  const [image, setImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null); // 🟩 added ref for clearing file input

  const handleRemoveImage = () => { // 🟩 new function to manually remove file
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!requirement.trim()) {
      setError("Please enter requirement.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      setSuccess(false);
      const token = localStorage.getItem("accessToken")
      const formData = new FormData();
      formData.append("v_requirements", requirement);
      const userData = JSON.parse(localStorage.getItem("user"));
      const retailerEmail = userData?.email || userData?.user_metadata?.email || "";
      formData.append("retailer_email", retailerEmail);
      if (image) formData.append("image", image);

      const response = await axios.post(
        "https://logicx.premierlam.com/api/retailer-requirement",
        formData,
        {
          headers: {
            authorization: token, // ✅ no Bearer
           "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data) {
        setSuccess(true);
        setRequirement("");
        setImage(null);
        if (fileInputRef.current) fileInputRef.current.value = ""; // 🟩 clear file input after success
        console.log("add req" + response.data);
        console.log("add req"+response.data)
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add requirement");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-700">
              Add Requirement
            </h1>
            <p className="text-gray-500">Create new Requirement</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}
        {success && (
          <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-600">
              Requirement added successfully!
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 overflow-hidden">
            <div className="flex justify-between items-center p-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-700">
                  Requirement
                </h2>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Requirement Textarea */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Requirement Details
                  </label>
                  <textarea
                    name="requirement"
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    disabled={isSubmitting}
                  ></textarea>
                </div>

                {/* Image Upload */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upload Image (optional)
                  </label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    className="w-full border border-gray-300 rounded-md p-2"
                    disabled={isSubmitting}
                  />
                   {image && (
                    <div className="flex items-center justify-between mt-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-md px-3 py-1">
                      <span>Selected: {image.name}</span>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="text-red-500 hover:text-red-700 ml-2 font-bold text-lg"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              className="px-6 py-2.5 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating..." : "Add Requirement"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRequirement;














// "use client";

// import { useState } from "react";
// import axios from "axios";

// const AddRequirement = () => {
//   const [requirement, setRequirement] = useState(""); // 🟩 updated
//   const [image, setImage] = useState(null); // 🟩 added
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!requirement.trim()) {
//       setError("Requirement field is required.");
//       return;
//     }

//     try {
//       setIsSubmitting(true);
//       setError(null);
//       setSuccess(false);

//       const formData = new FormData(); // 🟩 using FormData for file upload
//       formData.append("v_requirements", requirement);
//       formData.append("retailer_email", "testHK@test.com"); // 🟩 static for now
//       if (image) formData.append("image", image);

//       const response = await axios.post(
//         "https://logicx.premierlam.com/api/retailer-requirement",
//         formData,
//         {
//           headers: {
//             authorization: localStorage.getItem("accessToken"), // 🟩 updated
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       if (response.data) {
//         setSuccess(true);
//         setRequirement("");
//         setImage(null);
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to add requirement");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
//       <div className="w-full max-w-[80%] bg-white p-8 rounded-lg shadow">
//         <h1 className="text-2xl font-semibold text-gray-700 mb-4">
//           Add Requirement
//         </h1>

//         {error && (
//           <p className="mb-3 text-sm text-red-600 bg-red-50 p-2 rounded">
//             {error}
//           </p>
//         )}
//         {success && (
//           <p className="mb-3 text-sm text-green-600 bg-green-50 p-2 rounded">
//             Requirement added successfully!
//           </p>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* 🟩 Requirement Field */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Requirement
//             </label>
//             <textarea
//               name="requirement"
//               value={requirement}
//               onChange={(e) => setRequirement(e.target.value)}
//               rows={4}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//               disabled={isSubmitting}
//             ></textarea>
//           </div>

//           {/* 🟩 Image Upload */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Upload Image (optional)
//             </label>
//             <input
//               type="file"
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files[0])}
//               className="w-full border border-gray-300 rounded-md p-2"
//               disabled={isSubmitting}
//             />
//             {image && (
//               <p className="text-sm text-gray-500 mt-1">
//                 Selected: {image.name}
//               </p>
//             )}
//           </div>

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {isSubmitting ? "Submitting..." : "Add Requirement"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddRequirement;










// "use client"

// import { useState, useEffect } from "react"
// import axios from "axios"
// import { Link } from "react-router-dom"

// const AddRequirement = () => {
//   const [Requirement, setRequirement] = useState({
//     code: "",
//     name: "",
//     category: "",
//     unit: "",
//     description: "",
//   })
//   const [isProductInfoOpen, setIsProductInfoOpen] = useState(true)
//   const [wordCount, setWordCount] = useState(0)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState(null)
//   const [success, setSuccess] = useState(false)
//   const [categories, setCategories] = useState([])
//   const [units, setUnits] = useState([])

//   useEffect(() => {
//     fetchCategories()
//     fetchUnits()
//   }, [])

//   const fetchCategories = async () => {
//     try {
//       const response = await axios.get(
//         `${process.env.REACT_APP_API_URI}/api/get-product-categories`,
//         {
//           headers: {
//             'authorization': localStorage.getItem("accessToken"),
//             'Content-Type': 'application/json'
//           }
//         }
//       )
//       if (response.data && response.data.data) {
//         setCategories(response.data.data)
//       }
//     } catch (err) {
//       console.error("Error fetching categories:", err)
//     }
//   }

//   const fetchUnits = async () => {
//     try {
//       const response = await axios.get(
//         `${process.env.REACT_APP_API_URI}/api/get-product-units`,
//         {
//           headers: {
//             'authorization': localStorage.getItem("accessToken"),
//             'Content-Type': 'application/json'
//           }
//         }
//       )
//       if (response.data && response.data.data) {
//         setUnits(response.data.data)
//       }
//     } catch (err) {
//       console.error("Error fetching units:", err)
//     }
//   }

//   const handleInputChange = (e) => {
//     const { name, value } = e.target
//     setProductInfo((prev) => ({ ...prev, [name]: value }))

//     if (name === "description") {
//       const words = value.trim() ? value.trim().split(/\s+/).length : 0
//       setWordCount(words)
//     }
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     try {
//       setIsSubmitting(true)
//       setError(null)
//       setSuccess(false)

//       const response = await axios.post(
//         `${process.env.REACT_APP_API_URI}/api/add-product`,
//         {
//           product_code: productInfo.code,
//           product_name: productInfo.name,
//           category_name: productInfo.category,
//           product_unit: productInfo.unit,
//           product_description: productInfo.description
//         },
//         {
//           headers: {
//             'authorization': localStorage.getItem("accessToken"),
//             'Content-Type': 'application/json'
//           }
//         }
//       )

//       if (response.data) {
//         setSuccess(true)
//         setProductInfo({
//           code: "",
//           name: "",
//           category: "",
//           unit: "",
//           description: "",
//         })
//         setWordCount(0)
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to create product")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-6">
//           <div>
//             <h1 className="text-2xl font-semibold text-gray-700">Add Requirement</h1>
//             <p className="text-gray-500">Create new Requirement</p>
//           </div>
//           <div className="flex items-center gap-4">
//             <button className="p-2 rounded-full hover:bg-gray-100">
//               <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
//                 />
//               </svg>
//             </button>
//             {/* <Link to="/all-products" className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//               </svg>
//               Back to Product
//             </Link> */}
//           </div>
//         </div>

//         {error && (
//           <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
//             <p className="text-sm text-red-600">{error}</p>
//           </div>
//         )}
        
//         {success && (
//           <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg">
//             <p className="text-sm text-green-600">Product created successfully!</p>
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           {/* Product Information Section */}
//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 overflow-hidden">
//             <div
//               className="flex justify-between items-center p-6 cursor-pointer"
//               onClick={() => setIsProductInfoOpen(!isProductInfoOpen)}
//             >
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
//                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                     />
//                   </svg>
//                 </div>
//                 <h2 className="text-lg font-medium text-gray-700">Requirement</h2>
//               </div>
//               <svg
//                 className={`w-5 h-5 text-gray-400 transition-transform ${isProductInfoOpen ? "transform rotate-180" : ""}`}
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>

//             {isProductInfoOpen && (
//               <div className="p-6 border-t border-gray-100">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* Product Description */}
//                   <div className="md:col-span-2">
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Product Description (Notes)</label>
//                     <textarea
//                       name="description"
//                       value={productInfo.description}
//                       onChange={handleInputChange}
//                       rows={6}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                       disabled={isSubmitting}
//                     ></textarea>
//                     <p className="mt-1 text-sm text-gray-500">
//                       Maximum 50 Words {wordCount > 0 && `(${wordCount}/50)`}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Form Actions */}
//           <div className="flex justify-end gap-4 mt-6">
//             <button
//               type="button"
//               className="px-6 py-2.5 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
//               disabled={isSubmitting}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? "Creating..." : "Add Requirement"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default AddRequirement 
