import React from "react";
import {Link } from "react-router-dom";


function Navbar({ search, setSearch, onCartClick,  cartCount, wishCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        BooksWagon
      </div>

      <div className="navbar-center">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or author..."
          className="search-bar"
        />
      </div>

      <div className="navbar-right">
        <Link to="/wishlist" className="btn-light">
        ❤️ Wishlist {wishCount > 0 && `(${wishCount})`}
        </Link>
        <button onClick={onCartClick} className="btn-cart">
          🛒 Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
