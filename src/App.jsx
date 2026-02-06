import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Login from "./components/login";
import Signup from "./components/signup";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <div className="main-body">
                <Home />
                <Footer />
              </div>
            </>
          } />
          <Route path="/about" element={
            <>
              <Navbar />
              <div className="main-body">
                <About />
                <Footer />
              </div>
            </>
          } />
          <Route path="/team" element={
            <>
              <Navbar />
              <div className="main-body">
                <Team />
                <Footer />
              </div>
            </>
          } />
          <Route path="/contact" element={
            <>
              <Navbar />
              <div className="main-body">
                <Contact />
                <Footer />
              </div>
            </>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
