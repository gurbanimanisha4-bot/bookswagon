import React from "react";

export default function SidebarFilters({ category, setCategory, priceFilter, setPriceFilter, sort, setSort, clearAll, books }) {
  const cats = Array.from(new Set(books.map((b) => b.category))).sort();

  return (
    <aside className="sidebar">
      <div className="filter-box">
        <div className="filter-header">
          <h4>Filters</h4>
          <button onClick={clearAll} className="btn-clear">Clear</button>
        </div>

        <div className="filter-section">
          <h5>Category</h5>
          <button onClick={() => setCategory("All")} className={category === "All" ? "active" : ""}>All</button>
          {cats.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={category === c ? "active" : ""}>
              {c}
            </button>
          ))}
        </div>

        <div className="filter-section">
          <h5>Price</h5>
          <button onClick={() => setPriceFilter("All")} >All</button>
          <button onClick={() => setPriceFilter("<500")} >Below ₹500</button>
          <button onClick={() => setPriceFilter("500-700")} >₹500 - ₹700</button>
          <button onClick={() => setPriceFilter(">700")} >Above ₹700</button>
        </div>

        <div className="filter-section">
          <h5>Sort</h5>
          <select value={sort} onChange={(e) => setSort(e.target.value)} >
            <option value="None">None</option>
            <option value="Low-High">Price: Low → High</option>
            <option value="High-Low">Price: High → Low</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
