import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import ProductCard from "./ProductCard";

export default function ProductList({ selectedCategory }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  if (loading) return <p>Loading...</p>;

  
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          p => p.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="row">
      {filteredProducts.map(p => (
        <div className="col-md-4 mb-4" key={p.id}>
          <ProductCard product={p} onAdd={() => addToCart(p)} />
        </div>
      ))}
    </div>
  );
}
