"use client"

import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
// import { useRouter } from "react-router-dom"
import { Search, Bell, Settings, LogOut, Edit } from "lucide-react"
import axios from "axios";

function TopNavbar() {
  const dropdownRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("")
  const [showUserMenu, setShowUserMenu] = useState(false)
  const navigate = useNavigate()
  const [retailerLogo, setRetailerLogo] = useState("");

  // const userName = JSON.parse(localStorage.getItem("userData"))?.full_name || "full name";
  // const userRole = JSON.parse(localStorage.getItem("userData"))?.role || "retailer";
  const [userName, setUserName] = useState(
    JSON.parse(localStorage.getItem("userData"))?.full_name || "Full Name"
  )
  const [userRole, setUserRole] = useState(
    JSON.parse(localStorage.getItem("userData"))?.role || "retailer"
  )
  localStorage.setItem("fullName", userName)
  const handleInputChange = (e) => {
    setSearchQuery(e.target.value)
  }

  useEffect(() => {
    const handleFullNameUpdate = () => {
      const updatedUser = JSON.parse(localStorage.getItem("userData")) || {}
      setUserName(updatedUser.full_name || "Full Name")
    }

    window.addEventListener("fullNameUpdated", handleFullNameUpdate)
    return () => window.removeEventListener("fullNameUpdated", handleFullNameUpdate)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("userData")

    navigate("/login")
  }
  const handleEditProfile = () => {
    navigate("/EditProfile")
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchRetailerLogo = async () => {
      if (userRole !== "retailer") return; // only for retailer
      try {
        const token = localStorage.getItem("accessToken");
        const res = await axios.get(
          "https://logicx.premierlam.com/api/get-the-retailer-company-logo-right-side",
          { headers: { authorization: token } }
        );
        setRetailerLogo(res.data?.data?.[0]?.company_logo || "");
      } catch (err) {
        console.error("Error fetching retailer logo:", err);
      }
    };
    fetchRetailerLogo();

     // 🟢 Re-fetch when logo updates
  const handleLogoUpdate = () => fetchRetailerLogo();
  window.addEventListener("retailerLogoUpdated", handleLogoUpdate);

  return () => window.removeEventListener("retailerLogoUpdated", handleLogoUpdate);
  }, [userRole]);

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left Side: Logo */}
          <div className="flex items-center">

          </div>
          {/* Right Side: Search, Actions */}
          <div className="flex items-center gap-4">
            {/* Search Bar */}


            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              {/* Add New Product Button */}
              {/* <Link to="/add-product" className="hidden sm:flex items-center px-3 py-1 rounded bg-orange-500 text-white hover:bg-orange-600 text-sm font-medium">Add New Product</Link> */}
              {/* Add Purchase Button */}
              {userRole == "retailer" &&
                <Link
                  to="/AddRequirement"
                  className="hidden sm:flex items-center px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600 text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Requirements
                </Link>
              }
              {/* Add Sales Button */}
              {userRole == "admin" && <Link
                to="/add-manager"
                className="hidden sm:flex items-center px-3 py-1 rounded bg-purple-500 text-white hover:bg-purple-600 text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Manager
              </Link>
              }
              {/* Notifications */}

              {/* add vendor button  */}
              {(userRole == "admin" || userRole == "manager") &&
                <Link
                  to="/add-vendors"
                  className="hidden sm:flex items-center px-3 py-1 rounded bg-emerald-500 text-white hover:bg-emerald-600 text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Vendor
                </Link>
              }
              {/* add retailer button  */}
              {(userRole == "admin") &&
                <Link
                  to="/add-retailer"
                  className="hidden sm:flex items-center px-3 py-1 rounded bg-rose-500 text-white hover:bg-rose-600 text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Retailer
                </Link>
              }

              {/* Profile Dropdown */}
              <div className="relative ml-6" ref={dropdownRef}>
               
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center  text-gray-700 hover:text-gray-900 focus:outline-none"
                >
                  {/* <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"> */}
                    {userRole === "retailer" && retailerLogo && (
                  <img
                    src={retailerLogo}
                    alt="Retailer Logo"
                    className="h-12 w-auto object-cover"
                  />
                )}
                    
                  {/* </div> */}
                  
                  <svg
                    className={`w-4 h-4 transition-transform ${showUserMenu ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                    <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
                      <p className="font-medium">Hello {userName}</p>
                      <p className="text-gray-500">{userRole}</p>
                    </div>
                    <button
                      onClick={handleEditProfile}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Edit Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopNavbar
