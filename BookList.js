import React from "react";
import BookCard from "./BookCard";

export default function BookList({ books, addToCart, toggleWishlist, wishlist = [] }) {
  if (!Array.isArray(books) || books.length === 0) {
    return <p className="no-books">No books match your filters.</p>;
  }
  return (
    <div className="book-grid">
      {books.map((b) => (
        <BookCard
          key={b.id}
          book={b}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
        />
      ))}
    </div>
  );
}
