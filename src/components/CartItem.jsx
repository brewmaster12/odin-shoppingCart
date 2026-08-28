function CartItem({ product, title, image, price, quantity, updateQuantity, removeFromCart }) {
    
    return (
        <div>
            <img src={image} />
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