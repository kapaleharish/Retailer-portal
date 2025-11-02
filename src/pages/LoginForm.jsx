import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginForm = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const [isLoading, setIsLoading] = useState(false);
  const [error,setError] = useState(null)
const handleSubmit = ()=>{

}

  return (
    <div>
      <ToastContainer />
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
  <input
    type="email"
    name="email"
    placeholder="Enter email address"
    value={formData.email}
    onChange={handleChange}
    className="w-full px-4 py-3 text-sm text-black placeholder-gray-600 border bg-gray-100 rounded-lg focus:outline-none focus:ring focus:border-blue-500"
  />
  <input
    type="password"
    placeholder="Enter your password"
    name="password"
    value={formData.password}
    onChange={handleChange}
    className="w-full px-4 py-3 text-sm text-black placeholder-gray-600 border bg-gray-100 rounded-lg focus:outline-none focus:ring focus:border-blue-500"
  />
  <button
    type="submit"
    disabled={isLoading}
    className={`bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md w-full ${
      isLoading ? "opacity-50 cursor-not-allowed" : ""
    }`}
  >
    Submit
  </button>
</form>

    </div>
  );
};

export default LoginForm;