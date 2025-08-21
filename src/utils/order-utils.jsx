"use client"

import { useState } from "react"

// ---------- Image URL helpers (resilient to env/setup) ----------
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "";
const API_BASE = BACKEND_URL
  ? new URL("/api/v1/", BACKEND_URL).toString().replace(/\/$/, "")
  : "/api/v1";

const IMAGE_PATH = import.meta.env.VITE_IMAGE_URL ;
const IMAGE_BASE = new URL(IMAGE_PATH, BACKEND_URL || window.location.origin)
  .toString()
  .replace(/\/$/, "");

const PLACEHOLDER_IMG = "/placeholder-product.png";

function getProductImageUrl(img) {
  if (!img) return PLACEHOLDER_IMG;
  if (/^https?:\/\//i.test(img)) return img; // already absolute
  const cleanImg = String(img).replace(/^\/+/, "").replace(/^uploads\/products\//, "");
  return `${IMAGE_BASE}/${cleanImg}`;
}





// ---------- Status helpers ----------
export const getStatusColor = (status) => {
  switch (status) {
    case "Processing":
      return "bg-blue-50 text-blue-700 border-blue-200"
    case "Shipped":
      return "bg-purple-50 text-purple-700 border-purple-200"
    case "Out for Delivery":
      return "bg-yellow-50 text-yellow-700 border-yellow-200"
    case "Delivered":
      return "bg-green-50 text-green-700 border-green-200"
    case "Cancelled":
      return "bg-red-50 text-red-700 border-red-200"
    default:
      return "bg-gray-50 text-gray-700 border-gray-200"
  }
}

export const getStatusDotColor = (status) => {
  switch (status) {
    case "Processing":
      return "bg-blue-500"
    case "Shipped":
      return "bg-purple-500"
    case "Out for Delivery":
      return "bg-yellow-500 animate-pulse"
    case "Delivered":
      return "bg-green-500"
    case "Cancelled":
      return "bg-red-500"
    default:
      return "bg-gray-500"
  }
}

export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

// ---------- Order list item ----------
export const OrderListItem = ({
  order,
  expandedOrderId,
  toggleExpandOrder,
  handleStatusUpdate,
}) => {
  const [selectedStatus, setSelectedStatus] = useState(order.status)
  const [isUpdating, setIsUpdating] = useState(false)
  const isExpanded = expandedOrderId === order.id

  const handleStatusChange = async (e) => {
    e.stopPropagation()
    const newStatus = e.target.value
    setSelectedStatus(newStatus)
    setIsUpdating(true)
    await handleStatusUpdate(order.id, newStatus)
    setIsUpdating(false)
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
        onClick={() => toggleExpandOrder(order.id)}
      >
        <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
          <div className="space-y-1">
            <span className="text-xs font-medium text-gray-500 block">Order ID</span>
            <div className="flex items-center space-x-2">
              <span className={`w-2 h-2 rounded-full ${getStatusDotColor(selectedStatus)}`}></span>
              <span className="font-semibold text-gray-900 text-sm md:text-base truncate">
                {order.id}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium text-gray-500 block">Customer</span>
            <div className="flex items-center space-x-2">
              <span className="text-gray-700 text-sm md:text-base font-medium truncate">
                {order.address?.name || "N/A"}
              </span>
            </div>
          </div>

          <div className="hidden md:block space-y-1">
            <span className="text-xs font-medium text-gray-500 block">Status</span>
            <div className="flex items-center space-x-2">
              <span className="text-gray-600 text-sm capitalize">{selectedStatus}</span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium text-gray-500 block">Amount</span>
            <span className="font-semibold text-gray-900 text-sm md:text-base">₹{order.total_amount}</span>
          </div>

          <div className="hidden lg:block space-y-1">
            <span className="text-xs font-medium text-gray-500 block">Order Date</span>
            <span className="text-gray-600 text-xs">{formatDate(order.created_at)}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 ml-4">
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <select
              value={selectedStatus}
              onChange={handleStatusChange}
              disabled={isUpdating}
              className={`appearance-none px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                selectedStatus,
              )} focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 pr-8 cursor-pointer`}
            >
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 6.757 7.586 5.343 9z" />
              </svg>
            </div>
            {isUpdating && (
              <svg
                className="absolute right-1/2 top-1/2 -translate-y-1/2 translate-x-1/2 animate-spin h-4 w-4 text-pink-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            )}
          </div>

          <svg
            className={`w-5 h-5 text-gray-400 transform transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-200 bg-gray-50">
          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Items ({order.items?.length || 0})
              </h4>
              <div className="space-y-3">
                {order.items?.map((item, index) => {
                  // const candidate =
                  //   item.image ||
                  //   item.image_url ||
                  //   item.imageUrl ||
                  //   item.productImage ||
                  //   item.product?.image
                  console.log(order.id,order.items)

                  return (
                    
                    <div key={index} className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                      <div className="flex items-start space-x-4">
                        <img
  src={getProductImageUrl(item.image)}
  alt={item.name}
  className="w-16 h-16 object-cover rounded-md border border-gray-200"
/>


                        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 text-sm flex-1">
                          <div>
                            <span className="text-gray-500 block">Product</span>
                            <span className="font-medium text-gray-800">{item.name}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Quantity</span>
                            <span className="font-medium text-gray-800">{item.quantity}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Price</span>
                            <span className="font-medium text-gray-800">₹{item.price}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Delivery Address</h4>
              <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  <div>
                    <span className="text-gray-500 block">Name</span>
                    <span className="font-medium text-gray-800">{order.address?.name || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Phone</span>
                    <span className="font-medium text-gray-800">{order.address?.phone || "N/A"}</span>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-gray-500 block">Address</span>
                    <span className="font-medium text-gray-800">
                      {order.address?.address_line_1 || "N/A"}, {order.address?.city || ""},{" "}
                      {order.address?.state || ""} - {order.address?.pincode || ""}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <a href={`tel:${order.address?.phone}`}>Call Customer</a>
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <a href={`sms:${order.address?.phone}`}>Message</a>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
