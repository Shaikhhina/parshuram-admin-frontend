"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/admin-manage/");
        const uniqueOrders = Array.from(new Map(response.data.data.map(order => [order._id, order])).values());
        setOrders(uniqueOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    fetchOrders();
  }, []);

  const handleCancelOrder = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin-manage/${id}`);
      setOrders(prevOrders => prevOrders.filter(order => order._id !== id));
      toast.success("Order deleted successfully!");
    } catch (error) {
      console.error("Error deleting order:", error);
      toast.error("Failed to delete order. Please try again.");
    }
  };

  const getStatusBadge = (status) => {
    const baseStyle = "px-3 py-1 rounded-full text-sm font-semibold";
    switch (status) {
      case "Shipped": return <span className={`${baseStyle} bg-blue-100 text-blue-700`}>Shipped</span>;
      case "Pending": return <span className={`${baseStyle} bg-yellow-100 text-yellow-700`}>Pending</span>;
      case "Delivered": return <span className={`${baseStyle} bg-green-100 text-green-700`}>Delivered</span>;
      case "Cancelled": return <span className={`${baseStyle} bg-red-100 text-red-700`}>Cancelled</span>;
      default: return <span className={`${baseStyle} bg-gray-100 text-gray-700`}>{status}</span>;
    }
  };

  const convertTo12DigitNumber = (id) => {
    if (!id) return "";
    let numericId = parseInt(id.substring(0, 12), 16).toString();
    return numericId.length > 12 ? numericId.substring(0, 12) : numericId.padStart(12, "0");
  };

  const filteredOrders = orders.filter(order =>
    (order?.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || searchTerm === "") &&
    (order?.Status?.toLowerCase().includes(statusFilter.toLowerCase()) || statusFilter === "")
  );

  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
  const paginatedOrders = filteredOrders.slice((currentPage - 1) * ordersPerPage, currentPage * ordersPerPage);

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white shadow-lg rounded-lg">
      <ToastContainer position="top-right" autoClose={3000} />
      <h2 className="text-2xl font-bold mb-6 text-center">Manage Orders</h2>

      {/* Search and Filters */}
      <div className="mb-4 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by customer name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-full md:w-full"
        />
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
      <table className="w-full min-w-[1000px] border-collapse border border-gray-300">
      <thead >
            <tr className="bg-gray-700 text-white text-sm md:text-base">
              <th className="border p-3 text-left">Order ID</th>
              <th className="border p-3 text-left">Customer Name</th>
              <th className="border p-3 text-center">Status</th>
              <th className="border p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.map(order => (
              <tr key={order._id} className="text-center bg-gray-50 hover:bg-gray-100 transition">
                <td className="border p-3 text-xs">{convertTo12DigitNumber(order._id)}</td>
                <td className="border p-3 text-xs">{order?.userId?.name}</td>
                <td className="border p-3">{getStatusBadge(order?.Status)}</td>
                <td className="border p-3 flex justify-center gap-2">
                  <button onClick={() => handleCancelOrder(order._id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 text-xs">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-300 text-gray-700 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="font-semibold">Page {currentPage} of {totalPages}</span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-300 text-gray-700 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}