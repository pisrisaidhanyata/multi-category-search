function Navbar() {
  return (
    <div className="navbar">
  <span onClick={() => setCategory("All")}>All</span>
  <span onClick={() => setCategory("Fashion")}>Fashion</span>
  <span onClick={() => setCategory("Jewellery")}>Jewellery</span>
  <span onClick={() => setCategory("Electronics")}>Electronics</span>
</div>
  );
}

export default Navbar;