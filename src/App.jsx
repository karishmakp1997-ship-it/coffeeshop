import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Order from "./pages/Order";
import "./App.css";

const logo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS71spW26HIFFaPrXcgTj7KNIydlSeRhnlRWw&s";

export default function App() {
  return (
    <BrowserRouter>
      {/* NAVBAR - Already working */}
      <header className="navbar">
        <div className="container nav-inner">
          <div className="logo">
            <img src={logo} alt="Coffee logo" className="logo-img" />
            <span className="logo-text">CoffeeBAE</span>
          </div>

          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
            <NavLink to="/menu" className={({ isActive }) => isActive ? 'active' : ''}>Menu</NavLink>
            <NavLink to="/gallery" className={({ isActive }) => isActive ? 'active' : ''}>Gallery</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink>
            <NavLink to="/order" className={({ isActive }) => isActive ? 'active' : ''}>Order</NavLink>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<Order />} />
        </Routes>
      </main>

      {/* GLOBAL FOOTER - ALL PAGES! */}
      <footer className="global-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <h3>📍 Nagercoil Branch</h3>
              <p>123 Coffee Street<br/>Near Lawspet Junction<br/>Nagercoil, Tamil Nadu 629001</p>
              <p><a href="tel:+914652234567">📞 (04652) 234-567</a></p>
            </div>
            
            <div className="footer-column">
              <h4>🕒 Hours</h4>
              <p>Monday–Friday: 7AM-11PM<br/>Saturday: 8AM-11PM<br/>Sunday: 9AM-10PM</p>
            </div>
            
            <div className="footer-column">
              <h4>Follow Us</h4>
              <a href="#">📘 Facebook</a>
              <a href="#">📷 Instagram</a>
              <a href="#">☎️ WhatsApp</a>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 CoffeeBAE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </BrowserRouter>
  );
}
