import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const [form, setForm] = useState({ name: "", email: "", address: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <h4>Your cart is empty</h4>
        <button className="btn btn-primary" onClick={() => navigate("/")}>Shop now</button>
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = "Valid email required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.phone.match(/^[0-9]{10}$/)) e.phone = "Enter 10 digit phone";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // simulate order processing
    const orderId = "ORD" + Math.floor(Math.random() * 1000000);
    setSuccess({ orderId, name: form.name, total: cartTotal });
    clearCart();
    localStorage.removeItem("fi_cart");
  };

  return (
    <div>
      <h3>Checkout</h3>
      {success ? (
        <div className="alert alert-success">
          <h5>Thank you, {success.name}!</h5>
          <p>Your order <strong>{success.orderId}</strong> has been placed. Total paid: <strong>₹{success.total}</strong></p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>Back to Shop</button>
        </div>
      ) : (
        <div className="row">
          <div className="col-md-6">
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input className={`form-control ${errors.name ? "is-invalid" : ""}`} value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
                <div className="invalid-feedback">{errors.name}</div>
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input className={`form-control ${errors.email ? "is-invalid" : ""}`} value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
                <div className="invalid-feedback">{errors.email}</div>
              </div>
              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input className={`form-control ${errors.phone ? "is-invalid" : ""}`} value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} />
                <div className="invalid-feedback">{errors.phone}</div>
              </div>
              <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea className={`form-control ${errors.address ? "is-invalid" : ""}`} rows="3" value={form.address} onChange={e=>setForm({...form, address: e.target.value})} />
                <div className="invalid-feedback">{errors.address}</div>
              </div>
              <button className="btn btn-success" type="submit">Place Order (Simulate)</button>
            </form>
          </div>

          <div className="col-md-6">
            <h5>Order Summary</h5>
            <ul className="list-group mb-3">
              {cart.map(it => (
                <li key={it.id} className="list-group-item d-flex justify-content-between">
                  <div>
                    <strong>{it.title}</strong>
                    <div className="small text-muted">qty: {it.qty} × ₹{it.price}</div>
                  </div>
                  <div>₹{it.qty * it.price}</div>
                </li>
              ))}
              <li className="list-group-item d-flex justify-content-between">
                <strong>Total</strong>
                <strong>₹{cartTotal}</strong>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
