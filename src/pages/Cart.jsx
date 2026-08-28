import { Link, useOutletContext } from "react-router"
import { useEffect, useState } from "react";
import CartItem from "../components/CartItem.jsx";
import "./Cart.css"

function Cart() {
    const { cartContent, updateQuantity, removeFromCart } = useOutletContext();
    const [productDetails, setProductDetails] = useState({});

    useEffect(() => {
        async function fetchAll() {
            const ids = [...cartContent.keys()];
            const results = await Promise.all(
                ids.map(id => fetch(`https://fakestoreapi.com/products/${id}`).then(r => r.json()))
            );
            const details = {};
            results.forEach(p => { details[p.id] = p; });
            setProductDetails(details);
        }
        if (cartContent.size > 0) fetchAll();
    }, [cartContent]);

    const total = [...cartContent.entries()].reduce((sum, [id, qty]) => {
        const price = productDetails[id]?.price || 0;
        return sum + price * qty
    }, 0);

    return (
        <main className="page">
        <h1>Cart</h1>
        {cartContent.size === 0 ? (
            <p>Your cart is empty.</p>
        ) : (
        <div>
            {[...cartContent.entries()].map(([product, quantity]) => {
                const details = productDetails[product];
                if (!details) return <p key={product}>Loading...</p>;

                return (
                    <CartItem
                        key={product}
                        product={product}
                        title={details.title}
                        image={details.image}
                        price={details.price}
                        quantity={quantity}
                        updateQuantity={updateQuantity}
                        removeFromCart={removeFromCart}
                    />
                );
            })}
            <h2 className="cart-total">Total: €{total.toFixed(2)}</h2>
        </div>
        )}
        <Link to="/">Click here to go back</Link>
        </main>
    )
}

export default Cart