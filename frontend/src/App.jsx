import React, { useState, useEffect, useCallback } from "react";
import axiosInstance from "./api/axiosInstance";
import ProductCard from "./components/ProductCard";
import FiltersBar from "./components/FiltersBar";
import AddProductForm from "./components/AddProductForm";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    categoryId: "",
    minPrice: "",
    maxPrice: "",
  });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load categories once on mount
  useEffect(() => {
    axiosInstance
      .get("/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => setError("Failed to load categories"));
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = { page, limit: 8 };
      if (filters.search) params.search = filters.search;
      if (filters.categoryId) params.categoryId = filters.categoryId;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;

      const { data } = await axiosInstance.get("/products", { params });
      setProducts(data.products);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Reset to page 1 whenever filters change
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleAddProduct = async (productData) => {
    try {
      await axiosInstance.post("/products", productData);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add product");
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axiosInstance.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete product");
    }
  };

  return (
    <div className="container">
      <h1>Product Catalog</h1>

      <AddProductForm categories={categories} onAdd={handleAddProduct} />

      <FiltersBar filters={filters} onChange={handleFilterChange} categories={categories} />

      {error && <p className="error-text">{error}</p>}

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading products...</p>
      ) : products.length === 0 ? (
        <div className="empty-state">No products match your filters.</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onDelete={handleDeleteProduct} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
