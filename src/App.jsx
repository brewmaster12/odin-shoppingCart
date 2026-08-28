import Navbar from "./components/Navbar"
import { Outlet } from "react-router"
import { useState } from "react";

function App() {
  const [cartContent, setCartContent] = useState(new Map());

  function addToCart(product, amount) {
        setCartContent(prev => {
            const next = new Map(prev);
            next.set(product, (next.get(product) || 0) + Number(amount));
            return next;
        });
    }
  
  function updateQuantity(product, amount) {
    setCartContent(prev => {
      const next = new Map(prev);
          if (amount <= 0) {
              next.delete(product);
          } else {
              next.set(product, amount);
          }
          return next;
    });
  }

  function removeFromCart(product) {
      setCartContent(prev => {
          const next = new Map(prev);
          next.delete(product);
          return next;
      });
  }

  return (
    <>
      <Navbar cartContent={cartContent} />
      <Outlet context={{ cartContent, addToCart, updateQuantity, removeFromCart }} />
    </>
  )
}

export default App
