import React from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";

export default function ProductCard({ product, onAdd }) {
  return (
    <Card className="shadow-sm border-0 rounded-4 h-100">
      <Card.Img
        variant="top"
        src={product.image}
        alt={product.title}
        style={{ height: "250px", objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>₹{product.price}</Card.Text>
        <Card.Text>⭐ {product.rating} / 5</Card.Text>
        <div className="d-flex justify-content-between align-items-center">
          <Button variant="warning" size="sm" onClick={onAdd}>
            Add to Cart
          </Button>
          <Link
            to={`/product/${product.id}`}
            className="btn btn-outline-dark btn-sm"
          >
            See Details
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}
