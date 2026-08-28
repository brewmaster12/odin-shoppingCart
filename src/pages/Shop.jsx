import { Link, useOutletContext } from "react-router"
import ProductCard from "../components/ProductCard.jsx"
import "./Shop.css"

function Shop() {
    const { addToCart } = useOutletContext();
    const productList = [1,2,3,4,5,6,7,8,9,10]

    return (
        <main className="page">
        <h1>Shop</h1>
        <div className="shop-grid">
            {productList.map((product) => (
                <ProductCard
                key={product}
                product={product}
                addToCart={addToCart}
                />
            ))}
        </div>
        <Link to="/">Click here to go back</Link>
        </main>
    )
}

export default Shop