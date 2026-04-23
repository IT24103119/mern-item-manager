import React, { useState, useEffect } from "react";
import axios from "axios";
import AddItem from "./components/AddItem";
import ItemList from "./components/ItemList";
import EditItem from "./components/EditItem";

const API_URL = "http://localhost:5000/api/items";

function App() {
  const [items, setItems] = useState([]);
  const [editItem, setEditItem] = useState(null);

  // Get all items
  const fetchItems = async () => {
    const res = await axios.get(API_URL);
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Delete item
  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchItems();
  };

  // Edit item
  const handleEdit = (item) => {
    setEditItem(item);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🛒 Item Manager</h1>

      <AddItem API_URL={API_URL} fetchItems={fetchItems} />

      {editItem && (
        <EditItem
          API_URL={API_URL}
          editItem={editItem}
          setEditItem={setEditItem}
          fetchItems={fetchItems}
        />
      )}

      <ItemList
        items={items}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    </div>
  );
}

export default App;