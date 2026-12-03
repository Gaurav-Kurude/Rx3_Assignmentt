
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="navbar-logo">School Management</h2>

      <div className="navbar-links">
        <NavLink to="/">Students</NavLink>
        <NavLink to="/class">Class View</NavLink>
        <NavLink to="/school">School View</NavLink>
        <NavLink to="/teachers">Teachers</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
