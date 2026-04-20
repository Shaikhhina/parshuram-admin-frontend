// "use client";
// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function ViewOrders() {
//   const [orders, setOrders] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState("");


//   const itemsPerPage = 5;

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/admin-manage/");
//         console.log("----------",res)
//         const updatedOrders = res.data.data.map(order => ({
//           ...order,
//           items: order.items.map(item => ({
//             ...item,
//             productId: {
//               ...item.productId,
//               image: item?.productId?.image
//                 ? `http://localhost:5000/Images/${item?.productId?.image}`
//                 : null
//             }
//           }))
//         }));
//         setOrders(updatedOrders);
//       } catch (error) {
//         console.error("Error fetching orders:", error);
//       }
//     };
//     fetchOrders();
//   }, []);

//     const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   // Function to convert MongoDB ObjectId to a 12-digit number
//   const convertTo12DigitNumber = (id) => {
//     if (!id) return "";
//     let numericId = parseInt(id.substring(0, 12), 16).toString();
//     return numericId.length > 12 ? numericId.substring(0, 12) : numericId.padStart(12, "0");
// };

//   const filteredOrders = orders.filter(order =>
//     convertTo12DigitNumber(order?._id).includes(searchTerm) ||
//     order?.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     order?.items[0]?.productId?.productName?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);

//   return (
//     <div className="p-4 md:p-6">
//       <h2 className="text-xl md:text-2xl font-bold mb-4">All Orders</h2>

//       {/* Search Bar */}
//       <input
//         type="text"
//         placeholder="Search by Customer, or Product Name"
//         className="border p-2 rounded w-full mb-4"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       {/* Scrollable Table Wrapper */}
//       <div className="overflow-x-auto max-w-full border rounded-lg shadow-md">
//         <table className="w-full min-w-[1000px] border-collapse border border-gray-300">
//           <thead>
//             <tr className="bg-gray-700 text-white text-sm md:text-base">
//               {[
//                 "Order ID",
//                 "Customer",
//                 "Contact",
//                 "Email",
//                 "Address",
//                 "Product Name",
//                 "Product Image",
//                 "Category",
//                 "Sub Category",
//                 "Quantity",
//                 "Price",
//                 "Item",
//                 "Total",
//               ].map((header) => (
//                 <th key={header} className="border p-2 md:p-4">
//                   {header}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {currentOrders.map((order, index) => (
//               <tr key={order._id} className="text-center bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
//                 <td className="border p-2">{convertTo12DigitNumber(order._id)}</td>
//                 <td className="border p-2">{order?.userId?.name}</td>
//                 <td className="border p-2">{order?.userId?.phone}</td>
//                 <td className="border p-2">{order?.userId?.email}</td>
//                 <td className="border p-2">{order?.address?.street || "No Address Found"}</td>

//                 <td className="border p-2">{order?.items[0]?.productId?.productName}</td>
//                 <td className="border p-2">
//                   <img
//                     src={order?.items[0]?.productId?.image}
//                     alt={order?.items[0]?.productId?.productName || "Product Image"}
//                     className="w-20 h-20 mx-auto"
//                   />
//                 </td>
//                 <td className="border p-2">{order?.items[0]?.productId?.category}</td>
//                 <td className="border p-2">{order?.items[0]?.productId?.subCategory}</td>
//                 <td className="border p-2 max-w-xs whitespace-normal break-words text-sm">
//                   {order?.items[0]?.productId?.quantity} {order?.items[0]?.productId?.unit}
//                 </td>
//                 <td className="border p-2">₹ {order?.items[0]?.productId?.price}</td>
//                 <td className="border p-2">{order?.items[0]?.quantity}</td>
//                 <td className="border p-2">₹ {order?.totalAmount}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination Controls */}
//       <div className="flex justify-center mt-6 space-x-2">
//         <button
//           className={`px-4 py-2 rounded-lg text-white ${currentPage === 1 ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900"
//             }`}
//           onClick={() => handlePageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//         >
//           Prev
//         </button>

//         {Array.from({ length: totalPages }, (_, i) => (
//           <button
//             key={i}
//             className={`px-4 py-2 border rounded-md ${currentPage === i + 1 ? "bg-gray-800 text-white" : "bg-gray-200 hover:bg-gray-300"
//               }`}
//             onClick={() => handlePageChange(i + 1)}
//           >
//             {i + 1}
//           </button>
//         ))}

//         <button
//           className={`px-4 py-2 rounded-lg text-white ${currentPage === totalPages ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900"
//             }`}
//           onClick={() => handlePageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }


// "use client";
// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function ViewOrders() {
//   const [orders, setOrders] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState("");

