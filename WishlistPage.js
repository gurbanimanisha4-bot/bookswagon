import React from "react";

export default function WishlistPage({ wishlist = [], removeFromWishlist}){
    return(
        <div className="wishlist-page">
            <h2>❤️ Wishlist</h2>
            {wishlist.length === 0? <p>No items in wishlist</p> : (
                <ul className="wishlist-list">
                    {wishlist.map((b) => (
                        <li key={b.id} className="wishlist-item">
                            <img src={b.image} alt={b.title} className="wishlist-img"/>
                            <div>
                                <div>{b.title}</div>
                                <div>{b.price}</div>
                            </div>
                             <button onClick={() => removeFromWishlist(b.id)} className="btn-remove">Remove</button>
                        </li>
                       
                    ))}
                </ul>
            )}
        </div>
    )
}
