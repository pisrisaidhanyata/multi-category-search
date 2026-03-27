function Header({ setShowLogin }) {
  return (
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
  );
}

export default Header;