"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

function ViewDeliveryBoy() {
  const [deliveryBoys, setDeliveryBoys] = useState([]); // Ensure initial state is an array
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  useEffect(() => {
    const fetchDeliveryBoys = async () => {
      try {
        console.log("Fetching delivery boys...");
        const response = await axios.get("http://localhost:5000/api/delivery/delivery-boys");

        console.log("API Response Data:", response.data.data);
        setDeliveryBoys(response.data.data);
        console.log("State Updated:", response.data);
      } catch (error) {
        console.error("Error fetching delivery boys:", error);
      }
    };

    fetchDeliveryBoys();
  }, []);

  useEffect(() => {
    console.log("Updated Delivery Boys:", deliveryBoys);
  }, [deliveryBoys]);

  
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this delivery boy?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/deliveryBoy/delivery-boys/${id}`);

      // ✅ Success Toast
      toast.success("✅ Delivery boy deleted successfully!");

      // ✅ Update state
      setDeliveryBoys((prev) => prev.filter((boy) => boy._id !== id));
    } catch (error) {
      console.error("Error deleting delivery boy:", error.response?.data || error.message);

      // ✅ Show toast based on error type
      const errorMessage = error.response?.data?.message || "Failed to delete delivery boy. Try again!";
      
      if (errorMessage.includes("active orders")) {
        toast.error("❌ Cannot delete: Delivery boy has active orders.");
      } else {
        toast.error(`⚠️ ${errorMessage}`);
      }
    }
  };
  
  const convertTo12DigitNumber = (id) => {
    if (!id) return "";
    let numericId = parseInt(id.substring(0, 12), 16).toString();
    return numericId.length > 12 ? numericId.substring(0, 12) : numericId.padStart(12, "0");
  };

  const filteredDeliveryBoy = deliveryBoys.filter((deliveryBoy) => {
    const convertedId = convertTo12DigitNumber(deliveryBoy?._id); // Ensure proper conversion
    const originalId = String(deliveryBoy?._id); // Convert ObjectId to string

    return (
      convertedId.includes(searchTerm) ||
      originalId.includes(searchTerm) ||
      deliveryBoy?.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (deliveryBoy?.items?.length > 0 &&
        deliveryBoy.items[0]?.productId?.productName?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      deliveryBoy?.pincodes?.some((pincode) => String(pincode).includes(searchTerm)) ||
      deliveryBoy?.areas?.join(", ").toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // ✅ Apply Pagination After Filtering
  const totalPages = Math.ceil(filteredDeliveryBoy.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDeliveryBoy = filteredDeliveryBoy.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold mb-4">All Delivery Boys</h2>

      <ToastContainer position="top-right" autoClose={3000} />


      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by Name, Contact, Email or Area"
        className="border p-2 rounded w-full mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Scrollable Table Wrapper */}
      <div className="overflow-x-auto max-w-full border rounded-lg shadow-md">
        <table className="w-full min-w-[1000px] border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-700 text-white text-sm md:text-base">
              {/* {["ID", "Name", "Contact", "Email", "Pincodes", "Areas", "Max Orders Per Day", "Action"].map((header) => ( */}
              {["ID", "Name", "Contact", "Email", "Pincodes", "Areas", "Action"].map((header) => (
                <th key={header} className="border p-2 md:p-4">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {deliveryBoys?.length > 0 ? (
              deliveryBoys
                .filter((boy) =>
                  boy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  boy.phone.includes(searchTerm) ||
                  boy.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  (boy.areas && boy.areas.some(area => area.toLowerCase().includes(searchTerm.toLowerCase())))
                )
                .map((boy) => (
                  <tr key={boy._id} className="text-center bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
                    <td className="border p-2">{convertTo12DigitNumber(boy._id)}</td>
                    <td className="border p-2">{boy.name}</td>
                    <td className="border p-2">{boy.phone}</td>
                    <td className="border p-2">{boy.email}</td>
                    <td className="border p-2">{boy.pincodes?.join(", ") || "N/A"}</td>
                    <td className="border p-2">{boy.areas?.join(", ") || "N/A"}</td>
                    {/* <td className="border p-2">{boy.maxOrdersPerDay || "N/A"}</td> */}
                    <td className="border p-2">
                      <button
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                        onClick={() => handleDelete(boy._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center p-4">No Delivery Boys Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* Pagination Controls */}
      <div className="flex justify-center mt-6 space-x-2">
        <button
          className={`px-4 py-2 rounded-lg text-white ${currentPage === 1 ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900"
            }`}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`px-4 py-2 border rounded-md ${currentPage === i + 1 ? "bg-gray-800 text-white" : "bg-gray-200 hover:bg-gray-300"
              }`}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className={`px-4 py-2 rounded-lg text-white ${currentPage === totalPages ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900"
            }`}
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ViewDeliveryBoy;
