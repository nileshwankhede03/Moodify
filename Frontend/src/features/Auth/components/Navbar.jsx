import { NavLink } from 'react-router-dom';
import logo from '../../../assets/logo.png';
import '../style/navbar.scss';

const Navbar = () => {
  return (
    <header className="nav-bar">
      <nav className="nav-container">

        <div className="logo">
          <img src={logo} alt="logo" />
        </div>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
