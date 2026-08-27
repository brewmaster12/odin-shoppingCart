import { useEffect, useState } from "react"

function ProductCard({product}) {
    const [imageSrc, setImageSrc] = useState(null);
    const [title, setTitle] = useState(null);
    const [price, setPrice] = useState(null);
    const [description, setDescription] = useState(null);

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
                <p>{price}</p>
                <p>{description}</p>
            </div>
            : <p>Loading...</p>
        }
        </>
    )
}

export default ProductCard