"use client";
import { useState, useEffect } from "react";
import { FaPlus } from "react-icons/fa";
import axios from "axios";

export default function Page() {
  const [customers, setCustomers] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        console.log("Fetching users...");
        const response = await axios.get(
          "http://localhost:5000/api/admin-manage/"
        );
        console.log("Fetched Users:", response.data.data);
        setCustomers(response.data.data);
      } catch (error) {
        console.error("Failed to fetch users:", error.message);
      }
    };

    fetchUsers();
  }, []);

  const toggleBlockStatus = async (itemId, currentStatus) => {
    console.log("Received Item ID:", itemId); 
    console.log("Received Current Status:", currentStatus); 
    if (!itemId || !currentStatus) {
      console.error("Error: Missing itemId or currentStatus");
      return;
    }
    try {
      const action =
        currentStatus.toLowerCase() === "active" ? "block" : "active";
      const apiUrl = `http://localhost:5000/api/orders/update-item-status/${itemId}`;
      console.log("Action:", action); 
      console.log("API URL:", apiUrl); 
      const response = await axios.put(apiUrl, { action });
      console.log("API Response:", response.data.order); 
      const res = await axios.get("http://localhost:5000/api/admin-manage/");
      console.log("Fetched Users:", res.data.data);
      setCustomers(res.data.data);
    } catch (error) {
      console.error("Error updating item status:", error.message);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Block/Unblock Users</h2>
      </div>

      <table className="border-collapse w-full border border-gray-300">
        <thead>
        <tr className="bg-gray-700 text-white text-sm sm:text-base">
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.filter(
            (user, index, self) =>
              index === self.findIndex((u) => u?.userId?.email === user?.userId?.email)
          ).map((user, index) => (
            <tr
              key={index}
              className="text-center hover:bg-gray-50 transition-colors"
            >
              <td className="border p-2">{index + 1}</td>
              <td className="border p-2">{user?.userId?.name}</td>
              <td className="border p-2">{user?.userId?.email}</td>
              <td
                className={`border p-2 font-semibold ${user?.items[0].status === "Active"
                    ? "text-green-600"
                    : "text-red-600"
                  }`}
              >
                {user?.items[0].status}
              </td>
              <td className="border p-2">
                <button
                  onClick={() =>
                    toggleBlockStatus(
                      user?.items[0]?.productId?._id,
                      user?.items[0].status
                    )
                  }
                  className={`px-4 py-2 rounded text-white ${user.status === "Active" ? "bg-red-500" : "bg-green-500"
                    }`}
                >
                  {user.items[0].status === "active" ? "Block" : "Unblock"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
