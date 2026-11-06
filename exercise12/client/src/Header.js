import "./Header.css";
import { NavLink } from "react-router-dom";
import cuisines from "./data";

function Header() {
  return (
    <header className="header">
      <h2 className="title">Food</h2>
      <nav className="headerLinks">
        <NavLink to="/" end>Home</NavLink>
        {cuisines.map((c) => (
          <NavLink key={c.id} to={`/cuisine/${c.id}`}>{c.name}</NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
