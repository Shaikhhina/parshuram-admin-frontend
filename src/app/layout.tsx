
"use client";
import { useState, useEffect } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "../app/components/Sidebar/page";
import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Removed metadata export from this file

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  // Don't show sidebar on login or unauthorized pages
  const isAuthPage = pathname === "/Login" || pathname === "/unauthorized";

  useEffect(() => {
    // Check if user is admin and authenticated
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");
    
    if (token && userString) {
      try {
        const user = JSON.parse(userString);
        setIsAuthenticated(true);
        
        if (user.role && (user.role.toLowerCase() === "admin")) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
        setIsAuthenticated(false);
        setIsAdmin(false);
      }
    } else {
      setIsAuthenticated(false);
      setIsAdmin(false);
    }
    
    setLoading(false);
  }, [pathname]); // Re-check when pathname changes (like after logout)

  if (loading) {
    return (
      <html lang="en">
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-100`}>
          <div className="flex justify-center items-center h-screen">Loading...</div>
        </body>
      </html>
    );
  }

  // Only show sidebar if authenticated, admin, and not on auth pages
  const showSidebar = isAuthenticated && isAdmin && !isAuthPage;

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-100`}>
        <div className="flex min-h-screen">
          {showSidebar && <Sidebar />}
          <main className={`${showSidebar ? 'flex-1' : 'w-full'} p-6`}>{children}</main>
        </div>
      </body>
    </html>
  );
}
