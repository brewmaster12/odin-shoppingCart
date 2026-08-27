import { Link } from "react-router"
import ProductCard from "../components/ProductCard.jsx"

function Shop() {

    return (
        <>
        <div>"shop"</div>
        <ProductCard product="1"/>
        <Link to="/">Click here to go back</Link>
        </>
    )
}

export default Shop