"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import Link from 'next/link';

export default function ResetPassword({ params }) {
  const { id, token } = params;
  const [passwords, setPasswords] = useState({
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [validating, setValidating] = useState(true);
  const [validUser, setValidUser] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Verify token validity
    const verifyUser = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/forgotpassword/${id}/${token}`);
        
        if (res.status === 201) {
          setValidUser(true);
        }
      } catch (error) {
        console.error("Token verification error:", error);
        toast.error("Invalid or expired reset link");
      } finally {
        setValidating(false);
      }
    };

    if (id && token) {
      verifyUser();
    }
  }, [id, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate passwords
    if (passwords.password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }
    
    if (passwords.password !== passwords.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    
    setLoading(true);
    
    try {
      const res = await axios.post(`http://localhost:5000/api/users/${id}/${token}`, {
        password: passwords.password
      });
      
      if (res.status === 201) {
        setResetSuccess(true);
        toast.success("Password reset successful");
        
        // Redirect to login after 3 seconds
        setTimeout(() => {
          router.push('/Login');
        }, 3000);
      }
    } catch (error) {
      console.error("Password reset error:", error);
      toast.error(error.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  if (validating) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying your reset link...</p>
        </div>
      </div>
    );
  }

  if (!validUser && !validating) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold mb-4">Invalid Reset Link</h2>
          <p className="text-gray-600 mb-6">The password reset link is invalid or has expired.</p>
          <Link 
            href="/forgotPassword" 
            className="text-blue-500 hover:text-blue-700 font-medium"
          >
            Request a new reset link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>
        
        {resetSuccess ? (
          <div className="text-center">
            <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
              Your password has been reset successfully!
            </div>
            <p className="mb-4 text-gray-600">
              You will be redirected to the login page shortly.
            </p>
            <Link 
              href="/Login" 
              className="text-blue-500 hover:text-blue-700 font-medium"
            >
              Go to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
                New Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={passwords.password}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="Enter new password"
                required
                minLength={6}
              />
            </div>
            
            <div className="mb-6">
              <label htmlFor="confirmPassword" className="block text-gray-700 text-sm font-bold mb-2">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={passwords.confirmPassword}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="Confirm new password"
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
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}