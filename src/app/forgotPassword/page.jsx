"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import Link from 'next/link';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Email is required");
      return;
    }
    
    setLoading(true);
    
    try {
      const res = await axios.post('http://localhost:5000/api/users/sendpasswordlink', { email });
      
      if (res.status === 201) {
        setEmailSent(true);
        toast.success("Password reset link sent to your email");
        setEmail('');
      }
    } catch (error) {
      console.error("Error sending reset link:", error);
      toast.error(error.response?.data?.message || "Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>
        
        {emailSent ? (
          <div className="text-center">
            <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
              Password reset link has been sent to your email.
            </div>
            <p className="mb-4 text-gray-600">
              Please check your email and follow the instructions to reset your password.
            </p>
            <Link 
              href="/Login" 
              className="text-blue-500 hover:text-blue-700 font-medium"
            >
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="Enter your registered email"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-blue-500 text-white py-2 rounded-lg transition ${
                loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'
              }`}
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            
            <div className="mt-4 text-center">
              <Link 
                href="/Login" 
                className="text-blue-500 hover:text-blue-700 text-sm"
              >
                Back to Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}