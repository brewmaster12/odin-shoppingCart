import { useEffect, useState } from "react"

function CartItem({ product, quantity, updateQuantity, removeFromCart }) {
    const [imageSrc, setImageSrc] = useState(null);
    const [title, setTitle] = useState(null);
    const [price, setPrice] = useState(null);

    useEffect(() => {
        async function getProduct() {
            const res = await fetch(`https://fakestoreapi.com/products/${product}`);
            const json = await res.json();
            setImageSrc(json.image);
            setTitle(json.title);
            setPrice(json.price);
        }
        getProduct();
    }, [product]);

    if (!imageSrc) return <p>Loading...</p>;

    return (
        <div>
            <img src={imageSrc} />
            <h3>{title}</h3>
            <p>€{price} each</p>
            <button onClick={() => updateQuantity(product, quantity - 1)}>-</button>
            <span> {quantity} </span>
            <button onClick={() => updateQuantity(product, quantity + 1)}>+</button>
            <p>Subtotal: €{(price * quantity).toFixed(2)}</p>
            <button onClick={() => removeFromCart(product)}>Remove</button>
        </div>
    );
}

export default CartItem;