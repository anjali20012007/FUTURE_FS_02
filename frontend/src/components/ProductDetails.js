import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (!product) return <p className="text-center mt-5 text-danger">Product not found</p>;

  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 text-center mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold mb-2">{product.title}</h2>
          <p className="text-muted mb-2">{product.category}</p>
          <h4 className="text-success mb-3">₹{product.price}</h4>

          <ul className="list-unstyled mb-3">
            <li><strong>Rating:</strong> ⭐ {product.rating} / 5</li>
            <li><strong>Size:</strong> {product.size}</li>
            <li><strong>Quality:</strong> {product.quality}</li>
          </ul>

          <p className="mb-4">{product.description}</p>

          <div className="d-flex gap-3">
            <button className="btn btn-warning fw-semibold">Add to Cart</button>
            <Link to="/" className="btn btn-outline-dark">← Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

