import { Link } from "react-router"
import "./Home.css"

function Home() {

    return (
        <main className="page">
        <div className="home-hero">
            <h1>Home</h1>
            <h2>A dummy shop and cart app made with React for The Odin Project</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis ab ex minus ut ipsum sit nisi veritatis. Molestiae modi ipsum omnis. Similique fuga error molestiae distinctio odio, pariatur laboriosam ratione.</p>
        </div>
        <Link to="/">Click here to go back</Link>
        </main>
    )
}

export default Home