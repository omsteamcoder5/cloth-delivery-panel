"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import OrderListDisplay from "../components/OrderListDisplay"
import { Clock } from "lucide-react"

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || ""
const IMAGE_URL = import.meta.env.VITE_IMAGE_URL || ""

function normalizeStatus(s) {
  return (s || "").toString().trim().toLowerCase()
}

const allowedStatuses = new Set([
  "processing",
  "shipped",
  "out for delivery",
  "out_for_delivery",
  "out-for-delivery",
])

export default function PendingDeliveries() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchPendingOrders = async () => {
      const token = localStorage.getItem("token")
      try {
        const response = await axios.get(`${BACKEND_URL}/api/v1/delivery/orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })

        // Accept either {orders: [...]} or a raw array
        const ordersData = Array.isArray(response.data)
          ? response.data
          : (response.data?.orders || [])

        const filteredAndProcessedOrders = ordersData
          .filter((order) => allowedStatuses.has(normalizeStatus(order.status)))
          .map((order) => ({
            ...order,
            items:
              order.items?.map((item) => ({
                ...item,
                image: item.image?.startsWith("http")
                  ? item.image
                  : item.image
                    ? `${IMAGE_URL}/${item.image}`
                    : null,
              })) || [],
          }))

        setOrders(filteredAndProcessedOrders)
      } catch (err) {
        console.error("Fetch failed:", err)
        setError(err.response?.data?.error || "Failed to fetch orders")
      } finally {
        setLoading(false)
      }
    }

    fetchPendingOrders()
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
        title="Active Deliveries (Processing / Out for Delivery / Shipped)"
        orders={orders}
        loading={loading}
        error={error}
        emptyMessage="No active deliveries found."
        emptyIcon={Clock}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  )
}
