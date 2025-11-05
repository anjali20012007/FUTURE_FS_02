import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <h4>Your cart is empty</h4>
        <Link className="btn btn-outline-primary mt-3" to="/">Go to products</Link>
      </div>
    );
  }

  return (
    <div>
      <h3>Cart</h3>
      <div className="list-group mb-3">
        {cart.map(item => (
          <div key={item.id} className="list-group-item d-flex align-items-center">
            <img src={item.image} alt={item.title} style={{width:100, height:70, objectFit:"cover"}} />
            <div className="ms-3 flex-grow-1">
              <h6 className="mb-1">{item.title}</h6>
              <div className="small text-muted">₹{item.price} each</div>
            </div>
            <div className="d-flex align-items-center">
              <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
              <span>{item.qty}</span>
              <button className="btn btn-sm btn-outline-secondary ms-2 me-3" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
              <div className="me-3"><strong>₹{item.price * item.qty}</strong></div>
              <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-center">
        <div>
          <button className="btn btn-outline-danger me-2" onClick={() => { if (window.confirm("Clear cart?")) clearCart(); }}>Clear Cart</button>
          <Link className="btn btn-outline-secondary" to="/">Continue Shopping</Link>
        </div>
        <div>
          <h5>Total: ₹{cartTotal}</h5>
          <button className="btn btn-success ms-3" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}
