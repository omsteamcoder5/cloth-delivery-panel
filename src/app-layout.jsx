// app-layout.jsx
import { Outlet } from "react-router-dom"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import {
  Package, Truck, Clock, CheckCircle, XCircle, TrendingUp, LifeBuoy,
  RefreshCw, Calendar, DollarSign, BarChart2, FileText, Phone, AlertCircle, HelpCircle,
} from "lucide-react"

const sidebarItems = [
  {
    title: "Orders",
    icon: <Package className="h-5 w-5" />,
    items: [
      { name: "Dashboard", href: "/dashboard", icon: <Package className="h-4 w-4" /> },
      { name: "Assigned Orders", href: "/AssignedOrders", icon: <Truck className="h-4 w-4" /> },
      { name: "Pending Deliveries", href: "/PendingDeliveries", icon: <Clock className="h-4 w-4" /> },
      { name: "Delivered Orders", href: "/DeliveredOrders", icon: <CheckCircle className="h-4 w-4" /> },
      { name: "Cancelled Orders", href: "/CancelledOrders", icon: <XCircle className="h-4 w-4" /> },
    ],
  },
  {
    title: "Delivery Actions",
    icon: <Truck className="h-5 w-5" />,
    items: [
      { name: "Update Status", href: "/UpdateStatus", icon: <RefreshCw className="h-4 w-4" /> },
      { name: "Reschedule", href: "/Reschedule", icon: <Calendar className="h-4 w-4" /> },
    ],
  },
  {
    title: "Performance",
    icon: <TrendingUp className="h-5 w-5" />,
    items: [
      { name: "My Earnings", href: "/earnings", icon: <DollarSign className="h-4 w-4" /> },
      { name: "Delivery Stats", href: "/DeliveryStats", icon: <BarChart2 className="h-4 w-4" /> },
      { name: "Monthly Report", href: "/MonthlyReport", icon: <FileText className="h-4 w-4" /> },
    ],
  },
  {
    title: "Support",
    icon: <LifeBuoy className="h-5 w-5" />,
    items: [
      { name: "Contact Customer", href: "/ContactCustomer", icon: <Phone className="h-4 w-4" /> },
      { name: "Report Issue", href: "/ReportIssue", icon: <AlertCircle className="h-4 w-4" /> },
      { name: "Help Center", href: "/HelpGuidelines", icon: <HelpCircle className="h-4 w-4" /> },
    ],
  },
]

export default function AppLayout({ deliveryPerson, onLogout }) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar deliveryPerson={deliveryPerson} onLogout={onLogout} />
      <Sidebar sidebarItems={sidebarItems} />
      <div className="ml-64 pt-16">
        {/* All route pages render here */}
        <Outlet />
      </div>
    </div>
  )
}
