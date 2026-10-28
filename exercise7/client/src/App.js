import './App.css';
import "./Header.css";

// Components
import Header from "./Header";
import Footer from "./Footer";
import SideBar from './SideBar';


function App() {
  return (
    <div className="App">
      <Header/>
      <SideBar/>
      <Footer/>
    </div>

    
  );

}

export default App;
