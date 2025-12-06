import React from "react";

function CartPage({ cart, onChangeQuantity, onRemove, totalPrice }) {
  function handleInputChange(id, event) {
    const value = Number(event.target.value) || 1;
    onChangeQuantity(id, value);
  }

  return (
    <section className="cart-page">
      <div className="cart-inner">
        <h1 className="page-title">Cart</h1>
        <div className="cart-layout">
          <div className="cart-list">
            {cart.length === 0 && (
              <p className="cart-empty">Your cart is empty.</p>
            )}
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <div className="image-box image-box-small">
                    <span className="image-text">image</span>
                  </div>
                </div>
                <div className="cart-item-main">
                  <div className="cart-item-top">
                    <div>
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-size">{item.size}</p>
                    </div>
                    <button
                      className="link-remove"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="cart-item-bottom">
                    <label className="qty-label">
                      Qty
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleInputChange(item.id, e)}
                        className="qty-input"
                      />
                    </label>
                    <p className="cart-item-price">
                      {(item.price * item.quantity).toLocaleString("en-US")} azn.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="cart-summary">
            <div className="summary-box">
              <h2 className="summary-title">Order</h2>
              <div className="summary-row">
                <span>Items</span>
                <span>{cart.length}</span>
              </div>
              <div className="summary-row">
                <span>Total price</span>
                <span>{totalPrice.toLocaleString("en-US")} azn.</span>
              </div>
              <button className="btn-main btn-full" disabled={cart.length === 0}>
                Place order
              </button>
              {cart.length === 0 && (
                <p className="summary-note">Add items to cart first.</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default CartPage;
