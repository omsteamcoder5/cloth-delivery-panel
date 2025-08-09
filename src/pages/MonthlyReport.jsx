"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { FileText, XCircle } from "lucide-react"

const BACKEND_URL = "http://localhost:5005"

export default function MonthlyReport() {
  const [reportData, setReportData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7)) // YYYY-MM

  useEffect(() => {
    const fetchMonthlyReport = async () => {
      setLoading(true)
      setError("")
      const token = localStorage.getItem("token")
      try {
        const response = await axios.get(`${BACKEND_URL}/api/v1/delivery/reports/monthly?month=${selectedMonth}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        setReportData(response.data.report || [])
      } catch (err) {
        console.error("Fetch failed:", err)
        setError(err.response?.data?.error || "Failed to fetch monthly report")
      } finally {
        setLoading(false)
      }
    }

    fetchMonthlyReport()
  }, [selectedMonth])

  const handleMonthChange = (e) => {
    setSelectedMonth(e.target.value)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Monthly Delivery Report</h1>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="mb-6 flex items-center justify-between">
          <label htmlFor="month-select" className="block text-sm font-medium text-gray-700">
            Select Month:
          </label>
          <input
            type="month"
            id="month-select"
            value={selectedMonth}
            onChange={handleMonthChange}
            className="mt-1 block w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md"
          />
        </div>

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
        ) : reportData.length === 0 ? (
          <div className="text-center py-12 px-6">
            <FileText className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No report data available.</h3>
            <p className="text-gray-500">Try selecting a different month or check back later.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Date
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Deliveries
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Earnings (₹)
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Avg. Time (min)
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reportData.map((row, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.deliveries}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{row.earnings.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.avg_time_minutes.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
