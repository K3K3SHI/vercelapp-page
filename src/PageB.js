import React, { useState, useEffect } from "react";
import "./PageA.css";
import Header from "./Header";

// Backend base URL for easy changes in the future
const API_BASE_URL = "https://flaskbackend-try2-production.up.railway.app";

const PageB = () => {
  const [products, setProducts] = useState([]);

  // Fetch products from Flask backend
  useEffect(() => {
    fetch(`${API_BASE_URL}/productlist`)
      .then((res) => res.json())
      .then((data) => {
        // The backend returns { status: "OK", product: [...] }
        setProducts(Array.isArray(data.product) ? data.product : []);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="pageA-wrapper">
      <Header />
      <br />
      <br />
      <h2 className="section-title">Available Products</h2>
      <br />
      <div className="products-grid">
        {products.map((product, index) => (
          <div className="product-card" key={product.id || index}>
            <div className="product-image-wrapper">
              <img
                src={product.image?.startsWith("/static")
                  ? `${API_BASE_URL}${product.image}` // only add prefix for relative paths
                  : product.image}
                alt={product.name}
                className="product-image"
              />
            </div>
            <div className="product-info">
              <h3 className="product-title">{product.name}</h3>
              <p className="product-details">{product.details}</p>
              <div className="product-meta">
                <span className="product-price">₹{product.price}</span>
                <span className="product-category">{product.category}</span>
                <span className="product-brand">{product.brand}</span>
              </div>
              <button
                className="product-btn"
                onClick={() => window.location.href = `/product/${product.id}`}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageB;
