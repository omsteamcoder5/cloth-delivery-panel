"use client"

import { useState } from "react"
import { Package, XCircle } from "lucide-react"
import { OrderListItem } from "../utils/order-utils"

const BACKEND_URL = "http://localhost:5005" // Ensure this matches your backend URL

export default function OrderListDisplay({
  title,
  orders,
  loading,
  error,
  emptyMessage,
  emptyIcon: EmptyIcon = Package,
  onStatusUpdate, // This prop will be passed from the parent page
}) {
  const [expandedOrderId, setExpandedOrderId] = useState(null)

  const toggleExpandOrder = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId)
  }

  const handleStatusUpdate = async (orderId, newStatus) => {
    if (onStatusUpdate) {
      await onStatusUpdate(orderId, newStatus)
    } else {
      // Default behavior if onStatusUpdate is not provided (e.g., for read-only lists)
      try {
        const response = await fetch(`${BACKEND_URL}/api/v1/delivery/orders/${orderId}/status`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
          body: JSON.stringify({ status: newStatus }),
        })
        if (!response.ok) {
          throw new Error("Failed to update status")
        }
        // You might want to trigger a re-fetch in the parent component here
        // or update the local state if this component is managing its own data.
        // For now, we assume the parent will handle the data update.
      } catch (err) {
        console.error("Failed to update status:", err)
        // Optionally, show a toast or error message
      }
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 m-6 rounded-md">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <XCircle className="h-5 w-5 text-red-500" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 px-6">
          <EmptyIcon className="h-16 w-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">{emptyMessage}</h3>
          <p className="text-gray-500">No orders found for this category.</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {orders.map((order) => (
            <OrderListItem
              key={order.id}
              order={order}
              expandedOrderId={expandedOrderId}
              toggleExpandOrder={toggleExpandOrder}
              handleStatusUpdate={handleStatusUpdate}
            />
          ))}
        </div>
      )}
    </div>
  )
}
