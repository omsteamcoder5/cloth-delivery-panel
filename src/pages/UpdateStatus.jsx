"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { RefreshCw, XCircle, CheckCircle } from "lucide-react"

const BACKEND_URL = "http://localhost:5005"

export default function UpdateStatus() {
  const [orders, setOrders] = useState([])
  const [selectedOrderId, setSelectedOrderId] = useState("")
  const [newStatus, setNewStatus] = useState("Processing")
  const [loading, setLoading] = useState(true)
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    const fetchOrdersForUpdate = async () => {
      const token = localStorage.getItem("token")
      try {
        // Fetch orders that are not yet delivered or cancelled
        const response = await axios.get(`${BACKEND_URL}/api/v1/delivery/orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        const filterableOrders = (response.data.orders || []).filter(
          (order) => order.status !== "Delivered" && order.status !== "Cancelled",
        )
        setOrders(filterableOrders)
        if (filterableOrders.length > 0) {
          setSelectedOrderId(filterableOrders[0].id)
          setNewStatus(filterableOrders[0].status) // Set initial status to current order status
        }
      } catch (err) {
        console.error("Fetch failed:", err)
        setError(err.response?.data?.error || "Failed to fetch orders")
      } finally {
        setLoading(false)
      }
    }

    fetchOrdersForUpdate()
  }, [])

  const handleOrderChange = (e) => {
    const orderId = e.target.value
    setSelectedOrderId(orderId)
    const currentOrder = orders.find((order) => order.id === orderId)
    if (currentOrder) {
      setNewStatus(currentOrder.status)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsUpdating(true)
    setError("")
    setSuccessMessage("")

    if (!selectedOrderId) {
      setError("Please select an order.")
      setIsUpdating(false)
      return
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/delivery/orders/${selectedOrderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        setSuccessMessage(`Order ${selectedOrderId} status updated to ${newStatus}.`)
        // Update the order in the local state
        setOrders((prevOrders) =>
          prevOrders.map((order) => (order.id === selectedOrderId ? { ...order, status: newStatus } : order)),
        )
        // Optionally, remove the order from the list if it's now delivered/cancelled
        if (newStatus === "Delivered" || newStatus === "Cancelled") {
          setOrders((prevOrders) => prevOrders.filter((order) => order.id !== selectedOrderId))
          setSelectedOrderId("") // Clear selection
          setNewStatus("Processing") // Reset status
        }
      } else {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to update status.")
      }
    } catch (err) {
      console.error("Update failed:", err)
      setError(err.message || "Failed to update status. Please try again.")
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Update Order Status</h1>

      <div className="bg-white rounded-xl shadow-lg p-6">
        {loading ? (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
          </div>
        ) : error && !successMessage ? (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <XCircle className="h-5 w-5 text-red-500" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        ) : successMessage ? (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">{successMessage}</p>
              </div>
            </div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-8">
            <RefreshCw className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No active orders to update.</h3>
            <p className="text-gray-500">All orders are either delivered or cancelled.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="orderId" className="block text-sm font-medium text-gray-700">
                Select Order
              </label>
              <select
                id="orderId"
                name="orderId"
                value={selectedOrderId}
                onChange={handleOrderChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md"
                disabled={isUpdating}
              >
                {orders.map((order) => (
                  <option key={order.id} value={order.id}>
                    {order.id} - {order.address?.name} ({order.status})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="newStatus" className="block text-sm font-medium text-gray-700">
                New Status
              </label>
              <select
                id="newStatus"
                name="newStatus"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md"
                disabled={isUpdating}
              >
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                disabled={isUpdating || !selectedOrderId}
              >
                {isUpdating ? "Updating..." : "Update Status"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
