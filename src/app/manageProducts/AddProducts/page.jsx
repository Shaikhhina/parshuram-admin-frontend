
"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const categoryOptions = {
  "Dairy Products": ["Milk", "Paneer & Cheese", "Ghee & Butter", "Curd & Yogurt", "Sweetened Dairy Beverages", "Buttermilk", "Shrikhand & Amrakhand"],
  "Baking & Cooking Essentials": ["Dessert Premixes"],
  "Bakery": ["Bread", "Cake", "Cookies", "Pastries", "Peda"],
  "Sauce": ["Tomato Sauce", "Soy Sauce", "Barbecue Sauce", "Chili Sauce", "Chocolate Sauce"],
  "Vegetables": ["Carrots", "Potatoes", "Tomatoes", "Spinach", "Fresh Vegetables"],
  "Frozen Foods / Fresh Vegetables": ["Frozen Snacks", "Frozen Vegetbles"],
  "Beverages": ["Juice", "Soda", "Coffee", "Tea", "Instant Drink Mixes / Hot Beverages"],
  "Spices & Condiments": ["Blended Spices"],
  "Snacks & Namkeen": ["Farsan"],
};

const unitOptions = ["L", "ml", "gm", "kg"];

export default function AddProduct() {
  const [file, setFile] = useState(null);
  const [image, setImage] = useState(null);
  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    subCategory: "",
    productDescription: "",
    nutritionalInfo: "",
    price: "",
    quantity: "",
    unit: "",
    availableStock: "",
    offerName: "",
    discount: "",
    offerStartDate: "",
    offerEndDate: "",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (e) => {
    setFormData({ ...formData, category: e.target.value, subCategory: "" });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    // Exclude offer fields from required validation
    const requiredFields = [
      "productName", "category", "subCategory", "productDescription",
      "nutritionalInfo", "price", "quantity", "unit", "availableStock"
    ];

    for (let field of requiredFields) {
      if (!formData[field]) {
        toast.error(`${field.replace(/([A-Z])/g, " $1")} is required!`);
        return;
      }
    }

    if (!file) {
      toast.error("Product image is required!");
      return;
    }

    const formdata = new FormData();
    for (let key in formData) {
      formdata.append(key, formData[key]);
    }
    formdata.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/api/upload/", formdata);
      console.log(res.data);
      setImage(res.data.image);
      toast.success("Product uploaded successfully!");
      // Reset form after successful submission
      setFormData({
        productName: "",
        category: "",
        subCategory: "",
        productDescription: "",
        nutritionalInfo: "",
        price: "",
        quantity: "",
        unit: "",
        availableStock: "",
        offerName: "",
        discount: "",
        offerStartDate: "",
        offerEndDate: "",
      });
      setFile(null);
      setImage(null);
    } catch (err) {
      console.error(err);
      toast.error("Upload failed! Please try again.");
    }
  };

  useEffect(() => {
    axios.get("http://localhost:5000/api/upload/get-image")
      .then(res => {
        console.log(res.data);
        setImage(res.data[0]?.image);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <ToastContainer />
      <h1 className="text-2xl font-bold text-center mb-4">Upload Product</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" name="productName" placeholder="Brand Name" className="border p-2 rounded w-full" onChange={handleInputChange} required />
        <select name="category" value={formData.category} onChange={handleCategoryChange} className="p-2 border rounded" required>
          <option value="">Select Category</option>
          {Object.keys(categoryOptions).map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <select name="subCategory" value={formData.subCategory} onChange={handleInputChange} className="p-2 border rounded" required disabled={!formData.category} >
          <option value="">Select Subcategory</option>
          {formData.category && categoryOptions[formData.category].map((subCat) => (
            <option key={subCat} value={subCat}>{subCat}</option>
          ))}
        </select>
        <input type="number" name="price" placeholder="Price" className="border p-2 rounded w-full" onChange={handleInputChange} required />

        <textarea
          name="productDescription"
          placeholder="Product Description"
          className="border p-2 rounded w-full max-w-xl resize-none h-24"
          onChange={handleInputChange}
          required
        />
        <textarea
          name="nutritionalInfo"
          placeholder="Nutritional Info."
          className="border p-2 rounded w-full max-w-xl resize-none h-24"
          onChange={handleInputChange}
          required/>       
           <input type="text" name="quantity" placeholder="Quantity" className="border p-2 rounded w-full" onChange={handleInputChange} required />
        <select name="unit" value={formData.unit} onChange={handleInputChange} className="p-2 border rounded" required>
          <option value="">Select Unit</option>
          {unitOptions.map((unit) => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>
        <input type="number" name="availableStock" placeholder="Available Stock" className="border p-2 rounded w-full" onChange={handleInputChange} required />
        <input type="file" className="border p-2 rounded w-full" onChange={handleFileChange} />

        {/* Offer Fields */}
        <input type="text" name="offerName" placeholder="Offer Name" className="border p-2 rounded w-full" onChange={handleInputChange} />
        <input type="number" name="discount" placeholder="Discount (%)" className="border p-2 rounded w-full" onChange={handleInputChange} />
      </div>

      <button className="bg-gray-800 text-white px-4 py-2 rounded mt-4 w-full " onClick={handleUpload}>
        Upload Product
      </button>
    </div>
  );
}