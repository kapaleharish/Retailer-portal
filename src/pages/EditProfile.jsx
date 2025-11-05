import React, { useEffect, useState } from "react"
import { ToastContainer, toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import "react-toastify/dist/ReactToastify.css"
import axios from "axios"
import RetailerLogoUpload from "../components/RetailerLogoUpload";

const EditProfile = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    full_name: "",
    company_name: "",
    email: "",
    phone_number: "",
    category: "",
  })
  const [logo, setLogo] = useState(null)
  const [mainImage, setMainImage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  
  const storedUser = localStorage.getItem("userData");
  const parsedUser = storedUser ? JSON.parse(storedUser) : {};
  const userRole = parsedUser.role || "retailer";

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("accessToken")
        const res = await axios.get(
          `${process.env.REACT_APP_API_URI}/api/get-profile-data`,
          { headers: { authorization: token } }
        )

        const user = res.data.data[0]
        setFormData({
          full_name: user.full_name || "",
          company_name: user.companyName || "",
          email: user.companyEmail || "",
          phone_number: user.CompanyPhone || "",
          category: user.business_category || "",
        })
      } catch (err) {
        console.error("Error fetching profile:", err)
        toast.error("Failed to load profile")
      }
    }
    fetchProfile()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setIsLoading(true)
      const token = localStorage.getItem("accessToken")

      const body = {
        full_name: formData.full_name,
        company_name: formData.company_name,
        phone_number: formData.phone_number,
      }

      const response = await axios.put(
        `${process.env.REACT_APP_API_URI}/api/edit_profile_data`,
        body,
        {
          headers: {
            authorization: token,
            "Content-Type": "application/json",
          },
        }
      )

      if (response.data) {
        toast.success("Profile updated successfully!")
        const existingUser = JSON.parse(localStorage.getItem("userData")) || {}
        const updatedUser = { ...existingUser, full_name: formData.full_name }
        localStorage.setItem("userData", JSON.stringify(updatedUser))
        localStorage.setItem("companyName", formData.company_name)
        localStorage.setItem("fullName", formData.full_name)
        window.dispatchEvent(new Event("companyNameUpdated"))
        window.dispatchEvent(new Event("fullNameUpdated"))
      }
    } catch (err) {
      console.error("Update error:", err)
      toast.error("Failed to update profile")
    } finally {
      setIsLoading(false)
    }
  }

  // 🟧 Admin-only logo & main screen upload handler
  const handleAdminUpload = async (e) => {
    e.preventDefault()
    try {
      if (!logo && !mainImage) {
        toast.error("Please select files to upload.")
        return
      }
      setIsLoading(true)
      const token = localStorage.getItem("accessToken")
      const formData = new FormData()
      formData.append("admin_email", parsedUser.email || "admin@test.com")
      if (logo) formData.append("company_logo", logo)
      if (mainImage) formData.append("main_screen_image", mainImage)

      const response = await axios.post(
        `${process.env.REACT_APP_API_URI}/api/admin-profile-data`,
        formData,
        { headers: { authorization: token, "Content-Type": "multipart/form-data" } }
      )

      if (response.data) {
        toast.success("Logo and main image updated successfully!")
        window.dispatchEvent(new Event("AdminCompanyLogoUpdated"));
        setLogo(null)
        setMainImage(null)
      }
    } catch (err) {
      console.error("Admin upload error:", err)
      toast.error("Failed to upload images")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <ToastContainer />
      <div className="min-h-screen bg-gray-50 p-2">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 mb-1">
                Edit Profile
              </h1>
              <p className="text-gray-500">Update your profile information</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    placeholder="Enter company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    placeholder="Enter phone number"
                  />
                </div>

                {userRole === "retailer" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <input
                      type="text"
                      name="category"
                      value={formData.category}
                      readOnly
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`px-6 py-2 rounded-lg text-white transition-colors 
                    ${isLoading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-orange-500 hover:bg-orange-600"
                    }`}
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>

            {/* 🟧 Admin-only Section */}
            {userRole === "admin" && (
              <div className="mt-10 border-t pt-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                  Admin: Update Logo & Main Screen Image
                </h2>
                <form onSubmit={handleAdminUpload} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Logo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setLogo(e.target.files[0])}
                      className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg p-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Main Screen Image
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setMainImage(e.target.files[0])}
                      className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg p-2"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`px-6 py-2  rounded-lg text-white transition-colors 
                      ${isLoading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-orange-500 hover:bg-orange-600"
                      }`}
                  >
                    {isLoading ? "Uploading..." : "Upload"}
                  </button>
                </form>
              </div>
            )}
            {userRole === "retailer" && <RetailerLogoUpload />}
          </div>
        </div>
        

      </div>
    </>
  )
}

export default EditProfile




// import React, { useEffect, useState } from "react"
// import { ToastContainer, toast } from "react-toastify"
// import { useNavigate } from "react-router-dom"
// import "react-toastify/dist/ReactToastify.css"
// import axios from "axios"

// const EditProfile = () => {
//   const navigate = useNavigate()
//   const [formData, setFormData] = useState({
//     full_name: "",
//     company_name: "",
//     email: "",
//     phone_number: "",
//     category: "",
//   })

//   const [isLoading, setIsLoading] = useState(false)
//   const [error, setError] = useState("")
//   const storedUser = localStorage.getItem("userData");
//   const parsedUser = storedUser ? JSON.parse(storedUser) : {};
//   const userRole = parsedUser.role || "retailer";


//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const token = localStorage.getItem("accessToken")
//         const res = await axios.get(
//           `${process.env.REACT_APP_API_URI}/api/get-profile-data`,
//           { headers: { authorization: token } }
//         )

//         const user = res.data.data[0]
//         setFormData({
//           full_name: user.full_name || "",
//           company_name: user.companyName || "",
//           email: user.companyEmail || "",
//           phone_number: user.CompanyPhone || "",
//           category: user.business_category || "",
//         })
//       } catch (err) {
//         console.error("Error fetching profile:", err)
//         toast.error("Failed to load profile")
//       }
//     }
//     fetchProfile()
//   }, [])

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }))
//     if (error) setError("")
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     try {
//       setIsLoading(true)
//       const token = localStorage.getItem("accessToken")

//       const body = {
//         full_name: formData.full_name,
//         company_name: formData.company_name,
//         phone_number: formData.phone_number,
//       }

//       const response = await axios.put(
//         `${process.env.REACT_APP_API_URI}/api/edit_profile_data`,
//         body,
//         {
//           headers: {
//             authorization: token,
//             "Content-Type": "application/json",
//           },
//         }
//       )

//       if (response.data) {
//         toast.success("Profile updated successfully!")
//         const existingUser = JSON.parse(localStorage.getItem("userData")) || {}
//         const updatedUser = { ...existingUser, full_name: formData.full_name }
//         localStorage.setItem("userData", JSON.stringify(updatedUser))
//         localStorage.setItem("companyName", formData.company_name)
//         localStorage.setItem("fullName", formData.full_name)
//         window.dispatchEvent(new Event("companyNameUpdated"))
//         window.dispatchEvent(new Event("fullNameUpdated"))
//       }
//     } catch (err) {
//       console.error("Update error:", err)
//       toast.error("Failed to update profile")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <>
//       <ToastContainer />
//       <div className="min-h-screen bg-gray-50 p-2">
//         <div className="max-w-7xl mx-auto">
//           <div className="flex justify-between items-start mb-6">
//             <div>
//               <h1 className="text-2xl font-semibold text-gray-900 mb-1">
//                 Edit Profile
//               </h1>
//               <p className="text-gray-500">Update your profile information</p>
//             </div>
//           </div>

//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//             {error && (
//               <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
//                 {error}
//               </div>
//             )}

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {/* Full Name */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Full Name
//                   </label>
//                   <input
//                     type="text"
//                     name="full_name"
//                     value={formData.full_name}
//                     onChange={handleChange}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                     placeholder="Enter full name"
//                   />
//                 </div>

//                 {/* Company Name */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Company Name
//                   </label>
//                   <input
//                     type="text"
//                     name="company_name"
//                     value={formData.company_name}
//                     onChange={handleChange}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                     placeholder="Enter company name"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Email
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     readOnly
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
//                   />
//                 </div>

//                 {/* Phone Number */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Phone Number
//                   </label>
//                   <input
//                     type="text"
//                     name="phone_number"
//                     value={formData.phone_number}
//                     onChange={handleChange}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
//                     placeholder="Enter phone number"
//                   />
//                 </div>

//                 {/* Category */}
//                 {
//                    userRole ==  "retailer"&&
                    
//                   <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Category
//                   </label>
//                   <input
//                     type="text"
//                     name="category"
//                     value={formData.category}
//                     readOnly
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
//                   />
//                 </div>
//                 }
//               </div>

//               <div className="flex justify-end gap-4">
//                 <button
//                   type="button"
//                   onClick={() => navigate(-1)}
//                   className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isLoading}
//                   className={`px-6 py-2 rounded-lg text-white transition-colors 
//                     ${isLoading
//                       ? "bg-gray-400 cursor-not-allowed"
//                       : "bg-orange-500 hover:bg-orange-600"
//                     }`}
//                 >
//                   {isLoading ? "Saving..." : "Save Changes"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default EditProfile



















// // import React, { useEffect, useState } from "react";
// // import { ToastContainer, toast } from "react-toastify";
// // import { useNavigate } from "react-router-dom";
// // import "react-toastify/dist/ReactToastify.css";
// // import axios from "axios";

// // import loginImage from "../assets/Relax.png";
// // import wavingHand from "../assets/waving-hand-svgrepo-com.svg";
// // import { Link } from "react-router-dom";
// // import { FaEye, FaEyeSlash } from "react-icons/fa";

// // const EditProfile = () => {
// //   const navigate = useNavigate();
// //   const [formData, setFormData] = useState({
// //     full_name: "",
// //     company_name: "",
// //     email: "",
// //     phone_number: "",
// //     category: "",
// //   });

// //   const [isLoading, setIsLoading] = useState(false);
// //   const [error, setError] = useState("");

// //  // 🟩 Fetch profile data on load
// // useEffect(() => {
// //   const fetchProfile = async () => {
// //     try {
// //       const token = localStorage.getItem("accessToken");
// //       const res = await axios.get(
// //         `${process.env.REACT_APP_API_URI}/api/get-profile-data`,
// //         { headers: { authorization: token } }
// //       );

// //       const user = res.data.data[0]; // 🟩 Access first object in array

// //       setFormData({
// //         full_name: user.full_name || "",
// //         company_name: user.companyName || "",
// //         email: user.companyEmail || "",
// //         phone_number: user.CompanyPhone || "",
// //         category: user.business_category || "",
// //       });
// //     } catch (err) {
// //       console.error("Error fetching profile:", err);
// //       toast.error("Failed to load profile");
// //     }
// //   };
// //   fetchProfile();
// // }, []);
// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));
// //     // Clear error when user starts typing
// //     if (error) setError("");
// //   };

// //   // const handleSubmit = async (e) => {
// //   //   e.preventDefault();
// //   //   try {
// //   //     setIsLoading(true);
// //   //     setError(null);

// //   //     const response = await axios.post(
// //   //       `${process.env.REACT_APP_API_URI}/auth/SignUp`,
// //   //       {
// //   //         full_name: formData.fullName,
// //   //         company_name: formData.companyName,
// //   //         email: formData.email,
// //   //         phone_number: formData.phoneNumber,
// //   //         category: formData.category,
// //   //         password: formData.password,
// //   //         confirm_password: formData.confirmPassword
// //   //       }
// //   //     );

// //   //     if (response.data) {
// //   //       console.log(response.data)
// //   //       localStorage.setItem("accessToken", response.data.data.session.access_token);
// //   //       localStorage.setItem("user", JSON.stringify(response.data.data.user));
// //   //       navigate("/dashboard");
// //   //     }
// //   //   } catch (err) {
// //   //     console.error("signup error:", err);
// //   //     toast.error("Incorrect signup ID or password", {
// //   //       position: "top-right",
// //   //       autoClose: 3000,
// //   //       hideProgressBar: false,
// //   //       closeOnClick: true,
// //   //       pauseOnHover: true,
// //   //       draggable: true,
// //   //     });
// //   //     setError("Incorrect signup ID or password");
// //   //   } finally {
// //   //     setIsLoading(false);
// //   //   }
// //   // };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       setIsLoading(true);
// //       const token = localStorage.getItem("accessToken");

// //       const body = {
// //         full_name: formData.full_name,
// //         company_name: formData.company_name,
// //         phone_number: formData.phone_number,
// //       };

// //       const response = await axios.put(
// //         `${process.env.REACT_APP_API_URI}/api/edit_profile_data`,
// //         body,
// //         {
// //           headers: {
// //             authorization: token,
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       if (response.data) {
// //         toast.success("Profile updated successfully!");
// //        // ✅ Update localStorage userData completely
// //       const existingUser = JSON.parse(localStorage.getItem("userData")) || {};
// //       const updatedUser = { ...existingUser, full_name: formData.full_name };
// //       localStorage.setItem("userData", JSON.stringify(updatedUser));

// //       // ✅ Update companyName and trigger both events
// //       localStorage.setItem("companyName", formData.company_name);
// //       localStorage.setItem("fullName", formData.full_name);

// //       window.dispatchEvent(new Event("companyNameUpdated"));
// //       window.dispatchEvent(new Event("fullNameUpdated"));
// //       }
// //     } catch (err) {
// //       console.error("Update error:", err);
// //       toast.error("Failed to update profile");
// //     } finally {
// //       setIsLoading(false);
// // //       localStorage.setItem("companyName",formData.company_name)
// // //       localStorage.setItem("fullName", formData.full_name)
// // // window.dispatchEvent(new Event("companyNameUpdated"));
// //     }
// //   };

// //   const [showPassword, setShowPassword] = useState(false);
// //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

// //   return (
// //     <>
// //       <ToastContainer />
// //       <div className="container mx-auto max-w-4xl p-6"> {/* 🟩 wider container */}
// //         <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
// //           Edit Profile
// //         </h2>

// //         <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4"> {/* 🟩 grid for 2 per row */}
// //           {/* Full Name */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Full Name</label>
// //             <input
// //               type="text"
// //               name="full_name"
// //               value={formData.full_name}
// //               onChange={handleChange}
// //               className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
// //             />
// //           </div>

// //           {/* Company Name */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Company Name</label>
// //             <input
// //               type="text"
// //               name="company_name"
// //               value={formData.company_name}
// //               onChange={handleChange}
// //               className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
// //             />
// //           </div>

// //           {/* Email - readonly 🟩 */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Email</label>
// //             <input
// //               type="email"
// //               name="email"
// //               value={formData.email}
// //               readOnly
// //               className="mt-1 block w-full rounded-md border border-gray-300 p-2 bg-gray-100 cursor-not-allowed sm:text-sm"
// //             />
// //           </div>

// //           {/* Phone Number */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Phone Number</label>
// //             <input
// //               type="text"
// //               name="phone_number"
// //               value={formData.phone_number}
// //               onChange={handleChange}
// //               className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
// //             />
// //           </div>

// //           {/* Category - readonly 🟩 */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Category</label>
// //             <input
// //               type="text"
// //               name="category"
// //               value={formData.category}
// //               readOnly
// //               className="mt-1 block w-full rounded-md border border-gray-300 p-2 bg-gray-100 cursor-not-allowed sm:text-sm"
// //             />
// //           </div>
// //         </form>

// //         <div className="flex justify-center mt-6">
// //           <button
// //             onClick={handleSubmit}
// //             disabled={isLoading}
// //             className={`py-2 px-6 rounded-md text-white ${isLoading ? "bg-orange-400" : "bg-orange-500 hover:bg-orange-600"} transition`}
// //           >
// //             {isLoading ? "Saving..." : "Save Changes"}
// //           </button>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };



// // export default EditProfile;
