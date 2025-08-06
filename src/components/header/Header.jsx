import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <header className="container__menu">
            <h1>Maquet<span className="container__site">Smart</span></h1>

            
            <nav className="container__nav">
                <NavLink to="/gallery">Galeria</NavLink>
                <NavLink to="/planes">Planes</NavLink>
                <NavLink to="/questions">Preguntas Frecuentes</NavLink>
                <NavLink to="/proforma">Proforma</NavLink>
                <NavLink to="/contacto">Contacto</NavLink>
            </nav>

            
            <nav>
                <NavLink to="/login" className="button header__button-login">Ingresar</NavLink>
            </nav>
        </header>
    )
}

export default Header;
