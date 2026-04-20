
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import Link from 'next/link'; // Add this import

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/users/login', {
        email,
        password
      });
     console.log("Parshuram shop")
       console.log("res",res.status===200)
      if (res.status === 200) {
        // Check if user is admin
        const userData = res.data.user;
        
        console.log("userData",userData)
        if (userData && userData.role && (userData.role.toLowerCase() === "admin")) {
          // Store token and user data
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('user', JSON.stringify(userData));
          
          toast.success("Admin Login Successful!");
          console.log("--token", res.data.token)
          setTimeout(() => router.push('/'), 1000);
        } else {
          toast.error("Unauthorized: Admin access required");
          setLoading(false);
        }
      }
    } catch (error) {
      toast.error("Invalid credentials or server error.");
      console.error("Login error:", error);
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              required
            />
          </div>
          
          {/* Add Forgot Password Link */}
          <div className="mb-4 text-right">
            <Link href="/forgotPassword" className="text-sm text-blue-500 hover:text-blue-700">
              Forgot Password?
            </Link>
          </div>
          
          <button
            type="submit"
            className={`w-full bg-blue-500 text-white py-2 rounded-lg transition ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}`}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
