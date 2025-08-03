import { Link } from "react-router-dom";

function Header() {
    return (
        <header>
            <h1>Ferramentas Express</h1>
            <nav>
                <Link to={'/'}>Início</Link>
                <Link to={'/gerador-senhas'}>Gerador de Senhas</Link>
                <Link to={'/calculadora-imc'}>IMC</Link>
                <Link to={'/contador-palavras'} >Contador</Link>
            </nav>
        </header>
    )
}

export default Header