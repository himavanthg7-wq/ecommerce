import React from "react";

const FiltersBar = ({ filters, onChange, categories }) => {
  const handleChange = (field) => (e) => {
    onChange({ ...filters, [field]: e.target.value });
  };

  return (
    <div className="filters-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={filters.search}
        onChange={handleChange("search")}
      />

      <select value={filters.categoryId} onChange={handleChange("categoryId")}>
        <option value="">All categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Min price"
        value={filters.minPrice}
        onChange={handleChange("minPrice")}
        min="0"
      />

      <input
        type="number"
        placeholder="Max price"
        value={filters.maxPrice}
        onChange={handleChange("maxPrice")}
        min="0"
      />
    </div>
  );
};

export default FiltersBar;
