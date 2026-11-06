import "./SideBar.css";
import { NavLink } from "react-router-dom";
import cuisines from "./data";

function SideBar() {
  return (
    <nav className="sidebar">
      <ul>
        {cuisines.map((c) => (
          <li key={c.id}>
            <NavLink to={`/cuisine/${c.id}`}>
              <img src={c.icon} alt="" />
              <span>{c.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default SideBar;