//   const itemsPerPage = 5;

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/admin-manage/");
//         console.log("----------", res);
//         const updatedOrders = res.data.data.map((order) => ({
//           ...order,
//           items: order.items.map((item) => ({
//             ...item,
//             productId: {
//               ...item.productId,
//               image: item?.productId?.image
//                 ? `http://localhost:5000/Images/${item?.productId?.image}`
//                 : null,
//             },
//           })),
//         }));
//         setOrders(updatedOrders);
//       } catch (error) {
//         console.error("Error fetching orders:", error);
//       }
//     };
//     fetchOrders();
//   }, []);

//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   // Function to convert MongoDB ObjectId to a 12-digit number
//   const convertTo12DigitNumber = (id) => {
//     if (!id) return "";
//     let numericId = parseInt(id.substring(0, 12), 16).toString();
//     return numericId.length > 12
//       ? numericId.substring(0, 12)
//       : numericId.padStart(12, "0");
//   };

//   const filteredOrders = orders.filter(
//     (order) =>
//       convertTo12DigitNumber(order?._id).includes(searchTerm) ||
//       order?.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       order?.items[0]?.productId?.productName
//         ?.toLowerCase()
//         .includes(searchTerm.toLowerCase())
//   );

//   const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);

//   return (
//     <div className="p-4 md:p-6">
//       <h2 className="text-xl md:text-2xl font-bold mb-4">All Orders</h2>

//       {/* Search Bar */}
//       <input
//         type="text"
//         placeholder="Search by Customer, or Product Name"
//         className="border p-2 rounded w-full mb-4"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       {/* Table with Fixed Header and scrollable content */}
//       <div className="border rounded-lg shadow-md">
//         <div className="relative overflow-auto" style={{ maxHeight: "70vh" }}>
//           <table className="w-full min-w-[1000px] border-collapse">
//             <thead className="sticky top-0 z-10">
//               <tr className="bg-gray-700 text-white text-sm md:text-base">
//                 <th className="border border-gray-300 p-2 md:p-4">Order ID</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Customer</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Contact</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Email</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Address</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Product Name</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Product Image</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Category</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Sub Category</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Quantity</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Price</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Item</th>
//                 <th className="border border-gray-300 p-2 md:p-4">Total</th>
//               </tr>
//             </thead>
//             <tbody>
//               {currentOrders.map((order) => (
//                 <tr
//                   key={order._id}
//                   className="text-center bg-blue-50 hover:bg-blue-100 transition-colors duration-200"
//                 >
//                   <td className="border border-gray-300 p-2">{convertTo12DigitNumber(order._id)}</td>
//                   <td className="border border-gray-300 p-2">{order?.userId?.name}</td>
//                   <td className="border border-gray-300 p-2">{order?.userId?.phone}</td>
//                   <td className="border border-gray-300 p-2">{order?.userId?.email}</td>
//                   <td className="border border-gray-300 p-2">{order?.address?.street || "No Address Found"}</td>
//                   <td className="border border-gray-300 p-2">{order?.items[0]?.productId?.productName}</td>
//                   <td className="border border-gray-300 p-2">
//                     <img
//                       src={order?.items[0]?.productId?.image}
//                       alt={order?.items[0]?.productId?.productName || "Product Image"}
//                       className="w-20 h-20 mx-auto"
//                     />
//                   </td>
//                   <td className="border border-gray-300 p-2">{order?.items[0]?.productId?.category}</td>
//                   <td className="border border-gray-300 p-2">{order?.items[0]?.productId?.subCategory}</td>
//                   <td className="border border-gray-300 p-2 max-w-xs whitespace-normal break-words text-sm">
//                     {order?.items[0]?.productId?.quantity} {order?.items[0]?.productId?.unit}
//                   </td>
//                   <td className="border border-gray-300 p-2">₹ {order?.items[0]?.productId?.price}</td>
//                   <td className="border border-gray-300 p-2">{order?.items[0]?.quantity}</td>
//                   <td className="border border-gray-300 p-2">₹ {order?.totalAmount}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Pagination Controls */}
//       <div className="flex justify-center mt-6 space-x-2">
//         <button
//           className={`px-4 py-2 rounded-lg text-white ${
//             currentPage === 1 ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900"
//           }`}
//           onClick={() => handlePageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//         >
//           Prev
//         </button>

//         {Array.from({ length: totalPages }, (_, i) => (
//           <button
//             key={i}
//             className={`px-4 py-2 border rounded-md ${
//               currentPage === i + 1 ? "bg-gray-800 text-white" : "bg-gray-200 hover:bg-gray-300"
//             }`}
//             onClick={() => handlePageChange(i + 1)}
//           >
//             {i + 1}
//           </button>
//         ))}

