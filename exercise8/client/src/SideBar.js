import "./SideBar.css";

function SideBar({ isOpen }){
    return(
        <div className={isOpen ? "sidenav open" : "sidenav"}>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#clients">Clients</a>
        <a href="#contact">Contact</a>
        </div>
    );
}

export default SideBar;
