import React from "react";

const ProductCard = ({ product, onDelete }) => {
  const stockLabel =
    product.stock === 0 ? (
      <span className="stock-out">Out of stock</span>
    ) : product.stock <= 10 ? (
      <span className="stock-low">Only {product.stock} left</span>
    ) : (
      `${product.stock} in stock`
    );

  return (
    <div className="product-card">
      {product.category_name && (
        <span className="category-tag">{product.category_name}</span>
      )}
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="product-price">₹{Number(product.price).toFixed(2)}</div>
      <div className="stock-info">{stockLabel}</div>
      <div className="card-actions">
        <button className="danger" onClick={() => onDelete(product.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
