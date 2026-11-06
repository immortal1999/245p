import "./App.css";

// External Libraries
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Header from "./Header";
import SideBar from "./SideBar";
import Footer from "./Footer";

// Views
import BodyView from "./BodyView";
import CuisineView from "./CuisineView";
import NotFoundView from "./NotFoundView";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <section className="layout">
          <SideBar />
          <main className="content">
            <Routes>
              <Route index element={<BodyView />} />
              <Route path="cuisine/:id" element={<CuisineView />} />
              <Route path="*" element={<NotFoundView />} />
            </Routes>
          </main>
        </section>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
