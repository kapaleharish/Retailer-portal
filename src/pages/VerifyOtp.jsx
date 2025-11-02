import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import google from "../assets/icons8-google-48.png";
import logo from "../assets/Brand Gearup Logo.png";
import loginImage from "../assets/login-page.png";
import wavingHand from "../assets/waving-hand-svgrepo-com.svg";
import { Link } from "react-router-dom";
const VerifyOtp = () => {


  const [otp, setOtp] = useState(["", "", "","","", ""]);

  const handleChange = (index, value) => {
    if (value.length > 1) return; // Ensure only one digit is entered
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  };
  const handleSubmit = async(e)=>{
    e.preventDefault()
  }
  const handleResend = async(e)=>{
    e.preventDefault()
  }
  return (
    <>
      <ToastContainer />

      <div className="container w-full mx-auto max-w-[96rem] h-screen overflow-hidden">
  <div className="flex flex-col sm:flex-row w-full h-full items-center justify-between">
    {/* Left Section - Login Form */}
    <div className="w-full sm:w-1/2 flex items-center justify-center">
      <div className="w-full max-w-md flex flex-col items-center justify-between mx-auto sm:w-full text-lg">
        {/* Logo */}
        <div className="mb-6">
          <img src={logo} alt="BrandGearUp Logo" className="w-auto h-auto mx-auto" />
        </div>

        {/* Heading */}
        <h2 className="text-xl md:text-2xl font-bold text-center mb-2">
          Confirm Your Email Address
        </h2>

        {/* OTP Input Fields */}
        <form onSubmit={(e) => handleSubmit(e, otp.join(""))} className="w-full flex flex-col items-center">
          <div className="flex gap-2 mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                className="w-12 h-12 text-center text-lg font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            ))}
          </div>

          {/* Resend OTP Link */}
          <p className="text-sm text-gray-600 mb-4">
            Didn’t get the OTP?{" "}
            <button type="button" onClick={handleResend} className="text-blue-500 font-medium">
              Resend
            </button>
          </p>

          {/* Confirm OTP Button */}
          <button
            type="submit"
            className="bg-black text-white w-3/4 py-2 rounded-md font-semibold hover:bg-gray-900 transition"
          >
            Confirm OTP
          </button>
        </form>
      </div>
    </div>

    {/* Right Section - Background with Image */}
    <div className="relative hidden md:flex items-center justify-center h-full w-1/2">
      {/* Image Wrapper */}
      <div className="h-full w-full rounded-lg overflow-hidden flex items-center justify-center">
        <img src={loginImage} alt="Login Illustration" className="h-full w-full object-cover" />
      </div>
    </div>
  </div>
</div>

    </>
  );
};

export default VerifyOtp;
