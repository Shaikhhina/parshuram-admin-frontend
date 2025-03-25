"use client";
import { useState } from "react";
import axios from "axios";
import { toast,ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CreateDeliveryBoy() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        pincodes: "",
        areas: "",
        maxOrdersPerDay: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Submitting Data:", formData); // ✅ Debug frontend data

        try {
            const response = await axios.post(
                "http://localhost:5000/api/delivery/delivery-boys",
                {
                    ...formData,
                    pincodes: formData.pincodes.split(",").map((p) => p.trim()),
                    areas: formData.areas.split(",").map((a) => a.trim()),
                },
                {
                    headers: { "Content-Type": "application/json" },
                }
            );

            toast.success("Delivery boy added successfully!");
            setFormData({ name: "", email: "", phone: "", pincodes: "", areas: "", maxOrdersPerDay: "" });
        } catch (error) {
            console.error("Error adding delivery boy:", error.response?.data || error);
            toast.error(error.response?.data?.message || "Failed to add delivery boy.");
        }
    };

    return (
        <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-lg">
            <ToastContainer />
            <h2 className="text-2xl font-bold mb-4">Create Delivery Boy</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded" required />
                <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded" required />
                <input type="text" name="pincodes" placeholder="Pincodes (comma-separated)" value={formData.pincodes} onChange={handleChange} className="w-full p-2 border rounded" />
                <input type="text" name="areas" placeholder="Areas (comma-separated)" value={formData.areas} onChange={handleChange} className="w-full p-2 border rounded" />
                <input type="number" name="maxOrdersPerDay" placeholder="Max Orders Per Day" value={formData.maxOrdersPerDay} onChange={handleChange} className="w-full p-2 border rounded" />
                <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Submit</button>
            </form>
        </div>
    );
}
