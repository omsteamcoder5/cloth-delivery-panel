// Sidebar.jsx
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const Sidebar = ({ sidebarItems }) => {
  const location = useLocation();

  const [processingCount, setProcessingCount] = useState(0);
  const [pendingBucketCount, setPendingBucketCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setProcessingCount(0);
          setPendingBucketCount(0);
          return;
        }

        const res = await fetch("http://localhost:5005/api/v1/delivery/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          setProcessingCount(0);
          setPendingBucketCount(0);
          return;
        }

        const data = await res.json();
        const orders = Array.isArray(data) ? data : (data?.orders || []);

        const norm = (s) =>
          String(s ?? "")
            .replace(/[_-]/g, " ")
            .trim()
            .toLowerCase();

        const inPendingBucket = (s) => {
          const n = norm(s);
          return n === "processing" || n === "out for delivery" || n === "shipped";
        };

        let proc = 0;
        let bucket = 0;

        for (const o of orders) {
          const st = norm(o?.status);
          if (st === "processing") proc += 1;
          if (inPendingBucket(st)) bucket += 1;
        }

        setProcessingCount(proc);
        setPendingBucketCount(bucket);
      } catch (e) {
        console.error("Failed to fetch sidebar counts:", e);
        setProcessingCount(0);
        setPendingBucketCount(0);
      }
    };

    fetchCounts();
  }, []);

  // Small badge chip
  const Badge = ({ value }) =>
    value > 0 ? (
      <span className="ml-auto inline-flex items-center justify-center rounded-full bg-red-500 text-white text-xs min-w-5 h-5 px-2">
        {value}
      </span>
    ) : null;

  // Map an item to a badge value
  const getBadgeForItem = (item) => {
    // Match by route (preferred) or by label fallback
    const href = String(item?.href || "").toLowerCase();
    const name = String(item?.name || "").toLowerCase();

    if (href === "/assignedorders" || name === "assigned orders") {
      return processingCount;
    }
    if (href === "/pendingdeliveries" || name === "pending deliveries") {
      return pendingBucketCount;
    }
    return 0;
  };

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
              {section.items.map((item, itemIndex) => {
                const badgeVal = getBadgeForItem(item);
                return (
                  <li key={itemIndex}>
                    <NavLink
                      to={item.href}
                      end
                      className={({ isActive }) =>
                        `flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium ${
                          isActive
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-100"
                        }`
                      }
                    >
                      <span className="mr-3">{item.icon}</span>
                      <span className="truncate">{item.name}</span>
                      <Badge value={badgeVal} />
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
