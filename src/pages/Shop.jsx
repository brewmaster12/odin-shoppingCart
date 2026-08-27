import { Link, useOutletContext } from "react-router"
import ProductCard from "../components/ProductCard.jsx"

function Shop() {
    const { addToCart } = useOutletContext();
    const productList = [
        1,
        2,
        3,
    ]

    return (
        <>
        <h1>Shop</h1>
        <div>
            {productList.map((product) => (
                <ProductCard
                key={product}
                product={product}
                addToCart={addToCart}
                />
            ))}
        </div>
        <Link to="/">Click here to go back</Link>
        </>
    )
}

export default Shop