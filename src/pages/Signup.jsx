import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

import loginImage from "../assets/Relax.png";
import wavingHand from "../assets/waving-hand-svgrepo-com.svg";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phoneNumber: "",
    category: "",
    otherCategory: "",
    password: "",
    confirmPassword: "",
  });
   const [imageLoaded, setImageLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordMatchError, setPasswordMatchError] = useState(false);
  const [bgImage, setBgImage] = useState("");
    useEffect(() => {
      const fetchImage = async () => {
        try {
          const res = await axios.get("https://logicx.premierlam.com/api/get-the-main-screen-image");
          if (res.data?.data?.length > 0) {
            setBgImage(res.data.data[0].main_screen_image);
          }
        } catch (error) {
          console.error("Error fetching main screen image:", error);
        }
      };
      fetchImage();
    }, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
    if (name === "confirmPassword" || name === "password") {
      setPasswordMatchError(
        name === "confirmPassword"
          ? value !== formData.password
          : formData.confirmPassword !== value
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      setError(null);

      const categoryToSend =
        formData.category === "Others"
          ? formData.otherCategory
          : formData.category;

      const response = await axios.post(
        `${process.env.REACT_APP_API_URI}/auth/SignUp`,
        {
          full_name: formData.fullName,
          company_name: formData.companyName,
          email: formData.email,
          phone_number: formData.phoneNumber,
          category: categoryToSend,
          password: formData.password,
          confirm_password: formData.confirmPassword,
        }
      );

      if (response.data) {
        localStorage.setItem("accessToken", response.data.data.session.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));
        navigate("/login");
      }
    } catch (err) {
      console.error("signup error:", err);
      toast.error("Incorrect signup ID or password", { position: "top-right" });
      setError("Incorrect signup ID or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="container w-full mx-auto max-w-[96rem] h-full">
        <div className="flex flex-col sm:flex-row w-full h-full items-center justify-between">
          <div className="w-full h-screen sm:w-[65%] p-7 flex items-start justify-center overflow-y-auto">
            <div className="p-6 w-full max-w-2xl shadow-md rounded-md text-lg">
              <h2 className="w-full text-xl text-center flex gap-1 md:text-3xl items-center justify-center font-bold mb-2">
                Hello Retailer!{" "}
                <span>
                  <img className="h-8" src={wavingHand} alt="wave" />
                </span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded relative" role="alert">
                    <span className="block sm:inline">{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label>Company Name</label>
                    <input
                      type="text"
                      name="companyName"
                      placeholder="Enter company name"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label>Phone Number</label>
                    <input
                      type="text"
                      name="phoneNumber"
                      placeholder="Enter phone number"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                      disabled={isLoading}
                    />
                  </div>

                  {/* ✅ Dropdown with "Others" added */}
                  <div className="md:col-span-1">
                    <label>Category</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 hover:border-orange-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 appearance-none sm:text-sm shadow-sm"
                      disabled={isLoading}
                    >
                      <option value="">Select your product category</option>
                      <option>Plain Gold Jewellery</option>
                      <option>Silver Jewellery</option>
                      <option>Platinum Jewellery</option>
                      <option>Polki Jewellery</option>
                      <option>Diamond Jewellery</option>
                      <option>Temple Jewellery</option>
                      <option>Antique Jewellery</option>
                      <option>Kundan Jewellery</option>
                      <option>Gemstone Jewellery</option>
                      <option>Jadtar Jewellery</option>
                      <option>Contemporary / Modern Jewellery</option>
                      <option>Bridal Jewellery</option>
                      <option>Customised / Handmade Jewellery</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>

                  {/* ✅ Conditionally show input when "Others" selected */}
                  {formData.category === "Others" && (
                    <div className="md:col-span-1">
                      <label>Specify Category</label>
                      <input
                        type="text"
                        name="otherCategory"
                        placeholder="Specify your category"
                        value={formData.otherCategory}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                        disabled={isLoading}
                      />
                    </div>
                  )}

                  <div>
                    <label>Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-3 flex items-center text-gray-600 hover:text-gray-800"
                      >
                        {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label>Confirm Password</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-3 flex items-center text-gray-600 hover:text-gray-800"
                      >
                        {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                      </button>
                    </div>
                    {passwordMatchError && (
                      <p className="text-red-500 text-sm mt-1">Passwords do not match</p>
                    )}
                  </div>

                  {/* <Link
                    className="flex py-2 justify-end pt-10 text-sm text-blue-500 text-end w-full"
                    to="/forgot-password"
                  >
                    Forgot Password?
                  </Link> */}
                </div>
                {/* <div className="flex justify-end -mt-2 mb-2">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-blue-500 hover:text-blue-700 transition-colors"
                  >
                    Forgot Password?
                  </Link>
                </div> */}
                <button
                  type="submit"
                  disabled={isLoading || passwordMatchError}
                  className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white ${isLoading
                      ? "bg-orange-400 cursor-not-allowed"
                      : "bg-orange-500 hover:bg-orange-600"
                    } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors`}
                >
                  {isLoading ? "Creating account..." : "Sign Up"}
                </button>

                <p className="text-center text-sm text-gray-500">
                  Already have an account?{" "}
                  <Link className="text-blue-500 hover:underline" to="/login">
                    Sign in
                  </Link>
                </p>
              </form>
            </div>
          </div>

          <div className="relative hidden md:flex items-center justify-center aspect-[4/3] w-[40%]">
             {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <svg className="animate-spin h-10 w-10 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
              </div>
            )}
             <div className="h-full w-full rounded-lg overflow-hidden flex items-center justify-center">
                          <img
                            src={bgImage }
                            alt="Login Illustration"
                            className="h-full w-full object-cover "
                             onLoad={() => setImageLoaded(true)}
                          />
                        </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;



