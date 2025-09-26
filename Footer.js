import React from "react";

export default function Footer(){
  return(
    <footer className="footer">
      <div>
       <a href="/">Home</a>
        <a href="/about">About</a>
         <a href="/contact">Contact</a>
      </div>
      <div className="socials">
        <a href="http://facebook.com" target="_blank" rel="noreferrer">A</a>
        <a href="http://twitter.com" target="_blank" rel="noreferrer">X</a>
        <a href="http://instagram.com" target="_blank" rel="noreferrer">I</a>
      </div>
      <p>&copy; {new Date().getFullYear()} BooksWagon. All rights reserved </p>
    </footer>
  )
}
