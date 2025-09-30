import "./Navbar.css";
import logo from "../../assets/images/pokemon.png";

function Navbar() {
  return (
    <nav className="navbar">
      <img
        src={logo}
        alt="Pokemon Logo"
        className="logo"
      />
    </nav>
  );
}

export default Navbar;
