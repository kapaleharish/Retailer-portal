"use client"
import { useState, useEffect } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Package,
  Palette,
  Ruler,
  Plus,
  ShoppingCart,
  CreditCard,
  FileText,
  BarChart3,
  LogOut,
  User,
  LayoutDashboard,
  Tag,
  ShoppingBag,
} from "lucide-react"
import { Link, useNavigate } from "react-router-dom"

// Navigation data structure
const navigationData = {
  main: [
    {
      title: "Dashboard",
      url: "/retailer-dashboard",
      icon: LayoutDashboard,
      roles: ["admin", "manager", "retailer"]
    }
    // {
    //   title: "Products",
    //   url: "/all-products",
    //   icon: Package,

    // },

    // {
    //   title: "Purchases",
    //   url: "/all-purchases",
    //   icon: ShoppingCart,
    // },
    // {
    //   title: "Sales",
    //   url: "/all-sales",
    //   icon: ShoppingBag,
    // },
    // {
    //   title: "Inventory",
    //   url: "/inventory",
    //   icon: Package,
    // },
    // {
    //   title: "Users",
    //   url: "/all-users",
    //   icon: User,
    // },
  ],
  dashboard: [
    {
      title: "Dashboard",
      url: "/admin-dashboard",
      icon: LayoutDashboard,
      roles: ["admin"]
    },
    {
      title: "Dashboard",
      url: "/retailer-dashboard",
      icon: LayoutDashboard,
      roles: ["retailer"]
    }

  ],
  myRequirements: [
    {
      title: "All Requirements",
      url: "/all-retailer-requirements",
      icon: Package,
      roles: ["retailer"]
    },
    // {
    //   title: "Product Category",
    //   url: "/product-category",
    //   icon: Package,
    // },
    // {
    //   title: "Product Colours",
    //   url: "/product-color",
    //   icon: Palette,
    // },
    // {
    //   title: "Product Materials",
    //   url: "/product-units",
    //   icon: Ruler,
    // },
    {
      title: "Add Requirements",
      url: "/AddRequirement",
      icon: Plus,
      roles: ["retailer"]
    },
  ],
  managersData: [
    {
      title: "All Managers",
      url: "/AllManagers",
      icon: User,
      roles: ["admin"]

    },
    {
      title: "Add Managers",
      url: "/add-manager",
      icon: Plus,
      roles: ["admin"]
    },

  ],
  vendorsData: [
    {
      title: "All Vendors",
      url: "/all-vendors",
      icon: CreditCard,
      roles: ["admin", "manager"]
    },
    {
      title: "Add Vendors",
      url: "/add-vendors",
      icon: Plus,
      roles: ["admin", "manager"]
    }
  ],
  retailersRequirements: [
    {
      title: "All Requirements",
      url: "/all-requirements",
      icon: BarChart3,
      roles: ["admin","manager"]
    }
    // {
    //   title: "Purchase Report",
    //   url: "/purchase-report",
    //   icon: BarChart3,
    // },
    // {
    //   title: "Inventory Report",
    //   url: "/inventory-report",
    //   icon: BarChart3,
    // },
  ],
  managerequirements: [
    {
      title: "All Requirements",
      url: "/sales-report",
      icon: BarChart3,
      roles: ["manager"]
    }
  ],
  retailers: [
    {
      title: "All Retailers",
      url: "/all-retailers",
      icon: User,
      roles: ["admin", "manager"]
    },
    {
      title: "Add Retailers",
      url: "/add-retailer",
      icon: Plus,
      roles: ["admin","manager"]
    }
  ],
  users: [
    {
      title: "All Users",
      url: "/all-users",
      icon: User,
    },
  ],
  settings: [
    {
      title: "Logout",
      type: 'btn',
      url: "/logout",
      icon: LogOut,
    },
  ],
}

