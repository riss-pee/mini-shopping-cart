function ProductList({ products, addToCart }) {
  return (
    <div className="card">
      <h2>Products</h2>

      {products.map((product) => (
        <div className="item" key={product.id}>
          <div>
            <strong>{product.name}</strong>
            <p>₹{product.price}</p>
          </div>
          <button className="btn" onClick={() => addToCart(product)}>
            Add
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
