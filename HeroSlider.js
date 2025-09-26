import React, { useState, useEffect } from "react";

const slides = [
  { id: 1, image: "/imgs1.jpg", title: "Discover Worlds Beyond Pages" },
  { id: 2, image: "/imgs2.jpg", title: "Fuel Your Imagination with Books" },
  { id: 3, image: "/imgs3.jpg", title: "Your Next Favourite Book Awaits" }
];

export default function HeroSlider() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero-slider">
      <img src={slides[i].image} alt="hero" className="hero-img" />
      <div className="hero-overlay">
        <h1>{slides[i].title}</h1>
      </div>

      <button className="hero-btn left" onClick={() => setI((p) => (p === 0 ? slides.length - 1 : p - 1))}>❮</button>
      <button className="hero-btn right" onClick={() => setI((p) => (p + 1) % slides.length)}>❯</button>

      <div className="hero-dots">
        {slides.map((s, idx) => (
          <div
            key={s.id}
            className={`dot ${idx === i ? "active" : ""}`}
            onClick={() => setI(idx)}
          />
        ))}
      </div>
    </div>
  );
}
