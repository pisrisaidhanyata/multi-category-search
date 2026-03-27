import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import products from "./data";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./App.css";

function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((item) => {
    return (
      (category === "All" || item.category === category) &&
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <>
      {/* HEADER */}
      <div className="header">
        <div className="logo">ShopKart</div>

        <div className="search-section">
          <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="header-right">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </div>
      </div>

      {/* NAVBAR */}
      <div className="navbar">
        <span onClick={() => setCategory("All")}>All</span>
        <span onClick={() => setCategory("Fashion")}>Fashion</span>
        <span onClick={() => setCategory("Jewellery")}>Jewellery</span>
        <span onClick={() => setCategory("Electronics")}>Electronics</span>
      </div>

      {/* HERO */}
      <div className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopKart</h1>
          <p>Explore Categories & Best Deals</p>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="products-section">
        {filteredProducts.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="footer">
        © 2026 ShopKart
      </div>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}

export default App;