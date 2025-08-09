"use client"

import React, { useState, useEffect } from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom"
import AppLayout from "./app-layout"
import LoginPage from "./pages/LoginPage" // Assuming LoginPage.jsx is in src/pages
import "./index.css"

function App() {
  const [deliveryPerson, setDeliveryPerson] = useState(null)
  const navigate = useNavigate()

  // Check for token/user in localStorage on initial load
  useEffect(() => {
    const storedToken = localStorage.getItem("token")
    // In a real app, you'd validate this token with your backend
    // For now, we'll just assume if a token exists, the user is "logged in"
    if (storedToken) {
      // You might fetch user details here based on the token
      // For this example, we'll use a dummy user
      setDeliveryPerson({ name: "Anil Singh" })
    }
  }, [])

  const handleLogin = (deliveryData) => {
    setDeliveryPerson(deliveryData)
    navigate("/dashboard") // Redirect to dashboard after successful login
  }

  const handleLogout = () => {
    localStorage.removeItem("token") // Clear token from storage
    setDeliveryPerson(null) // Clear user state
    navigate("/login") // Redirect to login page
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
      {/* Protected routes using AppLayout */}
      <Route
        path="/*" // Catch all other routes to apply AppLayout
        element={<AppLayout deliveryPerson={deliveryPerson} onLogout={handleLogout} />}
      />
    </Routes>
  )
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>,
)
