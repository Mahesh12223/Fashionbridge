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
          </Link>

          <Link to="/women">
            <h2>Women</h2>
            <p>Women's Collection</p>
          </Link>

          <Link to="/kids">
            <h2>Kids</h2>
            <p>Kids' Collection</p>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