//         <button
//           className={`px-4 py-2 rounded-lg text-white ${
//             currentPage === totalPages ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900"
//           }`}
//           onClick={() => handlePageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }


"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function ViewOrders() {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const itemsPerPage = 5;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin-manage/");
        console.log("----------", res);
        const updatedOrders = res.data.data.map((order) => ({
          ...order,
          items: order.items.map((item) => ({
            ...item,
            productId: {
              ...item.productId,
              image: item?.productId?.image
                ? `http://localhost:5000/Images/${item?.productId?.image}`
                : null,
            },
          })),
        }));
        setOrders(updatedOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    fetchOrders();
  }, []);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Function to convert MongoDB ObjectId to a 12-digit number
  const convertTo12DigitNumber = (id) => {
    if (!id) return "";
    let numericId = parseInt(id.substring(0, 12), 16).toString();
    return numericId.length > 12
      ? numericId.substring(0, 12)
      : numericId.padStart(12, "0");
  };

  const filteredOrders = orders.filter(
    (order) =>
      convertTo12DigitNumber(order?._id).includes(searchTerm) ||
      order?.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order?.items[0]?.productId?.productName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className=" fixed p-4 md:p-3 ">
      <h2 className="text-xl md:text-2xl font-bold mb-4">All Orders</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by Customer, or Product Name"
        className="border p-2 rounded w-full mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Fixed width container for table */}
      <div className="w-full border rounded-lg shadow-md">
        {/* Table with contained scrolling */}
        <div className="overflow-x-auto overflow-y-auto" style={{ maxHeight: "70vh", maxWidth:"195vh" }}>
          <table className=" w-full min-w-[1000px] border-collapse">
            <thead className="fixed sticky top-0 z-10">
              <tr className="   bg-gray-700 text-white text-sm md:text-base">
                <th className="border border-gray-300 p-2 md:p-3">Order ID</th>
                <th className="border border-gray-300 p-2 md:p-3">Customer</th>
                <th className="border border-gray-300 p-2 md:p-3">Contact</th>
                <th className="border border-gray-300 p-2 md:p-3">Email</th>
                <th className="border border-gray-300 p-2 md:p-3">Address</th>
                <th className="border border-gray-300 p-2 md:p-3">Product Name</th>
                <th className="border border-gray-300 p-2 md:p-3">Product Image</th>
                <th className="border border-gray-300 p-2 md:p-3">Category</th>
                <th className="border border-gray-300 p-2 md:p-3">Sub Category</th>
                <th className="border border-gray-300 p-2 md:p-3">Quantity</th>
                <th className="border border-gray-300 p-2 md:p-3">Price</th>
                <th className="border border-gray-300 p-2 md:p-3">Item</th>
                <th className="border border-gray-300 p-2 md:p-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.map((order) => (
                <tr
                  key={order._id}
                  className="text-center bg-blue-50 hover:bg-blue-100 transition-colors duration-200"
                >
                  <td className="border border-gray-300 p-2">{convertTo12DigitNumber(order._id)}</td>
                  <td className="border border-gray-300 p-2">{order?.userId?.name}</td>
                  <td className="border border-gray-300 p-2">{order?.userId?.phone}</td>
                  <td className="border border-gray-300 p-2">{order?.userId?.email}</td>
                  <td className="border border-gray-300 p-2">{order?.address?.street || "No Address Found"}</td>
                  <td className="border border-gray-300 p-2">{order?.items[0]?.productId?.productName}</td>
                  <td className="border border-gray-300 p-2">
                    <img
                      src={order?.items[0]?.productId?.image}
                      alt={order?.items[0]?.productId?.productName || "Product Image"}
                      className="w-20 h-20 mx-auto"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">{order?.items[0]?.productId?.category}</td>
                  <td className="border border-gray-300 p-2">{order?.items[0]?.productId?.subCategory}</td>
                  <td className="border border-gray-300 p-2 max-w-xs whitespace-normal break-words text-sm">
                    {order?.items[0]?.productId?.quantity} {order?.items[0]?.productId?.unit}
                  </td>
                  <td className="border border-gray-300 p-2">₹ {order?.items[0]?.productId?.price}</td>
                  <td className="border border-gray-300 p-2">{order?.items[0]?.quantity}</td>
                  <td className="border border-gray-300 p-2">₹ {order?.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center mt-6 space-x-2">
        <button
          className={`px-4 py-2 rounded-lg text-white ${
            currentPage === 1 ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900"
          }`}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`px-4 py-2 border rounded-md ${
              currentPage === i + 1 ? "bg-gray-800 text-white" : "bg-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className={`px-4 py-2 rounded-lg text-white ${
            currentPage === totalPages ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900"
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