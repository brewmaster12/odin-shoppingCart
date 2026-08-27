import Navbar from "./components/Navbar"
import { Outlet } from "react-router"
import { useState } from "react";

function App() {
  const [cartContent, setCartContent] = useState(new Map());

  function addToCart(product, amount) {
        setCartContent(prev => {
            const next = new Map(prev);
            next.set(product, (next.get(product) || 0) + Number(amount));
            console.log(next);
            return next;
        });
    }

  return (
    <>
      <Navbar cartContent={cartContent} />
      <Outlet context={{ cartContent, addToCart }} />
    </>
  )
}

export default App
