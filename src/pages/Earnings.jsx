"use client"

import { useState, useEffect } from "react"
import { DollarSign, Calendar, CreditCard, TrendingUp, XCircle } from "lucide-react"
import axios from "axios"

const BACKEND_URL = "http://localhost:5005"

export default function Earnings({ deliveryPerson }) {
  const [earnings, setEarnings] = useState({
    today: 0,
    thisWeek: 0,
    thisMonth: 0,
    total: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [timeRange, setTimeRange] = useState("month")
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    const fetchEarningsData = async () => {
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
        
        // Calculate earnings
        const now = new Date()
        const today = new Date(now.setHours(0, 0, 0, 0))
        const thisWeek = new Date(now.setDate(now.getDate() - now.getDay()))
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1)
        
        const todayEarnings = deliveredOrders
          .filter(order => new Date(order.created_at) >= today)
          .length * 30
          
        const weekEarnings = deliveredOrders
          .filter(order => new Date(order.created_at) >= thisWeek)
          .length * 30
          
        const monthEarnings = deliveredOrders
          .filter(order => new Date(order.created_at) >= thisMonth)
          .length * 30
          
        const totalEarnings = deliveredOrders.length * 30
        
        setEarnings({
          today: todayEarnings,
          thisWeek: weekEarnings,
          thisMonth: monthEarnings,
          total: totalEarnings
        })
        
        // Generate transactions
        const recentDeliveries = deliveredOrders
          .slice(0, 5)
          .map(order => ({
            order_id: order.id,
            date: order.created_at,
            status: "completed",
            amount: 30
          }))
          
        setTransactions(recentDeliveries)
        
      } catch (err) {
        console.error("Fetch failed:", err)
        setError(err.response?.data?.error || "Failed to fetch earnings data")
      } finally {
        setLoading(false)
      }
    }

    fetchEarningsData()
  }, [])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const StatCard = ({ title, value, icon, color }) => (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>{icon}</div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">₹{value}</p>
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
    <div className="font-sans">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900">My Earnings</h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Today"
            value={earnings.today}
            icon={<Calendar className="h-6 w-6 text-blue-600" />}
            color="bg-blue-500"
          />
          <StatCard
            title="This Week"
            value={earnings.thisWeek}
            icon={<TrendingUp className="h-6 w-6 text-purple-600" />}
            color="bg-purple-500"
          />
          <StatCard
            title="This Month"
            value={earnings.thisMonth}
            icon={<CreditCard className="h-6 w-6 text-green-600" />}
            color="bg-green-500"
          />
          <StatCard
            title="Total"
            value={earnings.total}
            icon={<DollarSign className="h-6 w-6 text-yellow-600" />}
            color="bg-yellow-500"
          />
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 sm:mb-0">Recent Transactions</h2>
            <div className="flex flex-wrap gap-2">
              <TimeRangeButton range="week" label="This Week" onClick={setTimeRange} isActive={timeRange === "week"} />
              <TimeRangeButton
                range="month"
                label="This Month"
                onClick={setTimeRange}
                isActive={timeRange === "month"}
              />
              <TimeRangeButton range="all" label="All Time" onClick={setTimeRange} isActive={timeRange === "all"} />
            </div>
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
          ) : transactions.length === 0 ? (
            <div className="text-center py-12 px-6">
              <CreditCard className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
              <p className="text-gray-500">You don't have any transactions in this time period.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              <div className="grid grid-cols-12 px-6 py-3 bg-gray-50 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="col-span-3">Order ID</div>
                <div className="col-span-3">Date</div>
                <div className="col-span-3">Status</div>
                <div className="col-span-3 text-right">Amount</div>
              </div>
              {transactions.map((txn, index) => (
                <div key={index} className="grid grid-cols-12 px-6 py-4 hover:bg-gray-50">
                  <div className="col-span-3 font-medium text-gray-900">{txn.order_id}</div>
                  <div className="col-span-3 text-gray-600">{formatDate(txn.date)}</div>
                  <div className="col-span-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        txn.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : txn.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {txn.status}
                    </span>
                  </div>
                  <div className="col-span-3 text-right font-semibold">₹{txn.amount}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}