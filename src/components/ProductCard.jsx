import { useEffect, useState } from "react"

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
            <div>
                <h3>{title}</h3>
                <img src={imageSrc}/>
                <p>€{price}</p>
                <p>{description}</p>
                <input
                    type="number"
                    value={amount}
                    min="0" max="100" step="1"
                    onChange={(e) => setAmount(Number(e.target.value))}
                    />
                <button onClick={() => addToCart(product, amount)}
                >Add to Cart</button>
            </div>
            : <p>Loading...</p>
        }
        </>
    )
}

export default ProductCard