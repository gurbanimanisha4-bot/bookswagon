import React from "react";
import { Link } from "react-router-dom";

export default function BookCard({ book, addToCart, toggleWishlist, wishlist = [] }) {
  const isWish = Array.isArray(wishlist) && wishlist.some((w) => w.id === book.id);

  return (
    <div className="book-card">
      <Link to={`/book/${book.id}`} className="book-link">
        <img src={book.image} alt={book.title} className="book-img" />
        <h4>{book.title}</h4>
        <p className="author">{book.author}</p>
        <p className="price">₹{book.price}</p>
      </Link>

      <div className="book-actions">
        <button onClick={() => addToCart(book)} className="btn-cart">Add to Cart</button>
        <button onClick={() => toggleWishlist(book)} className="btn-wish">
          {isWish ? "❤️" : "♡"}
        </button>
      </div>
    </div>
  );
}
