
"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { FaMotorcycle, FaCheckCircle, FaTimesCircle, FaSpinner, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaBox, FaCalendarAlt, FaRupeeSign, FaRoute } from "react-icons/fa";
import { MdDeliveryDining, MdPending } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


export default function DeliveryDashboard() {
  const [deliveryBoys, setDeliveryBoys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDeliveryBoy, setSelectedDeliveryBoy] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("active"); // active, completed
  const [dateFilter, setDateFilter] = useState({ startDate: null, endDate: null });
  const [filteredCompletedAssignments, setFilteredCompletedAssignments] = useState([]);

  useEffect(() => {
    fetchDeliveryBoys();
  }, []);

  // Add this effect to initialize filtered assignments when selectedDeliveryBoy changes
  useEffect(() => {
    if (selectedDeliveryBoy && selectedDeliveryBoy.completedAssignments) {
      setFilteredCompletedAssignments(selectedDeliveryBoy.completedAssignments);
    }
  }, [selectedDeliveryBoy]);
  
  const fetchDeliveryBoys = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      
      // Using the correct API endpoint
      const response = await axios.get("http://localhost:5000/api/deliver-management/delivery-boys", {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        setDeliveryBoys(response.data.data);
      } else {
        throw new Error(response.data.message || "Failed to fetch delivery boys");
      }
    } catch (error) {
      console.error("Error fetching delivery boys:", error);
      setError(error.message || "Failed to fetch delivery boys");
      toast.error("Failed to load delivery boys data");
    } finally {
      setLoading(false);
    }
  };


  const fetchDeliveryBoyDetails = async (id) => {
    try {
      setDetailsLoading(true);
      const token = localStorage.getItem("token");      
      // Using the correct API endpoint
      const response = await axios.get(`http://localhost:5000/api/deliver-management/delivery-boys/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        setSelectedDeliveryBoy(response.data.data);
      } else {
        throw new Error(response.data.message || "Failed to fetch delivery boy details");
      }
    } catch (error) {
      console.error("Error fetching delivery boy details:", error);
      toast.error("Failed to load delivery boy details");
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleDeliveryBoyClick = (boy) => {
    if (selectedDeliveryBoy && selectedDeliveryBoy.deliveryBoy._id === boy._id) {
      setSelectedDeliveryBoy(null); // Close details if already open
    } else {
      fetchDeliveryBoyDetails(boy._id);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Assigned": return "bg-yellow-100 text-yellow-800";
      case "In Progress": return "bg-blue-100 text-blue-800";
      case "Delivered": return "bg-green-100 text-green-800";
      case "Failed": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Assigned": return <MdPending className="mr-1" />;
      case "In Progress": return <FaSpinner className="mr-1 animate-spin" />;
      case "Delivered": return <FaCheckCircle className="mr-1" />;
      case "Failed": return <FaTimesCircle className="mr-1" />;
      default: return null;
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
        <button 
          onClick={fetchDeliveryBoys}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Handle logout - updated to ensure proper cleanup
  const handleLogout = () => {
    // Clear all auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    // Force a page reload to clear any React state
    window.location.href = "/Login";
  };

return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      <ToastContainer position="top-right" autoClose={3000} />
      
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-0">
          Delivery Partners Dashboard
        </h1>
        {/* <button 
          onClick={fetchDeliveryBoys}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
          Refresh
        </button> */}
        {/* Logout Button */}
                <div className="bg-red-500 text-white px-4 py-2 rounded-lg transition-all flex items-center">
                  <button
                    onClick={handleLogout}
                    // className="flex items-center space-x-2 p-3 w-full rounded-lg transition-all duration-300 hover:bg-gray-800 hover:scale-105 text-red-400"
                  >
                    {/* <FaSignOutAlt /> */}
                    <span>Logout</span>
                  </button>
                </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-500 mr-4">
              <FaMotorcycle className="text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Delivery Boy</p>
              <p className="text-xl font-bold">{deliveryBoys.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-500 mr-4">
              <FaCheckCircle className="text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Available Delivery Boy</p>
              <p className="text-xl font-bold">
                {deliveryBoys.filter(boy => boy.isAvailable).length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-yellow-500">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-500 mr-4">
              <MdDeliveryDining className="text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Deliveries</p>
              <p className="text-xl font-bold">
                {deliveryBoys.reduce((total, boy) => total + (boy.stats?.pendingCount || 0) + (boy.stats?.inProgressCount || 0), 0)}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-purple-500">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-500 mr-4">
              <FaBox className="text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Today's Deliveries</p>
              <p className="text-xl font-bold">
                {deliveryBoys.reduce((total, boy) => total + (boy.stats?.todayAssignments || 0), 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Delivery Boys List */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gray-50 px-4 py-3 border-b">
              <h2 className="text-lg font-semibold text-gray-700">Delivery Partners</h2>
            </div>
            <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
              {deliveryBoys.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  No delivery partners found
                </div>
              ) : (
                deliveryBoys.map(boy => (
                  <div 
                    key={boy._id} 
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${selectedDeliveryBoy?.deliveryBoy?._id === boy._id ? 'bg-blue-50' : ''}`}
                    onClick={() => handleDeliveryBoyClick(boy)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-3 ${boy.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <div>
                          <h3 className="font-medium text-gray-800">{boy.name}</h3>
                          <div className="flex items-center text-sm text-gray-500">
                            <FaPhoneAlt className="mr-1 text-xs" />
                            <span>{boy.phone}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {/* <div className="text-sm font-medium">
                          <span className={`px-2 py-1 rounded-full text-xs ${boy.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {boy.isAvailable ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {boy.currentOrderCount} active orders
                        </div> */}
                      </div>
                    </div>
                    
                    {/* Quick stats */}
                    <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                      <div className="bg-gray-50 p-2 rounded">
                        <span className="text-gray-500">Today:</span> 
                        <span className="font-medium ml-1">{boy.stats?.todayAssignments || 0}</span>
                      </div>
                      {/* <div className="bg-gray-50 p-2 rounded">
                        <span className="text-gray-500">Total:</span> 
                        <span className="font-medium ml-1">{boy.totalDeliveries}</span>
                      </div> */}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
        
        {/* Delivery Boy Details */}
        <div className="lg:w-2/3">
          {detailsLoading ? (
            <div className="bg-white rounded-lg shadow-md p-8 flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : selectedDeliveryBoy ? (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">
                  {selectedDeliveryBoy.deliveryBoy.name}'s Dashboard
                </h2>
                <span className={`px-3 py-1 rounded-full text-sm ${selectedDeliveryBoy.deliveryBoy.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {selectedDeliveryBoy.deliveryBoy.isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </div>
              
              {/* Contact Info */}
              <div className="p-6 border-b">
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center">
                    <FaPhoneAlt className="text-gray-400 mr-2" />
                    <span>{selectedDeliveryBoy.deliveryBoy.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <FaEnvelope className="text-gray-400 mr-2" />
                    <span>{selectedDeliveryBoy.deliveryBoy.email}</span>
                  </div>
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="text-gray-400 mr-2" />
                    <span>
                      {selectedDeliveryBoy.deliveryBoy.areas.join(', ')} 
                      ({selectedDeliveryBoy.deliveryBoy.pincodes.join(', ')})
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Performance Stats */}
              {/* <div className="p-6 border-b">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Performance Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <FaBox className="text-blue-500 mr-2" />
                      <span className="font-medium">Total Deliveries</span>
                    </div>
                    <p className="text-2xl font-bold">{selectedDeliveryBoy.deliveryBoy.totalDeliveries || 0}</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <FaCheckCircle className="text-green-500 mr-2" />
                      <span className="font-medium">Successful</span>
                    </div>
                    <p className="text-2xl font-bold">{selectedDeliveryBoy.stats?.deliveredCount || 0}</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <FaTimesCircle className="text-red-500 mr-2" />
                      <span className="font-medium">Failed</span>
                    </div>
                    <p className="text-2xl font-bold">{selectedDeliveryBoy.stats?.failedCount || 0}</p>
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Success Rate</span>
                    <span className="text-sm font-medium text-gray-700">
                      {selectedDeliveryBoy.stats?.deliverySuccessRate || 
                        (selectedDeliveryBoy.deliveryBoy.totalDeliveries > 0 
                          ? Math.round((selectedDeliveryBoy.stats?.deliveredCount / selectedDeliveryBoy.deliveryBoy.totalDeliveries) * 100) + '%'
                          : '0%')}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-green-500 h-2.5 rounded-full" 
                      style={{ 
                        width: selectedDeliveryBoy.stats?.deliverySuccessRate || 
                          (selectedDeliveryBoy.deliveryBoy.totalDeliveries > 0 
                            ? Math.round((selectedDeliveryBoy.stats?.deliveredCount / selectedDeliveryBoy.deliveryBoy.totalDeliveries) * 100) + '%'
                            : '0%')
                      }}
                    ></div>
                  </div>
                </div> */}

                {/* {selectedDeliveryBoy.stats?.avgDeliveryTime && (
                  <div className="mt-4 bg-blue-50 p-3 rounded-lg">
                    <div className="flex items-center"> */}
                      {/* <div className="p-2 rounded-full bg-blue-100 text-blue-500 mr-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                      </div> */}
                      {/* <div>
                        <p className="text-sm text-gray-500">Average Delivery Time</p>
                        <p className="text-lg font-semibold">{selectedDeliveryBoy.stats.avgDeliveryTime}</p>
                      </div> */}
                    {/* </div>
                  </div>
                )}
              </div> */}
              
              {/* Delivery History Tabs */}
              <div className="p-6">
                <div className="flex border-b mb-4">
                  <button
                    className={`pb-2 px-4 font-medium ${activeTab === 'active' 
                      ? 'text-blue-500 border-b-2 border-blue-500' 
                      : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('active')}
                  >
                    Active Deliveries ({selectedDeliveryBoy.activeAssignments?.length || 0})
                  </button>
                  <button
                    className={`pb-2 px-4 font-medium ${activeTab === 'completed' 
                      ? 'text-blue-500 border-b-2 border-blue-500' 
                      : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('completed')}
                  >
                    Completed Deliveries ({selectedDeliveryBoy.completedAssignments?.length || 0})
                  </button>
                </div>
                
                {activeTab === 'active' ? (
                  <div>
                    {selectedDeliveryBoy.activeAssignments && selectedDeliveryBoy.activeAssignments.length > 0 ? (
                      <div className="space-y-6">
                        {selectedDeliveryBoy.activeAssignments.map(order => (
                          <div key={order.assignmentId} className="border rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow">
                            {/* Order Header */}
                            <div className="bg-gray-50 p-4 border-b flex justify-between items-center">
                              <div>
                                <h4 className="font-medium text-gray-800">Order #{order.orderId.substring(order.orderId.length - 6)}</h4>
                                <div className="flex items-center text-sm text-gray-500 mt-1">
                                  <FaCalendarAlt className="mr-1 text-xs" />
                                  <span>{formatDate(order.createdAt)}</span>
                                </div>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs flex items-center ${getStatusColor(order.status)}`}>
                                {getStatusIcon(order.status)}
                                {order.status}
                              </span>
                            </div>
                            
                            {/* Order Details */}
                            <div className="p-4">
                              {/* Customer Info */}
                              <div className="mb-4 pb-3 border-b border-gray-100">
                                <h5 className="text-sm font-medium text-gray-500 mb-2">Customer Information</h5>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  <div className="flex items-center">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                                      <span className="text-blue-500 font-medium">{order.customer.name.charAt(0)}</span>
                                    </div>
                                    <div>
                                      <p className="font-medium">{order.customer.name}</p>
                                      <p className="text-xs text-gray-500">{order.customer.phone}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center">
                                    <FaMapMarkerAlt className="text-red-500 mr-2" />
                                    <div>
                                      <p className="text-sm">{order.address.street}</p>
                                      {order.address.city && (
                                        <p className="text-xs text-gray-500">
                                          {order.address.city}, {order.address.state} {order.address.zipcode}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              
                              {/* Order Items */}
                              <div className="mb-4">
                                <h5 className="text-sm font-medium text-gray-500 mb-2">Order Items</h5>
                                <div className="space-y-3">
                                  {order.items.map((item, idx) => (
                                    <div key={idx} className="flex items-center p-2 bg-gray-50 rounded-lg">
                                      <div className="w-12 h-12 rounded-md overflow-hidden bg-gray-200 mr-3 flex-shrink-0">
                                        {/* Product image removed - displaying icon instead */}
                                        <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                          <FaBox className="text-gray-400" />
                                        </div>
                                      </div>
                                      <div className="flex-grow">
                                        <h6 className="font-medium text-gray-800">{item.productName}</h6>
                                        <div className="flex items-center justify-between mt-1">
                                          <p className="text-xs text-gray-500">
                                            {item.quantity} x ₹{item.price} {item.unit && `per ${item.unit}`}
                                          </p>
                                          <p className="font-medium text-gray-800">₹{item.totalPrice}</p>
                                        </div>
                                        {item.category && (
                                          <p className="text-xs text-gray-500 mt-1">
                                            {item.category} {item.subCategory && `• ${item.subCategory}`}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              
                              {/* Payment Info */}
                              {/* <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div>
                                  <p className="text-sm text-gray-500">Payment Method</p>
                                  <p className="font-medium">{order.paymentMethod}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm text-gray-500">Total Amount</p>
                                  <p className="text-lg font-bold text-green-600">₹{order.totalAmount.toFixed(2)}</p>
                                </div>
                              </div> */}
                              
                              {/* Action Buttons */}
                              {/* <div className="mt-4 flex justify-end space-x-2">
                                {/* <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                  </svg>
                                  Order Details
                                </button> */}
                                {/* <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors flex items-center">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                  </svg>
                                  Contact
                                </button> */}
                              {/* </div>  */}
                              
                              {/* Status History */}
                              {order.statusHistory && order.statusHistory.length > 0 && (
                                <div className="mt-4 pt-4 border-t">
                                  <h5 className="text-sm font-medium text-gray-500 mb-2">Status History</h5>
                                  <div className="space-y-2">
                                    {order.statusHistory.map((history, idx) => (
                                      <div key={idx} className="flex items-start">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 mr-2"></div>
                                        <div>
                                          <p className="text-sm font-medium">{history.status}</p>
                                          <p className="text-xs text-gray-500">{formatDate(history.timestamp)}</p>
                                          {history.notes && <p className="text-xs text-gray-600 mt-1">{history.notes}</p>}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 bg-gray-50 rounded-lg">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-700 mb-2">No Active Deliveries</h3>
                        <p className="text-sm text-gray-500">
                          This delivery partner doesn't have any active deliveries at the moment.
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    {selectedDeliveryBoy.completedAssignments && selectedDeliveryBoy.completedAssignments.length > 0 ? (
                      <div>
                        {/* Date Filter */}
                        {/* <div className="mb-4 bg-gray-50 p-4 rounded-lg">
                          <h5 className="text-sm font-medium text-gray-700 mb-3">Filter by Date</h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">From Date</label>
                              <input 
                                type="date" 
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                onChange={(e) => {
                                  const date = new Date(e.target.value);
                                  // Set to beginning of day
                                  date.setHours(0, 0, 0, 0);
                                  setDateFilter(prev => ({...prev, startDate: date}));
                                }}
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">To Date</label>
                              <input 
                                type="date" 
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                onChange={(e) => {
                                  const date = new Date(e.target.value);
                                  // Set to end of day
                                  date.setHours(23, 59, 59, 999);
                                  setDateFilter(prev => ({...prev, endDate: date}));
                                }}
                              />
                            </div>
                          </div>
                          <div className="flex justify-end mt-3">
                            <button 
                              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                              onClick={applyDateFilter}
                            >
                              Apply Filter
                            </button>
                            <button 
                              className="ml-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                              onClick={resetDateFilter}
                            >
                              Reset
                            </button>
                          </div>
                        </div> */}

                        <div className="space-y-6">
                          {filteredCompletedAssignments.map(order => (
                            <div key={order.assignmentId} className="border rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow">
                              {/* Order Header */}
                              <div className="bg-gray-50 p-4 border-b flex justify-between items-center">
                                <div>
                                  <h4 className="font-medium text-gray-800">Order #{order.orderId.substring(order.orderId.length - 6)}</h4>
                                  <div className="flex items-center text-sm text-gray-500 mt-1">
                                    <FaCalendarAlt className="mr-1 text-xs" />
                                    <span>{formatDate(order.createdAt)}</span>
                                  </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs flex items-center ${getStatusColor(order.status)}`}>
                                  {getStatusIcon(order.status)}
                                  {order.status}
                                </span>
                              </div>
                              
                              {/* Order Details */}
                              <div className="p-4">
                                {/* Customer Info */}
                                <div className="mb-4 pb-3 border-b border-gray-100">
                                  <h5 className="text-sm font-medium text-gray-500 mb-2">Customer Information</h5>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="flex items-center">
                                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                                        <span className="text-blue-500 font-medium">{order.customer.name.charAt(0)}</span>
                                      </div>
                                      <div>
                                        <p className="font-medium">{order.customer.name}</p>
                                        <p className="text-xs text-gray-500">{order.customer.phone}</p>
                                      </div>
                                    </div>
                                    <div className="flex items-center">
                                      <FaMapMarkerAlt className="text-red-500 mr-2" />
                                      <div>
                                        <p className="text-sm">{order.address.street}</p>
                                        {order.address.city && (
                                          <p className="text-xs text-gray-500">
                                            {order.address.city}, {order.address.state} {order.address.zipcode}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Order Items */}
                                <div className="mb-4">
                                  <h5 className="text-sm font-medium text-gray-500 mb-2">Order Items</h5>
                                  <div className="space-y-3">
                                    {order.items.map((item, idx) => (
                                      <div key={idx} className="flex items-center p-2 bg-gray-50 rounded-lg">
                                        <div className="w-12 h-12 rounded-md overflow-hidden bg-gray-200 mr-3 flex-shrink-0">
                                          {/* Product image removed - displaying icon instead */}
                                          <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                            <FaBox className="text-gray-400" />
                                          </div>
                                        </div>
                                        <div className="flex-grow">
                                          <h6 className="font-medium text-gray-800">{item.productName}</h6>
                                          <div className="flex items-center justify-between mt-1">
                                            <p className="text-xs text-gray-500">
                                              {item.quantity} x ₹{item.price} {item.unit && `per ${item.unit}`}
                                            </p>
                                            <p className="font-medium text-gray-800">₹{item.totalPrice}</p>
                                          </div>
                                          {item.category && (
                                            <p className="text-xs text-gray-500 mt-1">
                                              {item.category} {item.subCategory && `• ${item.subCategory}`}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                
                                {/* Delivery Details */}
                                <div className="mb-4 grid ">
                                  <div className="bg-green-50 p-3 rounded-lg">
                                    <h5 className="text-sm font-medium text-gray-700 mb-2">Delivery Information</h5>
                                    <div className="space-y-2">
                                      {/* <div className="flex items-center">
                                        <FaCalendarAlt className="text-green-500 mr-2" />
                                        <div>
                                          <p className="text-xs text-gray-500">Delivered On</p>
                                          <p className="text-sm font-medium">{formatDate(order.deliveredAt || order.completedAt)}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center">
                                        <FaRoute className="text-green-500 mr-2" />
                                        <div>
                                          <p className="text-xs text-gray-500">Distance</p>
                                          <p className="text-sm font-medium">{order.distance || '~'} km</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <div>
                                          <p className="text-xs text-gray-500">Delivery Time</p>
                                          <p className="text-sm font-medium">{order.deliveryTime || 'N/A'}</p>
                                        </div>
                                      </div> */}
                                      <div className="bg-gray-50 p-3 rounded-lg ">

                                    <h5 className="text-sm font-medium text-gray-700 mb-2">Payment Information</h5>
                                    <div className="space-y-2">
                                      <div className="flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        <div>
                                          <p className="text-xs text-gray-500">Payment Method</p>
                                          <p className="text-sm font-medium">{order.paymentMethod}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center">
                                        <FaRupeeSign className="text-gray-500 mr-2" />
                                        <div>
                                          <p className="text-xs text-gray-500">Total Amount</p>
                                          <p className="text-sm font-medium">₹{order.totalAmount.toFixed(2)}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <div>
                                          <p className="text-xs text-gray-500">Payment Status</p>
                                          <p className="text-sm font-medium">{order.paymentStatus || 'Completed'}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                    </div>
                                  </div>
                                  
                                  {/* <div className="bg-gray-50 p-3 rounded-lg">
                                    <h5 className="text-sm font-medium text-gray-700 mb-2">Payment Information</h5>
                                    <div className="space-y-2">
                                      <div className="flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        <div>
                                          <p className="text-xs text-gray-500">Payment Method</p>
                                          <p className="text-sm font-medium">{order.paymentMethod}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center">
                                        <FaRupeeSign className="text-gray-500 mr-2" />
                                        <div>
                                          <p className="text-xs text-gray-500">Total Amount</p>
                                          <p className="text-sm font-medium">₹{order.totalAmount.toFixed(2)}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <div>
                                          <p className="text-xs text-gray-500">Payment Status</p>
                                          <p className="text-sm font-medium">{order.paymentStatus || 'Completed'}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div> */}
                                </div>
                                
                                {/* Status History */}
                                {order.statusHistory && order.statusHistory.length > 0 && (
                                  <div className="mt-4 pt-4 border-t">
                                    <h5 className="text-sm font-medium text-gray-500 mb-2">Delivery Timeline</h5>
                                    <div className="relative pl-6 border-l-2 border-gray-200 space-y-4">
                                      {order.statusHistory.map((history, idx) => (
                                        <div key={idx} className="relative">
                                          <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-blue-500"></div>
                                          <div className="mb-1">
                                            <p className="text-sm font-medium">{history.status}</p>
                                            <p className="text-xs text-gray-500">{formatDate(history.timestamp)}</p>
                                          </div>
                                          {history.notes && <p className="text-xs text-gray-600">{history.notes}</p>}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12 bg-gray-50 rounded-lg">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-700 mb-2">No Completed Deliveries</h3>
                        <p className="text-sm text-gray-500">
                          This delivery partner hasn't completed any deliveries yet.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center justify-center text-center">
            <div className="bg-gray-100 p-6 rounded-full mb-4">
              <FaMotorcycle className="text-gray-400 text-4xl" />
            </div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">Select a Delivery Partner</h3>
            <p className="text-gray-500 max-w-md">
              Click on any delivery partner from the list to view their detailed information, performance stats, and delivery history.
            </p>
          </div>
        )}
      </div>
    </div>
  </div>
);
}

// Add these functions before the return statement

const applyDateFilter = () => {
if (!selectedDeliveryBoy?.completedAssignments) return;

const filtered = selectedDeliveryBoy.completedAssignments.filter(order => {
  const orderDate = new Date(order.completedAt || order.deliveredAt || order.createdAt);
  
  if (dateFilter.startDate && orderDate < dateFilter.startDate) {
    return false;
  }
  
  if (dateFilter.endDate && orderDate > dateFilter.endDate) {
    return false;
  }
  
  return true;
});

setFilteredCompletedAssignments(filtered);
};

const resetDateFilter = () => {
setDateFilter({ startDate: null, endDate: null });
setFilteredCompletedAssignments(selectedDeliveryBoy?.completedAssignments || []);
};
function formatDate(dateString) {
if (!dateString) return 'N/A';

const date = new Date(dateString);
if (isNaN(date.getTime())) return 'Invalid date';

return new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true
}).format(date);
}

function getStatusColor(status) {
switch (status?.toLowerCase()) {
  case 'delivered':
  case 'completed':
    return 'bg-green-100 text-green-800';
  case 'in transit':
  case 'out for delivery':
    return 'bg-blue-100 text-blue-800';
  case 'pending':
  case 'assigned':
    return 'bg-yellow-100 text-yellow-800';
  case 'failed':
  case 'cancelled':
    return 'bg-red-100 text-red-800';
  default:
    return 'bg-gray-100 text-gray-800';
}
}

function getStatusIcon(status) {
switch (status?.toLowerCase()) {
  case 'delivered':
  case 'completed':
    return <FaCheckCircle className="mr-1" />;
  case 'in transit':
  case 'out for delivery':
    return <MdDeliveryDining className="mr-1" />;
  case 'pending':
  case 'assigned':
    return <MdPending className="mr-1" />;
  case 'failed':
  case 'cancelled':
    return <FaTimesCircle className="mr-1" />;
  default:
    return null;
}
}

function handleDeliveryBoyClick(boy) {
setSelectedDeliveryBoy(null);
setActiveTab('active');
fetchDeliveryBoyDetails(boy._id);
}

