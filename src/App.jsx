import React, { useState, useMemo } from "react";
import { products } from "./data.js";
import TopBar from "./components/TopBar.jsx";
import Catalog from "./components/Catalog.jsx";
import CartPage from "./components/CartPage.jsx";

function App() {
  const [page, setPage] = useState("catalog");
  const [cart, setCart] = useState([]);

  function handleAddToCart(product) {
    setCart((prev) => {
      const item = prev.find((x) => x.id === product.id);
      if (item) {
        return prev.map((x) =>
          x.id === product.id ? { ...x, quantity: x.quantity + 1 } : x
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function handleChangeQuantity(id, value) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(1, value) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemove(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <div className="page-root">
      <TopBar
        page={page}
        onChangePage={setPage}
        totalItems={totalItems}
      />
      <main className="page-main">
        {page === "catalog" && (
          <Catalog products={products} onAddToCart={handleAddToCart} />
        )}
        {page === "cart" && (
          <CartPage
            cart={cart}
            onChangeQuantity={handleChangeQuantity}
            onRemove={handleRemove}
            totalPrice={totalPrice}
          />
        )}
      </main>
    </div>
  );
}

export default App;
