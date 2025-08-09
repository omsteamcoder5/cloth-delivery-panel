// Sidebar.jsx
import { NavLink, useLocation } from "react-router-dom";
import { Truck } from "lucide-react";

const Sidebar = ({ sidebarItems }) => {
  // Optional: still available if you need it for anything else
  const location = useLocation();

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-20 pt-16">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          
          <h1 className="font-bold text-lg text-gray-800">Delivery Panel</h1>
        </div>
      </div>

      <div className="h-full overflow-y-auto pb-20">
        {sidebarItems.map((section, index) => (
          <div key={index} className="mb-4 px-4 pt-4">
            <div className="flex items-center text-gray-500 uppercase text-xs font-semibold mb-2 px-2">
              {section.icon}
              <span className="ml-2">{section.title}</span>
            </div>

            <ul className="space-y-1">
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <NavLink
                    to={item.href}
                    end // exact match; remove if you want prefix matches
                    className={({ isActive }) =>
                      `flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                        isActive
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`
                    }
                  >
                    <span className="mr-3">{item.icon}</span>
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
