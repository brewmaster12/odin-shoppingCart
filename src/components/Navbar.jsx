import { Link } from "react-router"

function Navbar({cartContent}) {
    const totalItems = [...cartContent.values()].reduce((sum, n) => sum + n, 0);

    return (
        <>
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="shop">Shop</Link></li>
                <li><Link to="cart">Cart ({totalItems})</Link></li>
            </ul>
        </nav>
        </>
    )
}

export default Navbar