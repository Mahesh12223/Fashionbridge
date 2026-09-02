import { useEffect, useState } from "react";

import axios from "axios";

import ProductCard from "../components/ProductCard";

import "../styles/Category.css";

function Women() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/products?category=Women")
      .then((response) => setProducts(response.data));
  }, []);

  return (
    <div className="category-page">
      <h1>Women's Collection</h1>

      <p>Discover the latest women's fashion.</p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Women;
