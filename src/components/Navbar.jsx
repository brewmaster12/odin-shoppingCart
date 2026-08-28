import { Link } from "react-router"
import "./Navbar.css"

function Navbar({cartContent}) {
    const totalItems = [...cartContent.values()].reduce((sum, n) => sum + n, 0);

    return (
        <>
        <nav className="navbar">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="shop">Shop</Link></li>
                <li><Link to="cart">Cart <span className="cart-count">({totalItems})</span></Link></li>
            </ul>
        </nav>
        </>
    )
}

export default Navbar