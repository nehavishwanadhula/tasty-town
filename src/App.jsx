
import React from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Dessert from "./Dessert";
import CoolDrinks from "./CoolDrinks";
import AboutUS from "./AboutUS";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import "./App.css";

function App() {
  const cartItems = useSelector((state) => state.cart);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Navigation Bar */}
        <nav className="navbar">

          {/* Logo */}
          <div className="company-logo">
            <h1>Tasty <span>Town.</span></h1>
            <p>FOOD & HAPPINESS</p>
          </div>

          {/* Navigation Links */}
          <div className="nav-menu">

            <Link to="/home" className="nav-link">
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </Link>

            <Link to="/veg" className="nav-link">
              <span className="nav-icon">🥗</span>
              <span>Veg</span>
            </Link>

            <Link to="/nonveg" className="nav-link">
              <span className="nav-icon">🍗</span>
              <span>Non-Veg</span>
            </Link>

            <Link to="/dessert" className="nav-link">
              <span className="nav-icon">🍰</span>
              <span>Desserts</span>
            </Link>

            <Link to="/drinks" className="nav-link">
              <span className="nav-icon">🥤</span>
              <span>Drinks</span>
            </Link>

            <Link to="/aboutus" className="nav-link">
              <span className="nav-icon">ℹ️</span>
              <span>About Us</span>
            </Link>

            <Link to="/cart" className="nav-link cart-link">
              <span className="nav-icon">🛒</span>
              <span>Cart</span>
              <span className="cart-count">{totalItems}</span>
            </Link>

          </div>
        </nav>

        {/* Page Content */}
        <main className="main-content">

          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />

            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/dessert" element={<Dessert />} />
            <Route path="/drinks" element={<CoolDrinks />} />
            <Route path="/aboutus" element={<AboutUS />} />
            <Route path="/cart" element={<Cart />} />

            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>

        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
