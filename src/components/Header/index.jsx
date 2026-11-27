import './index.css';
import logo from '../../assets/logo.jpg';
import { NavLink } from 'react-router-dom';

function Header() {
    return (
        <header>
            <div className="logo">
                <img src={logo} alt="Logo" />
                <h1>Digital Recipe Collection</h1>
            </div>

            <nav className="nav-links">
                <NavLink to="/home" className="link">Home</NavLink>
                <NavLink to="/recipes-collection" className="link">Recipes</NavLink>
            </nav>
        </header>
    );
}

export default Header;