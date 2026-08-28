import { useEffect, useState } from "react"
import "./ProductCard.css"

function ProductCard({product, addToCart}) {
    const [imageSrc, setImageSrc] = useState(null);
    const [title, setTitle] = useState(null);
    const [price, setPrice] = useState(null);
    const [description, setDescription] = useState(null);
    const [amount, setAmount] = useState(1);

    useEffect(() => {
        async function getProduct(product) {
            const res = await fetch(`https://fakestoreapi.com/products/${product}`)
            const json = await res.json();
            console.log(json);
            return json;
        }
        getProduct(product).then((result) => {
            setImageSrc(result.image);
            setTitle(result.title);
            setPrice(result.price);
            setDescription(result.description);
        })
    }, []);

    return (
        <>
        { imageSrc ? 
            <div className="product-card">
                <img src={imageSrc}/>
                <h3>{title}</h3>
                <p className="product-price">€{price}</p>
                <p className="product-description">{description}</p>
                <div className="product-controls">
                    <input
                        type="number"
                        value={amount}
                        min="0" max="100" step="1"
                        onChange={(e) => setAmount(Number(e.target.value))}
                        />
                    <button className="add-to-cart" onClick={() => addToCart(product, amount)}
                    >Add to Cart</button>
                </div>
            </div>
            : <p>Loading...</p>
        }
        </>
    )
}

export default ProductCard