const SideNavbar = ({ isCollapsed, setIsCollapsed }) => {
  const [activeItem, setActiveItem] = useState("/dashboard")
  const navigate = useNavigate()
  // const [userRole,setUserRole]=useState("admin")


  // const userRole = JSON.parse(localStorage.getItem("userData"))?.role || "retailer"
  // // const userRole="manager"
  // const CompanyName=JSON.parse(localStorage.getItem("userData"))?.companyName || "Welocme"
  const storedUser = localStorage.getItem("userData");
  const parsedUser = storedUser ? JSON.parse(storedUser) : {};
  const userRole = parsedUser.role || "retailer";
  const [companyName, setCompanyName] = useState(parsedUser.companyName || "Welcome");

  useEffect(() => {
    const updateCompanyName = () => {
      const updatedUser = JSON.parse(localStorage.getItem("userData")) || {};
      setCompanyName(updatedUser.company_name || localStorage.getItem("companyName") || "Welcome");
    };
  
    window.addEventListener("companyNameUpdated", updateCompanyName);
    return () => window.removeEventListener("companyNameUpdated", updateCompanyName);
  }, []);

  const filterByRole = (items) => items.filter(item => item.roles?.includes(userRole));

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken")
  
    if (!accessToken) {
      navigate("/login")
    }

  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("userRole")
    localStorage.removeItem("companyName")
    navigate("/login")
  }

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-white shadow-lg flex flex-col z-50 transition-all duration-300 ${isCollapsed ? "w-16" : "w-64"
        }`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 bg-orange-500 text-white rounded-full p-1 shadow-lg hover:bg-orange-600 transition-colors z-10"
      >
        {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      {/* Logo/Header */}
      <div className={`flex items-center gap-2 px-4 py-4 border-b ${isCollapsed ? "justify-center" : ""}`}>
        {/* <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white flex-shrink-0">
          <Package className="h-4 w-4" />
        </div> */}
        {!isCollapsed && (
          <span className="font-semibold text-lg whitespace-nowrap overflow-hidden">{companyName}</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {/* Main Section */}
        {!isCollapsed && <div className="mb-2 px-4 text-xs font-bold text-gray-500">Main</div>}
        {filterByRole(navigationData.dashboard).map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
              } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}

        {/* Manage requirements Section */}
        {!isCollapsed && userRole === "retailer" && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">My Requirements</div>}
        {filterByRole(navigationData.myRequirements).map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
              } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}


        {!isCollapsed && userRole === "admin" && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Managers Data</div>}
        {filterByRole(navigationData.managersData).map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
              } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}

        {/* vendor data */}
        {!isCollapsed && (userRole === "admin" || userRole === "manager") && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Vendors Data</div>}
        {filterByRole(navigationData.vendorsData).map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
              } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}

        {/* retailers section  */}
        {!isCollapsed && (userRole === "admin" || userRole === "manager") && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Retailers</div>}
        {filterByRole(navigationData.retailers).map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
              } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}
        {/* manager  requirements  */}

        {!isCollapsed && userRole === "manager" && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Requirements</div>}
        {filterByRole(navigationData.managerequirements).map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
              } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}
        
        {/* all retailers requirements */}

        {!isCollapsed && userRole === "admin" && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Retailers Requirements</div>}
        {filterByRole(navigationData.retailersRequirements).map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
              } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}

        {/* {!isCollapsed && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Purchases</div>}
        {navigationData.purchases.map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${
              activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
            } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}

        
        {!isCollapsed && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Reports</div>}
        {navigationData.reports.map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${
              activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
            } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))}

       
        {!isCollapsed && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Users</div>}
        {navigationData.users.map((item) => (
          <Link
            key={item.title}
            to={item.url}
            className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${
              activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
            } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
            onClick={() => setActiveItem(item.url)}
            title={isCollapsed ? item.title : ""}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.title}
              </div>
            )}
          </Link>
        ))} */}


        {!isCollapsed && <div className="mt-4 mb-2 px-4 text-xs font-bold text-gray-500">Settings</div>}
        {navigationData.settings.map((item) => (
          item.type === 'btn' ? (
            <button
              key={item.title}
              onClick={handleLogout}
              className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
                } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
              title={isCollapsed ? item.title : ""}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
            </button>
          ) : (
            <Link
              key={item.title}
              to={item.url}
              className={`flex items-center gap-2 py-2 hover:bg-orange-100 transition-colors text-sm group relative ${activeItem === item.url ? "bg-orange-50 text-orange-600 font-semibold" : "text-gray-700"
                } ${isCollapsed ? "px-4 justify-center" : "px-6"}`}
              onClick={() => setActiveItem(item.url)}
              title={isCollapsed ? item.title : ""}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              {!isCollapsed && <span className="whitespace-nowrap">{item.title}</span>}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                  {item.title}
                </div>
              )}
            </Link>
          )
        ))}
      </nav>
    </aside>
  )
}

export default SideNavbar
