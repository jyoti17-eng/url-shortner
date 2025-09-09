import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">URL Shortener</h1>
      <div className="nav-links">
        <Link to="/">Shorten</Link>
        <Link to="/stats">Statistics</Link>
      </div>
    </nav>
  );
}

export default Navbar;
