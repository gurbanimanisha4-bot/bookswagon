import React from "react";

export default function CartDrawer({ cart = [], onClose, removeFromCart, changeQty }) {
  const total = cart.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <div className="cart-drawer">
      <button onClick={onClose} className="btn-close">✖</button>
      <h3>🛒 Cart</h3>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          <ul className="cart-list">
            {cart.map((it) => (
              <li key={it.id} className="cart-item">
                <img src={it.image} alt={it.title} className="cart-img" />
                <div className="cart-info">
                  <div>{it.title}</div>
                  <div>₹{it.price} × {it.qty}</div>
                  <div className="qty-actions">
                    <button onClick={() => changeQty(it.id, -1)}>-</button>
                    <button onClick={() => changeQty(it.id, 1)}>+</button>
                    <button onClick={() => removeFromCart(it.id)} className="btn-remove">Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">Total: ₹{total} </div>
          <button className="btn-checkout">Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}
