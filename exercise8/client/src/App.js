import { useState } from "react";
import './App.css';
import "./Header.css";

// Components
import Header from "./Header";
import Footer from "./Footer";
import SideBar from "./SideBar";
import Body from "./Body";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="App">
      <Header onMenuClick={toggleSidebar}/>{}
      <div className="layout">
        <SideBar isOpen={sidebarOpen}/>
        <Body/>
      </div>
      <Footer/>
    </div>
  );
}

export default App;
