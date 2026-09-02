import { useEffect, useState } from "react";

import axios from "axios";

import ProductCard from "../components/ProductCard";

import "../styles/Category.css";

function Kids() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/products?category=Kids")
      .then((response) => setProducts(response.data));
  }, []);

  return (
    <div className="category-page">
      <h1>Kids' Collection</h1>

      <p>Fun and comfortable fashion for kids.</p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Kids;
