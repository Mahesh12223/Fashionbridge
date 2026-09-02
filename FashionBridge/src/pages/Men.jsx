import { useEffect, useState } from "react";

import axios from "axios";

import ProductCard from "../components/ProductCard";

import "../styles/Category.css";

function Men() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/products?category=Men")
      .then((response) => setProducts(response.data));
  }, []);

  return (
    <div className="category-page">
      <h1>Men's Collection</h1>

      <p>Explore the latest men's fashion.</p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Men;
