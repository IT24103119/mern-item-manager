import React, { useState } from "react";
import axios from "axios";

function AddItem({ API_URL, fetchItems }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    quantity: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API_URL, formData);
    fetchItems();
    setFormData({
      name: "",
      price: "",
      category: "",
      quantity: "",
      description: ""
    });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Add New Item</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Item Name" value={formData.name} onChange={handleChange} required /><br /><br />
        <input name="price" placeholder="Item Price" value={formData.price} onChange={handleChange} required /><br /><br />
        <input name="category" placeholder="Item Category" value={formData.category} onChange={handleChange} required /><br /><br />
        <input name="quantity" placeholder="Item Quantity" value={formData.quantity} onChange={handleChange} required /><br /><br />
        <input name="description" placeholder="Item Description" value={formData.description} onChange={handleChange} required /><br /><br />
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}

export default AddItem;