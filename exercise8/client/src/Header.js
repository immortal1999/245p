import "./Header.css";
import pixelCar from "./img/pixelcar.svg";

function Header({ onMenuClick }) {
  return (
    <>
      <div className="header">
        <button className="menuButton" onClick={onMenuClick} aria-label="Toggle sidebar">
          ☰
        </button>
        <a href="#default" className="logo">
          <img src={pixelCar} alt="Diecast 1/64 logo" />
        </a>
      </div>
    </>
  );
}

export default Header;