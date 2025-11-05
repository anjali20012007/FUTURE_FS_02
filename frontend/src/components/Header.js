import React, { useState } from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";

export default function Header({ onCategorySelect }) {
  const { cart } = useContext(CartContext);
  const [selected, setSelected] = useState("All");

  const handleSelect = (category) => {
    setSelected(category);
    onCategorySelect(category);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm py-3">
      <div className="container d-flex justify-content-between align-items-center">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          MyShop
        </Link>

        <div className="d-flex justify-content-center flex-grow-1">
          <Dropdown>
            <Dropdown.Toggle
              variant="outline-dark"
              id="dropdown-basic"
              className="px-4 py-2"
            >
              {selected}
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => handleSelect("All")}>
                All
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleSelect("Clothing")}>
                Clothing
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleSelect("Electricals")}>
                Electricals
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleSelect("Devices")}>
                Devices
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

       
       <Link className="btn btn-outline-dark btn-sm" to="/checkout">
           🛒 Cart ({cart.length})
        </Link>

      </div>
    </nav>
  );
}
