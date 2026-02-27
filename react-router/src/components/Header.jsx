import { NavLink } from "react-router-dom";
import "./Header.css"; // optional for styling

const Header = () => {
  return (
    <header className="header">
      <div className="logo">MyApp</div>
      <nav className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active-link" : "-link")}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Contact
        </NavLink>
        <NavLink
          to="/movie"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Movie
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
