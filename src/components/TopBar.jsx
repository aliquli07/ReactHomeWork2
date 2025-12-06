import React from "react";

function TopBar({ page, onChangePage, totalItems }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <span className="brand-name">Furniture shop</span>
        </div>
        <div className="topbar-center">
          <button
            className={page === "catalog" ? "tab tab-active" : "tab"}
            onClick={() => onChangePage("catalog")}
          >
            Catalog
          </button>
          <button
            className={page === "cart" ? "tab tab-active" : "tab"}
            onClick={() => onChangePage("cart")}
          >
            Cart ({totalItems})
          </button>
        </div>
        <div className="topbar-right">
          <span className="topbar-text">Simple demo</span>
        </div>
      </div>
    </header>
  );
}

export default TopBar;
