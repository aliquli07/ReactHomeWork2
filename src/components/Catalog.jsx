import React from "react";

function Catalog({ products, onAddToCart }) {
  return (
    <section className="catalog">
      <div className="catalog-inner">
        <h1 className="page-title">Catalog</h1>
        <div className="product-grid">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-image">
                <div className="image-box">
                  <span className="image-text">image</span>
                </div>
              </div>
              <div className="product-info">
                <h2 className="product-name">{product.name}</h2>
                <p className="product-size">{product.size}</p>
                <p className="product-price">
                  {product.price.toLocaleString("en-US")} azn.
                </p>
                <button
                  className="btn-main"
                  onClick={() => onAddToCart(product)}
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Catalog;
