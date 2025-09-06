import { Link } from "react-router-dom";

export default function Menu(){
    return(
        <header className="Home">
            <h1>Loja TechInova</h1>

            <nav>
                <Link to={"/"}>Home</Link>
                <Link to={"/aparelhos"}>Aparelhos</Link>
            </nav>
        </header>
    );
}