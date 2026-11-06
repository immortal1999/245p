import { useState } from "react";
import './App.css';
import "./Header.css";

// External Libraries
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Header from "./Header";
import Footer from "./Footer";
import SideBar from "./SideBar";

import WeatherView from "./WeatherView";
import ExampleDataView from "./ProductView";
import ProductView from "./ProductView";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <>
    <div className="App">
      <BrowserRouter>
        <Header onMenuClick={toggleSidebar}/>{}
        <div className="layout">
          <SideBar isOpen={sidebarOpen}/>
          <Routes>
            <Route index element={<WeatherView />} />
            <Route path="productview" element={<ProductView />}></Route>
          </Routes>
        </div>



        <Footer/>
      </BrowserRouter>
    </div>
    </>
  );

}

export default App;
