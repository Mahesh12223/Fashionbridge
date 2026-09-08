import { Link } from "react-router-dom";

import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div>
          <h1>Welcome to FashionBridge</h1>

          <p>Fashion for Everyone</p>

          <Link to="/products">Shop Now</Link>
        </div>
      </section>

      <section className="categories">
        <h2>Shop By Category</h2>

        <div className="category-grid">
          <Link to="/men">
            <h2>Men</h2>
            <p>Men's Collection</p>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSukrKz13J0GWigD8HroDQjYTNIdj8uelFGqjXP8qDNEQ&s=10"
              alt=""
            />
          </Link>

          <Link to="/women">
            <h2>Women</h2>
            <p>Women's Collection</p>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb66lNz9d6pT3ht6Dy3BMQ2zRFuJKwRzm4EdZqhiP6xg&s=10"
              alt=""
            />
          </Link>

          <Link to="/kids">
            <h2>Kids</h2>
            <p>Kids' Collection</p>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLopLavBhY5D2XOlxMwa5f6Sq9JfRE89am6zTF3vlm_A&s=10"
              alt=""
            />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
