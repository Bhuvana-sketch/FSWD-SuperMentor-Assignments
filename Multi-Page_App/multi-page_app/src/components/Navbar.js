import { NavLink } from "react-router-dom";
import "./Navbar.js";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">TaskManager</h2>

      <div className="links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;