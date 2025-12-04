import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  return (
    <div className="cart-page">
      <h1>Shporta</h1>

      {cart.length === 0 ? (
        <p>Shporta është bosh.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} width="80" />
            <div>
              <h3>{item.title}</h3>
              <p>Price: ${item.price} × {item.qty}</p>
            </div>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))
      )}

      {cart.length > 0 && <button onClick={clearCart}>Clear Cart</button>}
    </div>
  );
}
