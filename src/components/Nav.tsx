import { NavLink } from "react-router-dom";
import "./Nav.css";

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <NavLink to="/" className="nav-brand">
          <span className="nav-logo" aria-hidden="true">SS</span>
          <span className="nav-title">SnapStock</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/demo" className={({ isActive }) => isActive ? "active" : ""}>
            Demo
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
