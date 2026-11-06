import "./Header.css";
import pixelCar from "./img/pixelcar.svg";
import {Link} from "react-router-dom";

function Header({ onMenuClick }) {
  return (
    <>
      <div className="header">
        <button className="menuButton" onClick={onMenuClick} aria-label="Toggle sidebar">
          ☰
        </button>
        <div className="logo">
          <img src={pixelCar} alt="Diecast 1/64 logo" />
        </div>
        <div className="headerLinks">
            <Link to="/">Weather</Link>
            <Link to="ProductView">Products</Link>
        </div>
      </div>
    </>
  );
}

export default Header;