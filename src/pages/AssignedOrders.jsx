"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import OrderListDisplay from "../components/OrderListDisplay"
import { Package } from "lucide-react"

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || ""
const IMAGE_URL = import.meta.env.VITE_IMAGE_URL || ""

function getCurrentDeliveryIdFromToken() {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
  if (!token) return null
  try {
    const payload = JSON.parse(atob(token.split(".")[1] || ""))
    // Try common claim names your backend might use
    return (
      payload.delivery_id ||
      payload.deliveryId ||
      payload.user_id ||
      payload.userId ||
      payload.sub ||
      payload.id ||
      null
    )
  } catch {
    return null
  }
}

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

        // Handle both {orders: [...]} or direct array
        const ordersData = Array.isArray(response.data)
          ? response.data
          : (response.data?.orders || [])

        // If backend already returns only this courier's orders, this does nothing harmful.
        // If backend returns all orders, we filter by the current courier's id from the JWT.
        const me = getCurrentDeliveryIdFromToken()
        const onlyMine = me
          ? ordersData.filter((o) => {
              const oid =
                o.delivery_id || o.deliveryId || o.delivery?.id || o.assigned_to || o.assignee_id
              return String(oid) === String(me)
            })
          : ordersData

        // Normalize item image URLs
        const normalized = onlyMine.map((order) => ({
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

        setOrders(normalized)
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
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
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
        title="All Assigned Orders"
        orders={orders}
        loading={loading}
        error={error}
        emptyMessage="No orders assigned to you yet."
        emptyIcon={Package}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  )
}
