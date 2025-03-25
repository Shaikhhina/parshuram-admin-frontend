"use client";
import { useRouter } from 'next/navigation';

export default function Unauthorized() {
  const router = useRouter();
  
  const handleGoBack = () => {
    router.push('/Login');
  };
  
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p className="mb-6">You don't have permission to access this area. Only administrators can access the dashboard.</p>
        <button 
          onClick={handleGoBack}
          className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}