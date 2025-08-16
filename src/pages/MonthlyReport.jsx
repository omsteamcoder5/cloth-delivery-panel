"use client"

import { useState, useEffect, useMemo } from "react"
import { FileText, XCircle, Download, TrendingUp, Calendar, Filter, BarChart3 } from "lucide-react"
import axios from "axios"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const BACKEND_URL = "http://localhost:5005"

export default function MonthlyReport() {
  const [reportData, setReportData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7))
  const [sortBy, setSortBy] = useState("date")
  const [sortOrder, setSortOrder] = useState("asc")
  const [filterWeekend, setFilterWeekend] = useState(false)
  const [viewMode, setViewMode] = useState("table") // 'table' or 'chart'

  useEffect(() => {
    const fetchMonthlyData = async () => {
      const token = localStorage.getItem("token")
      try {
        const response = await axios.get(`${BACKEND_URL}/api/v1/delivery/orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        
        const ordersData = response.data.orders || []
        const [year, month] = selectedMonth.split("-").map(Number)
        
        // Filter orders for the selected month
        const monthOrders = ordersData.filter(order => {
          const orderDate = new Date(order.created_at)
          return (
            orderDate.getFullYear() === year &&
            orderDate.getMonth() + 1 === month &&
            order.status === "Delivered"
          )
        })
        
        // Generate daily data
        const daysInMonth = new Date(year, month, 0).getDate()
        const dailyData = []
        
        for (let day = 1; day <= daysInMonth; day++) {
          const date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
          const dayOrders = monthOrders.filter(order => {
            const orderDate = new Date(order.created_at)
            return orderDate.getDate() === day
          })
          
          dailyData.push({
            date,
            deliveries: dayOrders.length,
            earnings: dayOrders.length * 30,
            avg_time_minutes: dayOrders.length > 0 
              ? Math.min(60, Math.max(25, 35 + (Math.random() * 10 - 5))) // Random time for demo
              : 0,
            day: new Date(date).toLocaleDateString("en-US", { weekday: "short" })
          })
        }
        
        setReportData(dailyData)
      } catch (err) {
        console.error("Fetch failed:", err)
        setError(err.response?.data?.error || "Failed to fetch monthly report data")
      } finally {
        setLoading(false)
      }
    }

    fetchMonthlyData()
  }, [selectedMonth])

  const filteredAndSortedData = useMemo(() => {
    let filtered = [...reportData]

    if (filterWeekend) {
      filtered = filtered.filter((item) => {
        const dayOfWeek = new Date(item.date).getDay()
        return dayOfWeek !== 0 && dayOfWeek !== 6 // Exclude Sunday (0) and Saturday (6)
      })
    }

    filtered.sort((a, b) => {
      let aVal = a[sortBy]
      let bVal = b[sortBy]

      if (sortBy === "date") {
        aVal = new Date(aVal)
        bVal = new Date(bVal)
      }

      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1
      } else {
        return aVal < bVal ? 1 : -1
      }
    })

    return filtered
  }, [reportData, sortBy, sortOrder, filterWeekend])

  const summaryStats = useMemo(() => {
    if (filteredAndSortedData.length === 0) return null

    const totalDeliveries = filteredAndSortedData.reduce((sum, item) => sum + item.deliveries, 0)
    const totalEarnings = filteredAndSortedData.reduce((sum, item) => sum + item.earnings, 0)
    const avgDeliveries = totalDeliveries / filteredAndSortedData.length
    const avgEarnings = totalEarnings / filteredAndSortedData.length
    const avgTime = filteredAndSortedData.reduce((sum, item) => sum + item.avg_time_minutes, 0) / filteredAndSortedData.length

    const bestDay = filteredAndSortedData.reduce((best, current) => 
      current.earnings > best.earnings ? current : best
    )

    return {
      totalDeliveries,
      totalEarnings,
      avgDeliveries: Math.round(avgDeliveries * 10) / 10,
      avgEarnings: Math.round(avgEarnings),
      avgTime: Math.round(avgTime * 10) / 10,
      bestDay,
      workingDays: filteredAndSortedData.length,
    }
  }, [filteredAndSortedData])

  const handleMonthChange = (e) => {
    setSelectedMonth(e.target.value)
  }

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(field)
      setSortOrder("asc")
    }
  }

  const handleExport = () => {
    const csvContent = [
      ["Date", "Day", "Deliveries", "Earnings (₹)", "Avg Time (min)"],
      ...filteredAndSortedData.map((row) => [row.date, row.day, row.deliveries, row.earnings, row.avg_time_minutes]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `monthly-report-${selectedMonth}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900">Monthly Delivery Report</h1>
        <button
          onClick={handleExport}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
        >
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label htmlFor="month-select" className="block text-sm font-medium text-gray-700 mb-1">
              <Calendar className="inline h-4 w-4 mr-1" />
              Select Month
            </label>
            <input
              type="month"
              id="month-select"
              value={selectedMonth}
              onChange={handleMonthChange}
              className="w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Filter className="inline h-4 w-4 mr-1" />
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md"
            >
              <option value="date">Date</option>
              <option value="deliveries">Deliveries</option>
              <option value="earnings">Earnings</option>
              <option value="avg_time_minutes">Avg Time</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">View</label>
            <div className="flex space-x-2">
              <button
                onClick={() => setViewMode("table")}
                className={`px-3 py-2 text-sm rounded-md ${viewMode === "table" ? "bg-pink-600 text-white" : "bg-gray-200 text-gray-700"}`}
              >
                Table
              </button>
              <button
                onClick={() => setViewMode("chart")}
                className={`px-3 py-2 text-sm rounded-md ${viewMode === "chart" ? "bg-pink-600 text-white" : "bg-gray-200 text-gray-700"}`}
              >
                <BarChart3 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="filter-weekend"
            checked={filterWeekend}
            onChange={(e) => setFilterWeekend(e.target.checked)}
            className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
          />
          <label htmlFor="filter-weekend" className="ml-2 block text-sm text-gray-700">
            Exclude weekends
          </label>
        </div>
      </div>

      {summaryStats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Deliveries</p>
                <p className="text-2xl font-semibold text-gray-900">{summaryStats.totalDeliveries}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-pink-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                <p className="text-2xl font-semibold text-gray-900">₹{summaryStats.totalEarnings.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Avg Daily Deliveries</p>
                <p className="text-2xl font-semibold text-gray-900">{summaryStats.avgDeliveries}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Best Day</p>
                <p className="text-lg font-semibold text-gray-900">{summaryStats.bestDay.date}</p>
                <p className="text-sm text-gray-500">₹{summaryStats.bestDay.earnings}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-6">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
          </div>
        ) : error ? (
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
        ) : filteredAndSortedData.length === 0 ? (
          <div className="text-center py-12 px-6">
            <FileText className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No report data available.</h3>
            <p className="text-gray-500">Try selecting a different month or check back later.</p>
          </div>
        ) : viewMode === "table" ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort("date")}
                  >
                    Date {sortBy === "date" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Day
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort("deliveries")}
                  >
                    Deliveries {sortBy === "deliveries" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort("earnings")}
                  >
                    Earnings (₹) {sortBy === "earnings" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort("avg_time_minutes")}
                  >
                    Avg. Time (min) {sortBy === "avg_time_minutes" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAndSortedData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.day}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.deliveries}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ₹{row.earnings.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.avg_time_minutes.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Daily Performance</h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={filteredAndSortedData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                  <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="deliveries" name="Deliveries" fill="#8884d8" />
                  <Bar yAxisId="right" dataKey="earnings" name="Earnings (₹)" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}