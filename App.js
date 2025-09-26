import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import SidebarFilters from "./components/SidebarFilters";
import BookList from "./components/BookList";
import BookDetail from "./components/BookDetail";
import CartDrawer from "./components/CartDrawer";
import WishlistPage from "./components/WishlistPage";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");
  const [sort, setSort] = useState("None");

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch("/books.json");
        if (!res.ok) throw new Error("Failed to fetch books");
        const data = await res.json();
        setBooks(data);
      } catch (err) {
        setError(err.message || "Error");
      }
      setLoading(false);
    };
    load();
  }, []);

  const getFilteredBooks = () => {
    let result = [...books];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          (b.author && b.author.toLowerCase().includes(q))
      );
    }
    if (category !== "All") result = result.filter((b) => b.category === category);
    if (priceFilter === "<500") result = result.filter((b) => b.price < 500);
    else if (priceFilter === "500-700")
      result = result.filter((b) => b.price >= 500 && b.price <= 700);
    else if (priceFilter === ">700") result = result.filter((b) => b.price > 700);

    if (sort === "Low-High") result.sort((a, b) => a.price - b.price);
    else if (sort === "High-Low") result.sort((a, b) => b.price - a.price);

    return result;
  };

  const addToCart = (book) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === book.id);
      if (found)
        return prev.map((p) =>
          p.id === book.id ? { ...p, qty: p.qty + 1 } : p
        );
      return [...prev, { ...book, qty: 1 }];
    });
  };
  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((p) => p.id !== id));
  const changeQty = (id, delta) =>
    setCart((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p
      )
    );

  const toggleWishlist = (book) =>
    setWishlist((prev) =>
      prev.some((p) => p.id === book.id)
        ? prev.filter((p) => p.id !== book.id)
        : [...prev, book]
    );
  const removeFromWishlist = (id) =>
    setWishlist((prev) => prev.filter((p) => p.id !== id));

  const cartCount = cart.reduce((s, it) => s + it.qty, 0);
  const wishCount = wishlist.length;

  const Home = (
    <div>
      <HeroSlider />
      <div className="main-layout">
        <SidebarFilters
          category={category}
          setCategory={setCategory}
          priceFilter={priceFilter}
          setPriceFilter={setPriceFilter}
          sort={sort}
          setSort={setSort}
          clearAll={() => {
            setCategory("All");
            setPriceFilter("All");
            setSort("None");
            setSearch("");
          }}
          books={books}
        />
        <div className="book-list-wrapper">
          {loading ? (
            <p style={{textAlign: "center"}}>Loading books...</p>
          ) : error ? (
            <p style={{color: "red", textAlign: "center"}}>{error}</p>
          ) : (
            <BookList
              books={getFilteredBooks()}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
              search={search}
            />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <Navbar
        search={search}
        setSearch={setSearch}
        onCartClick={() => setCartOpen(true)}
       
        cartCount={cartCount}
        wishCount={wishCount}
      />

      <Routes>
        <Route path="/" element={Home} />
        <Route
          path="/book/:id"
          element={
            <BookDetail
              books={books}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
            />
          }
        />
        <Route path="/wishlist" element={<wishlistPage wishlist={wishlist} removeFromWishlist={removeFromWishlist}/>}/>
      </Routes>

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          removeFromCart={removeFromCart}
          changeQty={changeQty}
        />
      )}
      
      <Footer />
    </div>
  );
}

export default App;
