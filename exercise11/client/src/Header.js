import "./Header.css";
import pixelCar from "./img/pixelcar.svg";

function Header() {
  return (
    <div className="header">
      <div className="logo">
        <img src={pixelCar} alt="Diecast 1/64 logo" />
      </div>
    </div>
  );
}

export default Header;
