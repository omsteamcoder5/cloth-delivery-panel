"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import OrderListDisplay from "../components/OrderListDisplay"
import { Package } from "lucide-react"

const BACKEND_URL = "http://localhost:5005"

export default function AssignedOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchAssignedOrders = async () => {
      const token = localStorage.getItem("token")
      try {
        const response = await axios.get(`${BACKEND_URL}/api/v1/delivery/orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        const ordersData = response.data.orders || []

        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const filteredAndProcessedOrders = ordersData
          .filter((order) => {
            const orderDate = new Date(order.created_at)
            return (
              orderDate >= today &&
              (order.status === "Processing")
            )
          })
          .map((order) => ({
            ...order,
            items:
              order.items?.map((item) => ({
                ...item,
                image: item.image?.startsWith("http")
                  ? item.image
                  : item.image
                    ? `${BACKEND_URL}/uploads/products/${item.image}`
                    : null,
              })) || [],
          }))
        setOrders(filteredAndProcessedOrders)
      } catch (err) {
        console.error("Fetch failed:", err)
        setError(err.response?.data?.error || "Failed to fetch assigned orders")
      } finally {
        setLoading(false)
      }
    }

    fetchAssignedOrders()
  }, [])

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/delivery/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        // Update the local state to reflect the status change
        setOrders((prevOrders) =>
          prevOrders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)),
        )
      } else {
        throw new Error("Failed to update status on backend.")
      }
    } catch (err) {
      console.error("Failed to update status:", err)
      setError("Failed to update status. Please try again.")
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <OrderListDisplay
        title="Today's Assigned Orders (Pending & Processing)"
        orders={orders}
        loading={loading}
        error={error}
        emptyMessage="No pending or processing assigned orders for today."
        emptyIcon={Package}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  )
}
