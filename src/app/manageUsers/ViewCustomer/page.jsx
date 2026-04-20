"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function ViewCustomer() {
  const [customers, setCustomers] = useState([]);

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

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center sm:text-left">
        Customers List
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[400px] border-collapse border border-gray-300 shadow-md">
          <thead>
            <tr className="bg-gray-700 text-white text-sm sm:text-base">
              {["ID", "Name", "Gmail", "Status"].map((header) => (
                <th key={header} className="border p-2 sm:p-3 text-center font-semibold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers
              .filter(
                (user, index, self) =>
                  index === self.findIndex((u) => u?.userId?.email === user?.userId?.email)
              )
              .map((user, index) => (
                <tr key={index} className="text-center hover:bg-gray-50 transition">
                  <td className="border p-2 text-xs sm:text-sm">{index + 1}</td>
                  <td className="border p-2 text-xs sm:text-sm">{user?.userId?.name}</td>
                  <td className="border p-2 text-xs sm:text-sm">{user?.userId?.email}</td>
                  <td
                    className={`border p-2 text-xs sm:text-sm font-bold ${
                      user.items[0].status === "Blocked" ? "text-red-500" : "text-green-500"
                    }`}
                  >
                    {user?.items[0]?.status}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
