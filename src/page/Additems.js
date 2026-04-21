import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { backend_url } from "../App";

const Add = ({ token }) => {
  const [images, setImages] = useState([null, null, null, null]); // Store 4 images in array

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [bestSeller, setBestSeller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    setImages((prev) => {
      const newImages = [...prev];
      newImages[index] = file;
      return newImages;
    });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestSeller", bestSeller);
      formData.append("sizes", JSON.stringify(sizes));

      images.forEach((img, idx) => {
        if (img) formData.append(`image${idx + 1}`, img);
      });

      const response = await axios.post(
        "http://localhost:5000/product/add",
        formData,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setName("");
        setDescription("");
        setPrice("");
        setCategory("");
        setSubCategory("");
        setImages([null, null, null, null]);
      } else {
        toast.error(response.data.message || "Failed to add product");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server Error");
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="p-8">
      <h2 className="text-xl font-bold mb-4">Upload Images</h2>
      <div className="flex gap-4">
        {images.map((img, index) => (
          <label
            key={index}
            className="border-dotted border-2 h-24 w-24 flex items-center justify-center cursor-pointer overflow-hidden relative"
          >
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(e, index)}
              hidden
            />
            {img ? (
              <img
                src={URL.createObjectURL(img)}
                alt={`preview ${index + 1}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-gray-500 text-sm">Upload</span>
            )}
          </label>
        ))}
      </div>

      <div className="mt-6">
        <label className="block text-gray-700 mb-1">Product Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="border-2 border-gray-300 w-full p-2 rounded"
          required
        />
      </div>

      <div className="mt-4">
        <label className="block text-gray-700 mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border-2 border-gray-300 w-full p-2 rounded"
          rows={3}
        />
      </div>

      <div className="mt-4 flex gap-4">
        <div>
          <label className="block text-gray-700 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border-2 border-gray-300 p-2 rounded"
          >
            <option value="">Select</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Subcategory</label>
          <select
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
            className="border-2 border-gray-300 p-2 rounded"
          >
            <option value="">Select</option>
            <option value="Top">Top Wear</option>
            <option value="Bottom">Bottom Wear</option>
            <option value="Winter">Winter Wear</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border-2 border-gray-300 p-2 rounded"
            min="1"
            max="10000"
          />
        </div>
      </div>

      <div className="mt-4 flex gap-2 items-center">
        <input
          type="checkbox"
          checked={bestSeller}
          onChange={() => setBestSeller(!bestSeller)}
        />
        <span>Add to Best Seller</span>
      </div>

      <button
        type="submit"
        className="mt-6 bg-black text-white px-6 py-2 rounded"
      >
        Add Product
      </button>
    </form>
  );
};

export default Add;