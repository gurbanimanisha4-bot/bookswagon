import React from "react";
import { useParams, Link } from "react-router-dom";

export default function BookDetail({ books = [], addToCart, toggleWishlist, wishlist = [] }) {
  const { id } = useParams();
  const book = books.find((b) => b.id === id);

  if (!book) return <h3 style={{textAlign: "center"}}>Book not found</h3>;
  const isWish = wishlist.some((w) => w.id === book.id);

  return (
    <div className="book-detail">
      <img src={book.image} alt={book.title} className="detail-img" />
      <div className="detail-info">
        <h2>{book.title}</h2>
        <p>by <strong>{book.author}</strong></p>
        <p className="detail-price">₹{book.price}</p>
        <p>{book.description}</p>

        <div className="detail-actions">
          <button onClick={() => addToCart(book)} className="btn-cart">Add to Cart</button>
          <button onClick={() => toggleWishlist(book)} className="btn-wish">
            {isWish ? "❤️ In Wishlist" : "♡ Add to Wishlist"}
          </button>
          <Link to="/" className="btn-back">← Back</Link>
        </div>
      </div>
    </div>
  );
}
