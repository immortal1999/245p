import "./SideBar.css";
import {Link} from "react-router-dom"

function SideBar({ isOpen }){
    return(
        <div className={isOpen ? "sidenav open" : "sidenav"}>
          <div className="sidenavLinks">
            <Link to="/">Weather</Link>
            <Link to="ProductView">Products</Link>
          </div>
        </div>
    );
}

export default SideBar;
