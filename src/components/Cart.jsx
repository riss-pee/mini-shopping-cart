function Cart({ cart, increaseQty, decreaseQty, removeItem }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="card">
      <h2>Cart</h2>

      {cart.length === 0 && <p className="empty">Cart is empty 🛒</p>}

      {cart.map((item) => (
        <div className="item" key={item.id}>
          <div>
            <strong>{item.name}</strong>
            <p>
              ₹{item.price} × {item.qty}
            </p>
          </div>

          <div className="actions">
            <button onClick={() => increaseQty(item.id)}>+</button>
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <button className="danger" onClick={() => removeItem(item.id)}>
              ✕
            </button>
          </div>
        </div>
      ))}

      <h3 className="total">Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;
