import React, { useState } from "react";

export function UserList({ users, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", age: "" });

  const handleEditClick = (user) => {
    setEditingId(user.id);
    setEditForm({ name: user.name, age: user.age });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({ name: "", age: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editForm.name || !editForm.age) return;

    const result = await onUpdate({
      id: editingId,
      ...editForm,
      age: +editForm.age,
    });
    if (result.success) {
      setEditingId(null);
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  if (!users || users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <div>
      <h2>User List</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((user) => (
          <li
            key={user.id}
            style={{
              padding: "1rem",
              border: "1px solid #ddd",
              marginBottom: "1rem",
              borderRadius: "4px",
            }}
          >
            {editingId === user.id ? (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "0.5rem" }}>
                  <label>Name: </label>
                  <input
                    name="name"
                    value={editForm.name}
                    onChange={handleChange}
                    autoFocus
                  />
                </div>
                <div style={{ marginBottom: "0.5rem" }}>
                  <label>Age: </label>
                  <input
                    name="age"
                    type="number"
                    value={editForm.age}
                    onChange={handleChange}
                  />
                </div>
                <button type="submit">Save</button>
                <button
                  type="button"
                  onClick={handleCancel}
                  style={{ marginLeft: "0.5rem" }}
                >
                  Cancel
                </button>
              </form>
            ) : (
              <div>
                <strong>{user.name}</strong> ({user.age} years old)
                <div style={{ marginTop: "0.5rem" }}>
                  <button onClick={() => handleEditClick(user)}>Edit</button>
                  <button
                    onClick={() => onDelete(user.id)}
                    style={{ marginLeft: "0.5rem", color: "red" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
