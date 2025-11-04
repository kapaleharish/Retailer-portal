import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

import loginImage from "../assets/Relax.png";
import wavingHand from "../assets/waving-hand-svgrepo-com.svg";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const EditProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: "",
    company_name: "",
    email: "",
    phone_number: "",
    category: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

 // 🟩 Fetch profile data on load
useEffect(() => {
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axios.get(
        `${process.env.REACT_APP_API_URI}/api/get-profile-data`,
        { headers: { authorization: token } }
      );

      const user = res.data.data[0]; // 🟩 Access first object in array

      setFormData({
        full_name: user.full_name || "",
        company_name: user.companyName || "",
        email: user.companyEmail || "",
        phone_number: user.CompanyPhone || "",
        category: user.business_category || "",
      });
    } catch (err) {
      console.error("Error fetching profile:", err);
      toast.error("Failed to load profile");
    }
  };
  fetchProfile();
}, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     setIsLoading(true);
  //     setError(null);

  //     const response = await axios.post(
  //       `${process.env.REACT_APP_API_URI}/auth/SignUp`,
  //       {
  //         full_name: formData.fullName,
  //         company_name: formData.companyName,
  //         email: formData.email,
  //         phone_number: formData.phoneNumber,
  //         category: formData.category,
  //         password: formData.password,
  //         confirm_password: formData.confirmPassword
  //       }
  //     );

  //     if (response.data) {
  //       console.log(response.data)
  //       localStorage.setItem("accessToken", response.data.data.session.access_token);
  //       localStorage.setItem("user", JSON.stringify(response.data.data.user));
  //       navigate("/dashboard");
  //     }
  //   } catch (err) {
  //     console.error("signup error:", err);
  //     toast.error("Incorrect signup ID or password", {
  //       position: "top-right",
  //       autoClose: 3000,
  //       hideProgressBar: false,
  //       closeOnClick: true,
  //       pauseOnHover: true,
  //       draggable: true,
  //     });
  //     setError("Incorrect signup ID or password");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const token = localStorage.getItem("accessToken");

      const body = {
        full_name: formData.full_name,
        company_name: formData.company_name,
        phone_number: formData.phone_number,
      };

      const response = await axios.put(
        `${process.env.REACT_APP_API_URI}/api/edit_profile_data`,
        body,
        {
          headers: {
            authorization: token,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data) {
        toast.success("Profile updated successfully!");
       // ✅ Update localStorage userData completely
      const existingUser = JSON.parse(localStorage.getItem("userData")) || {};
      const updatedUser = { ...existingUser, full_name: formData.full_name };
      localStorage.setItem("userData", JSON.stringify(updatedUser));

      // ✅ Update companyName and trigger both events
      localStorage.setItem("companyName", formData.company_name);
      localStorage.setItem("fullName", formData.full_name);

      window.dispatchEvent(new Event("companyNameUpdated"));
      window.dispatchEvent(new Event("fullNameUpdated"));
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update profile");
    } finally {
      setIsLoading(false);
//       localStorage.setItem("companyName",formData.company_name)
//       localStorage.setItem("fullName", formData.full_name)
// window.dispatchEvent(new Event("companyNameUpdated"));
    }
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto max-w-4xl p-6"> {/* 🟩 wider container */}
        <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
          Edit Profile
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4"> {/* 🟩 grid for 2 per row */}
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
            />
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Company Name</label>
            <input
              type="text"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
            />
          </div>

          {/* Email - readonly 🟩 */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              readOnly
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 bg-gray-100 cursor-not-allowed sm:text-sm"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="text"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
            />
          </div>

          {/* Category - readonly 🟩 */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              readOnly
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 bg-gray-100 cursor-not-allowed sm:text-sm"
            />
          </div>
        </form>

        <div className="flex justify-center mt-6">
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className={`py-2 px-6 rounded-md text-white ${isLoading ? "bg-orange-400" : "bg-orange-500 hover:bg-orange-600"} transition`}
          >
            {isLoading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </>
  );
};



export default EditProfile;
