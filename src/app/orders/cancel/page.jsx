"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/admin-manage/");
        setOrders(response.data.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  const handleCancelOrder = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin-manage/${id}`);
      setOrders((prevOrders) => prevOrders.filter((order) => order._id !== id));

      toast.success("Order deleted successfully!");
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Failed to delete order. Please try again.");
    }
  };

  const getStatusBadge = (status) => {
    const baseStyle = "px-3 py-1 rounded-full text-sm font-semibold";
    switch (status) {
      case "Shipped":
        return <span className={`${baseStyle} bg-blue-100 text-blue-700`}>Shipped</span>;
      case "Pending":
        return <span className={`${baseStyle} bg-yellow-100 text-yellow-700`}>Pending</span>;
      case "Delivered":
        return <span className={`${baseStyle} bg-green-100 text-green-700`}>Delivered</span>;
      case "Cancelled":
        return <span className={`${baseStyle} bg-red-100 text-red-700`}>Cancelled</span>;
      default:
        return <span className={`${baseStyle} bg-gray-100 text-gray-700`}>{status}</span>;
    }
  };

  const convertTo12DigitNumber = (id) => {
    if (!id) return "";
    let numericId = parseInt(id.substring(0, 12), 16).toString();
    return numericId.length > 12 ? numericId.substring(0, 12) : numericId.padStart(12, "0");
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Toaster Container */}
      <ToastContainer position="top-right" autoClose={3000} />
      <h2 className="text-2xl font-bold mb-6 text-center sm:text-left">Manage Orders</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead >
            <tr className="bg-gray-700 text-white">
              {["Order ID", "Customer", "Status", "Actions"].map((header) => (
                <th key={header} className="border p-4">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order._id} className="text-center bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
                <td className="border border-gray-300 p-3 text-xs sm:text-sm">{convertTo12DigitNumber(order._id)}</td>
                <td className="border border-gray-300 p-3 text-xs sm:text-sm">{order?.userId?.name}</td>
                <td className="border border-gray-300 p-3">{getStatusBadge(order?.Status)}</td>
                <td className="border border-gray-300 p-3">
                  <button
                    onClick={() => handleCancelOrder(order?._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 text-xs sm:text-sm"
                  >
                    Delete Order
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
