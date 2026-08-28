import "./CartItem.css"

function CartItem({ product, title, image, price, quantity, updateQuantity, removeFromCart }) {

    return (
        <div className="cart-item">
            <img src={image} alt={title} />
            <div>
                <h3>{title}</h3>
                <p className="unit-price">€{price} each</p>
                <div className="qty-stepper">
                    <button onClick={() => updateQuantity(product, quantity - 1)}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => updateQuantity(product, quantity + 1)}>+</button>
                </div>
            </div>
            <p className="subtotal">€{(price * quantity).toFixed(2)}</p>
            <button className="remove-btn" onClick={() => removeFromCart(product)}>Remove</button>
        </div>
    );
}

export default CartItem;