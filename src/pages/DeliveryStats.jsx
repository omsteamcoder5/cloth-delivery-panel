"use client"

import { useState, useEffect } from "react"
import { Clock, CheckCircle, XCircle, TrendingUp, Award } from "lucide-react"
import axios from "axios"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const BACKEND_URL = "http://localhost:5005"

export default function DeliveryStats({ deliveryPerson }) {
  const [stats, setStats] = useState({
    totalDeliveries: 0,
    onTimePercentage: 0,
    averageDeliveryTime: 0,
    cancellationRate: 0,
    rating: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [timeRange, setTimeRange] = useState("month")
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("token")
      try {
        const response = await axios.get(`${BACKEND_URL}/api/v1/delivery/orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        
        const ordersData = response.data.orders || []
        const deliveredOrders = ordersData.filter(order => order.status === "Delivered")
        const cancelledOrders = ordersData.filter(order => order.status === "Cancelled")
        
        // Calculate stats
        const totalDeliveries = deliveredOrders.length
        const totalCancelled = cancelledOrders.length
        const totalOrders = ordersData.length
        
        // Dummy calculations (replace with real data when available)
        const onTimePercentage = Math.min(95, Math.max(70, 85 + (Math.random() * 10 - 5)))
        const averageDeliveryTime = Math.min(60, Math.max(25, 35 + (Math.random() * 10 - 5)))
        const cancellationRate = totalOrders > 0 ? Math.round((totalCancelled / totalOrders) * 100) : 0
        const rating = Math.min(5, Math.max(3.5, 4.2 + (Math.random() * 0.6 - 0.3)))
        
        setStats({
          totalDeliveries,
          onTimePercentage,
          averageDeliveryTime: averageDeliveryTime.toFixed(1),
          cancellationRate,
          rating: rating.toFixed(1)
        })
        
        // Generate chart data
        const now = new Date()
        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
        const monthlyData = Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1
          const dayOrders = deliveredOrders.filter(order => {
            const orderDate = new Date(order.created_at)
            return orderDate.getDate() === day && orderDate.getMonth() === now.getMonth()
          })
          return {
            name: day.toString(),
            deliveries: dayOrders.length,
            earnings: dayOrders.length * 30
          }
        })
        
        setChartData(monthlyData)
        
      } catch (err) {
        console.error("Fetch failed:", err)
        setError(err.response?.data?.error || "Failed to fetch delivery stats")
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [timeRange])

  const StatCard = ({ title, value, icon, color, unit = "" }) => (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>{icon}</div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">
            {value}
            {unit}
            {title.includes("Percentage") || title.includes("Rate") ? "%" : ""}
          </p>
        </div>
      </div>
    </div>
  )

  const TimeRangeButton = ({ range, label, onClick, isActive }) => (
    <button
      onClick={() => onClick(range)}
      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
        isActive ? "bg-pink-600 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Delivery Performance</h1>
      </div>

      <main className="max-w-7xl mx-auto px-4 pb-8 sm:px-6 lg:px-8">
        <div className="flex justify-end mb-6">
          <div className="flex flex-wrap gap-2">
            <TimeRangeButton range="week" label="This Week" onClick={setTimeRange} isActive={timeRange === "week"} />
            <TimeRangeButton range="month" label="This Month" onClick={setTimeRange} isActive={timeRange === "month"} />
            <TimeRangeButton range="all" label="All Time" onClick={setTimeRange} isActive={timeRange === "all"} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Deliveries"
            value={stats.totalDeliveries}
            icon={<CheckCircle className="h-6 w-6 text-blue-600" />}
            color="bg-blue-500"
          />
          <StatCard
            title="On-Time Delivery"
            value={stats.onTimePercentage}
            icon={<Clock className="h-6 w-6 text-green-600" />}
            color="bg-green-500"
          />
          <StatCard
            title="Avg Delivery Time"
            value={stats.averageDeliveryTime}
            icon={<TrendingUp className="h-6 w-6 text-purple-600" />}
            color="bg-purple-500"
            unit=" mins"
          />
          <StatCard
            title="Cancellation Rate"
            value={stats.cancellationRate}
            icon={<XCircle className="h-6 w-6 text-red-600" />}
            color="bg-red-500"
          />
          <StatCard
            title="Customer Rating"
            value={stats.rating}
            icon={<Award className="h-6 w-6 text-yellow-600" />}
            color="bg-yellow-500"
            unit="/5"
          />
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Performance Insights</h2>
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
              </div>
            ) : error ? (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <XCircle className="h-5 w-5 text-red-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">On-Time Delivery</h3>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-green-500 h-4 rounded-full"
                      style={{ width: `${stats.onTimePercentage}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {stats.onTimePercentage}% of your deliveries were on time (
                    {stats.totalDeliveries - Math.round((stats.totalDeliveries * stats.onTimePercentage) / 100)} late
                    deliveries)
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Delivery Performance</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="deliveries" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Customer Rating</h3>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`h-6 w-6 ${star <= Math.round(stats.rating) ? "text-yellow-500" : "text-gray-300"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-gray-600 text-sm">
                      {stats.rating} out of 5 ({stats.totalDeliveries} ratings)
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Average Delivery Time</h3>
                  <p className="text-gray-600">
                    Your average delivery time is{" "}
                    <span className="font-semibold">{stats.averageDeliveryTime} minutes</span>.
                    {stats.averageDeliveryTime < 45
                      ? " That's faster than the company average of 45 minutes. Great job!"
                      : " Try to improve this to match the company average of 45 minutes."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}