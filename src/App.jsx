// App.jsx
import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import AppLayout from "./app-layout";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./components/Dashboard";
import Earnings from "./pages/Earnings"; 
import DeliveryStats from "./pages/DeliveryStats"; 
import HelpGuidelines from "./pages/HelpGuidelines"; 
 import PendingDeliveries from "./pages/PendingDeliveries"; 
 import AssignedOrders from "./pages/AssignedOrders"; 
 import DeliveredOrders from "./pages/DeliveredOrders"; 
 import CancelledOrders from "./pages/CancelledOrders"; 
 import UpdateStatus from "./pages/UpdateStatus"; 
 import Reschedule from "./pages/Reschedule"; 
 import MonthlyReport from "./pages/MonthlyReport"; 
import ReportIssue from "./pages/ReportIssue"; 
 import ContactCustomer from "./pages/ContactCustomer"; 
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  const [deliveryPerson, setDeliveryPerson] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (person) => {
    setDeliveryPerson(person);
    localStorage.setItem("deliveryPerson", JSON.stringify(person));
    navigate("/dashboard");
  };

  const handleLogout = () => {
    setDeliveryPerson(null);
    localStorage.removeItem("deliveryPerson");
    localStorage.removeItem("token");
    navigate("/login"); // <- redirect to login
  };

  useEffect(() => {
    const stored = localStorage.getItem("deliveryPerson");
    if (stored) setDeliveryPerson(JSON.parse(stored));
  }, []);

  if (!deliveryPerson) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route
        element={<AppLayout deliveryPerson={deliveryPerson} onLogout={handleLogout} />}
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        
        <Route path="/dashboard" element={<Dashboard deliveryPerson={deliveryPerson} />} />
         <Route path="/earnings" element={<Earnings deliveryPerson={deliveryPerson} />} /> 
         <Route path="/DeliveryStats" element={<DeliveryStats deliveryPerson={deliveryPerson} />} /> 
         <Route path="/HelpGuidelines" element={<HelpGuidelines deliveryPerson={deliveryPerson} />} /> 
         <Route path="/ReportIssue" element={<ReportIssue deliveryPerson={deliveryPerson} />} /> 
         <Route path="/PendingDeliveries" element={<PendingDeliveries deliveryPerson={deliveryPerson} />} /> 
         <Route path="/AssignedOrders" element={<AssignedOrders deliveryPerson={deliveryPerson} />} /> 
         <Route path="/DeliveredOrders" element={<DeliveredOrders deliveryPerson={deliveryPerson} />} /> 
         <Route path="/CancelledOrders" element={<CancelledOrders deliveryPerson={deliveryPerson} />} /> 
         <Route path="/UpdateStatus" element={<UpdateStatus deliveryPerson={deliveryPerson} />} /> 
         <Route path="/Reschedule" element={<Reschedule deliveryPerson={deliveryPerson} />} /> 
         <Route path="/MonthlyReport" element={<MonthlyReport deliveryPerson={deliveryPerson} />} /> 

         <Route path="/ContactCustomer" element={<ContactCustomer deliveryPerson={deliveryPerson} />} /> 
         <Route path="/profile" element={<ProfilePage deliveryPerson={deliveryPerson} />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
