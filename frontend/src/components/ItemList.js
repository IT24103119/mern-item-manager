import React from "react";

function ItemList({ items, handleDelete, handleEdit }) {
  return (
    <div>
      <h2>Item List</h2>
      {items.length === 0 ? (
        <p>No items found! Add some items above.</p>
      ) : (
        items.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px"
            }}
          >
            <h3>{item.name}</h3>
            <p>💰 Price: {item.price}</p>
            <p>📦 Category: {item.category}</p>
            <p>🔢 Quantity: {item.quantity}</p>
            <p>📝 Description: {item.description}</p>
            <button
              onClick={() => handleEdit(item)}
              style={{ marginRight: "10px" }}
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => handleDelete(item._id)}
              style={{ color: "red" }}
            >
              🗑️ Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ItemList;