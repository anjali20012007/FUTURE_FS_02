import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Checkout from "./components/Checkout";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <CartProvider>
      <Router>
        <Header onCategorySelect={setSelectedCategory} />
        <main className="container my-4">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <ProductList selectedCategory={selectedCategory} />
                </>
              }
            />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>
      </Router>
       <ToastContainer position="bottom-right" autoClose={2000} />
    </CartProvider>
    
     
  );
}

export default App;

