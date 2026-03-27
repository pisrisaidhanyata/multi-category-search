import products from "../data";

function ProductSection() {
  return (
    <div className="products">
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <img src={p.image} alt={p.name} />
          <h4>{p.name}</h4>
          <p>{p.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductSection;