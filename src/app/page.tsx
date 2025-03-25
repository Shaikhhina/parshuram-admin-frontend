"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Login from "../app/Login/page";
import Dashboard from "./components/Dashboard/page";

export default function Page() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check authentication and role
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");
    
    if (token && userString) {
      try {
        const user = JSON.parse(userString);
        setIsAuthenticated(true);
        
        // Check if user is admin
        if (user.role && (user.role.toLowerCase() === "admin")) {
          setIsAdmin(true);
        } else {
          // Not an admin, redirect to unauthorized page or login
          router.push("/unauthorized");
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.push("/Login");
      }
    } else {
      setIsAuthenticated(false);
      router.push("/Login");
    }
    
    setLoading(false);
  }, [router]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  // Show Dashboard only if authenticated and admin
  return isAuthenticated && isAdmin ? <Dashboard /> : null;
}
