import React, { useState } from "react";

const AddProductForm = ({ categories, onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category_id: "",
  });
  const [error, setError] = useState("");

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Product name is required");
      return;
    }
    if (form.price === "" || isNaN(form.price) || Number(form.price) < 0) {
      setError("Please enter a valid price");
      return;
    }

    onAdd({
      ...form,
      price: Number(form.price),
      stock: form.stock === "" ? 0 : Number(form.stock),
      category_id: form.category_id || null,
    });

    setForm({ name: "", description: "", price: "", stock: "", category_id: "" });
    setError("");
  };

  return (
    <form className="add-product-form" onSubmit={handleSubmit}>
      {error && <p className="error-text" style={{ gridColumn: "1 / -1" }}>{error}</p>}

      <input
        type="text"
        placeholder="Product name"
        value={form.name}
        onChange={handleChange("name")}
      />
      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleChange("price")}
        min="0"
        step="0.01"
      />
      <input
        type="number"
        placeholder="Stock quantity"
        value={form.stock}
        onChange={handleChange("stock")}
        min="0"
      />
      <select value={form.category_id} onChange={handleChange("category_id")}>
        <option value="">No category</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <textarea
        placeholder="Description (optional)"
        rows={2}
        value={form.description}
        onChange={handleChange("description")}
      />

      <button type="submit">Add Product</button>
    </form>
  );
};

export default AddProductForm;
