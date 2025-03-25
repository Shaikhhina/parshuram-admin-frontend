
"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaBars,
  FaTimes,
  FaClipboardList,
  FaBoxOpen,
  FaUsers,
  FaMoneyBillWave,
  FaTags,
  FaSignOutAlt
} from "react-icons/fa";
import { FaUsersCog, FaUserTie, FaChartLine } from "react-icons/fa";
import { IoMdAddCircleOutline } from "react-icons/io";

export default function Sidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  const [dropdowns, setDropdowns] = useState({
    orders: false,
    users: false,
    deliveryBoy: false,
    payments: false,
    products: true, // Set products dropdown to open by default
  });

  // Toggle Dropdowns
  const toggleDropdown = (key) => {
    setDropdowns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Handle navigation with active state
  const handleNavigation = (href) => {
    router.push(href);
    // Keep sidebar open on mobile when navigating
    setIsSidebarOpen(true);
  };

  // In the return statement, update the links section:
  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-900 text-white p-3 rounded-lg shadow-lg hover:scale-110 transition-all"
      >
        {isSidebarOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform transition-transform duration-300 bg-gray-900 text-white p-5 w-64 md:w-72 lg:w-64 z-40 shadow-xl ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:relative md:translate-x-0 md:flex md:flex-col`}
      >
        {/* Title */}
        <h2 className="text-2xl font-bold text-blue-400 mb-6">Admin Panel</h2>

        <ul className="space-y-2 flex-grow">
          {/* Dashboard */}
          <li>
            <Link
              href="/"
              className="flex items-center space-x-2 p-3 rounded-lg transition-all duration-300 hover:bg-gray-800 hover:scale-105"
            >
              <FaBoxOpen className="text-green-400" />
              <span>Dashboard</span>
            </Link>
          </li>

          {/* Sections with Dropdowns */}
          {[
            {
              key: "products",
              title: "Manage Products",
              icon: <IoMdAddCircleOutline className="text-orange-400" />,
              links: [
                { href: "/manageProducts/AddProducts", text: "Add Products" },
                { href: "/manageProducts/ProductList", text: "Products List" },
              ],
            },
            {
              key: "orders",
              title: "Manage Orders",
              icon: <FaClipboardList className="text-blue-400" />,
              links: [
                { href: "/orders/view", text: "View Orders" },
                { href: "/orders/update", text: "Update Order Status" },
                // { href: "/orders/cancel", text: "Cancel Order" },
              ],
            },
            {
              key: "users",
              title: "Manage Users",
              icon: <FaUsers className="text-red-400" />,
              links: [
                { href: "/manageUsers/ViewCustomer", text: "View Customers" },
                { href: "/manageUsers/BlockUnblockUser", text: "Block/Unblock Users" },
              ],
            },
            {
              key: "deliveryBoy",
              title: "Manage Delivery",
              icon: <FaUserTie className="text-red-400" />,
              links: [
                { href: "/manageDeliveryBoy/AddDeliveryBoy", text: "Add Delivery Boy" },
                { href: "/manageDeliveryBoy/ViewDeliveryBoy", text: "View Delivery Boy" },
              ],
            },
            {
              key: "payments",
              title: "Manage Payments",
              icon: <FaMoneyBillWave className="text-green-400" />,
              links: [{ href: "/managePayment", text: "Manage Payments" }],
            },
          ].map(({ key, title, icon, links }) => (
            <li key={key}>
              <button
                onClick={() => toggleDropdown(key)}
                className="flex items-center justify-between w-full p-3 rounded-lg transition-all duration-300 hover:bg-gray-800 hover:scale-105"
              >
                <span className="flex items-center space-x-2">{icon}<span>{title}</span></span>
                {dropdowns[key] ? <FaTimes /> : <FaBars />}
              </button>

              {/* Dropdown Links - Updated with onClick handler */}
              <ul className={`ml-6 mt-2 space-y-2 transition-all duration-300 ${dropdowns[key] ? "opacity-100 max-h-screen" : "opacity-0 max-h-0 overflow-hidden"
                }`}>
                {links.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="flex items-center space-x-2 p-3 rounded-lg transition-all duration-300 hover:bg-gray-800 hover:scale-105"
                      onClick={() => setIsSidebarOpen(true)} // Keep sidebar open on mobile
                    >
                      <span className="text-gray-500">➤</span>
                      <span>{link.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}