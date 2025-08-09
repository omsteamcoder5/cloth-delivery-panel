"use client"

import { useState } from "react"
import { ChevronDown, Package, Truck, User, MapPin, Clock, LogOut, Bell } from "lucide-react"
import { Link } from "react-router-dom"

const Navbar = ({ deliveryPerson, onLogout }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const handleLogout = () => {
    setIsProfileOpen(false);
    onLogout();
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 fixed top-0 left-0 right-0 z-30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left section - Logo with proper spacing */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Truck className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-bold text-lg text-gray-800 leading-tight">ClothStore DeliveryHub</h1>
              <p className="text-xs text-gray-500 mt-0.5">Delivery Partner Panel</p>
            </div>
          </div>

          {/* Right section - Notifications and Profile */}
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </button>
            <div className="relative ml-3">
              <div
                className="relative"
                onMouseEnter={() => setIsProfileOpen(true)}
                onMouseLeave={() => setIsProfileOpen(false)}
              >
                <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="text-sm font-medium text-gray-800">{deliveryPerson.name}</p>
                    <p className="text-xs text-gray-500">Delivery Partner</p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 transition-transform ${isProfileOpen ? "rotate-180" : ""}`}
                  />
                </div>

                {isProfileOpen && (
                  <div
                    className="origin-top-right absolute right-0 mt-2 w-64 rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 py-2 z-50"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="user-menu"
                    onMouseEnter={() => setIsProfileOpen(true)}
                    onMouseLeave={() => setIsProfileOpen(false)}
                  >
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="font-semibold text-gray-800">Hello {deliveryPerson.name}</p>
                      <p className="text-sm text-gray-500">View your profile</p>
                    </div>
                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Package className="h-5 w-5 mr-3 text-gray-500" />
                        <span className="text-sm">My Deliveries</span>
                      </Link>
                      <Link
                        to="/routes"
                        className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <MapPin className="h-5 w-5 mr-3 text-gray-500" />
                        <span className="text-sm">Delivery Routes</span>
                      </Link>
                      <Link
                        to="/schedule"
                        className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Clock className="h-5 w-5 mr-3 text-gray-500" />
                        <span className="text-sm">Work Schedule</span>
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <User className="h-5 w-5 mr-3 text-gray-500" />
                        <span className="text-sm">Profile Settings</span>
                      </Link>
                    </div>
                    <div className="border-t border-gray-100 pt-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="h-5 w-5 mr-3" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar