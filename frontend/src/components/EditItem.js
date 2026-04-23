import React, { useState, useEffect } from "react";
import axios from "axios";

function EditItem({ API_URL, editItem, setEditItem, fetchItems }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    quantity: "",
    description: ""
  });

  useEffect(() => {
    setFormData(editItem);
  }, [editItem]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`${API_URL}/${editItem._id}`, formData);
    fetchItems();
    setEditItem(null);
  };

  return (
    <div style={{ marginBottom: "20px", backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "5px" }}>
      <h2>✏️ Edit Item</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Item Name" value={formData.name} onChange={handleChange} required /><br /><br />
        <input name="price" placeholder="Item Price" value={formData.price} onChange={handleChange} required /><br /><br />
        <input name="category" placeholder="Item Category" value={formData.category} onChange={handleChange} required /><br /><br />
        <input name="quantity" placeholder="Item Quantity" value={formData.quantity} onChange={handleChange} required /><br /><br />
        <input name="description" placeholder="Item Description" value={formData.description} onChange={handleChange} required /><br /><br />
        <button type="submit" style={{ marginRight: "10px" }}>
          Update Item
        </button>
        <button type="button" onClick={() => setEditItem(null)}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditItem;

