import React from "react";
import "../styles/user.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">MyShop</div>
      <div className="search-bar">
        <input type="text" placeholder="Search for products..." />
        <button>Search</button>
      </div>
      <div className="header-icons">
        <span className="icon">🛒</span>
        <span className="icon">👤</span>
      </div>
    </header>
  );
}
