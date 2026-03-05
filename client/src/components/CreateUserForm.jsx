import React, { useState } from "react";

function CreateUserForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.age) {
      alert("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    const result = await onAdd({
      name: form.name.trim(),
      age: +form.age,
    });

    if (result.success) {
      setForm({ name: "", age: "" });
    } else {
      alert(`Error creating user: ${result.error}`);
    }
    setIsSubmitting(false);
  };

  return (
    <div style={{ marginTop: "2rem" }}>
      <h3>Create New User</h3>
      <form onSubmit={submit} style={{ maxWidth: "300px" }}>
        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="name"
            style={{ display: "block", marginBottom: "0.25rem" }}
          >
            Username:
          </label>
          <input
            id="name"
            type="text"
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="John Doe"
            disabled={isSubmitting}
            style={{
              width: "100%",
              padding: "0.5rem",
              boxSizing: "border-box",
            }}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="age"
            style={{ display: "block", marginBottom: "0.25rem" }}
          >
            Age:
          </label>
          <input
            id="age"
            type="number"
            name="age"
            value={form.age}
            onChange={onChange}
            placeholder="25"
            disabled={isSubmitting}
            style={{
              width: "100%",
              padding: "0.5rem",
              boxSizing: "border-box",
            }}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create User"}
        </button>
      </form>
    </div>
  );
}

export default CreateUserForm;
