import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-left">
            <p className="hero-tagline">Best Coffee</p>
            <h1 className="hero-title">
              Make your day great with our
              <br />
              special coffee!
            </h1>
            <p className="hero-text">
              Welcome to our coffee paradise, where every bean tells a story and
              every cup sparks joy.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Order Now</button>
              <button
                className="btn btn-outline"
                onClick={() => navigate("/Contact")}
              >
                Contact Us
              </button>
            </div>
          </div>
          {/* Removed hero-right div since no heroCup image */}
        </div>
      </section>

      {/* Stats + Popular Picks */}
      <section className="stats-preview-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Coffee Varieties</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Customer Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5★</div>
              <div className="stat-label">Google Reviews</div>
            </div>
          </div>

          <h2
            className="section-title"
            style={{ marginTop: "60px", color: "white" }}
          >
            Popular Picks
          </h2>
          <div className="section-underline"></div>
          <div className="preview-grid">
            <div className="preview-card">
              <img
                src="https://tse2.mm.bing.net/th/id/OIP.jCcbEVBJVwuA3N_Kta2iywHaFY?rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="Hot Coffee"
              />
              <h4>Cappuccino</h4>
              <span className="price">₹89</span>
            </div>
            <div className="preview-card">
              <img
                src="https://tse3.mm.bing.net/th/id/OIP.grnd-WCGPq8tDZAxHPDm2AHaFH?rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="Cold Coffee"
              />
              <h4>Iced Latte</h4>
              <span className="price">₹99</span>
            </div>
            <div className="preview-card">
              <img
                src="https://cdn.loveandlemons.com/wp-content/uploads/2024/08/chocolate-chip-cookies.jpg?w=160"
                alt="Cookie"
              />
              <h4>Choco Cookie</h4>
              <span className="price">₹49</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="testimonials-section page-light"
        style={{ padding: "60px 0" }}
      >
        <div className="container">
          <h2 className="section-title" style={{ color: "#fff" }}>
            What Our Customers Say
          </h2>
          <div className="section-underline"></div>
          <div className="testi-grid">
            <div className="testi-card">
              <div className="testi-avatar">
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&fit=crop&crop=face"
                  alt="Sarah"
                />
              </div>
              <p>
                "Best cappuccino in Nagercoil! Perfect foam and rich flavor."
              </p>
              <h4>Sarah Joe</h4>
            </div>
            <div className="testi-card">
              <div className="testi-avatar">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&fit=crop&crop=face"
                  alt="Raj"
                />
              </div>
              <p>"Love the cold brew! Smooth and refreshing every time."</p>
              <h4>Rajesh M</h4>
            </div>
            <div className="testi-card">
              <div className="testi-avatar">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&crop=face"
                  alt="Priya"
                />
              </div>
              <p>"Cozy place with amazing cookies. Perfect study spot!"</p>
              <h4>Priya S</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        className="map-section"
        style={{ padding: "60px 0", marginBottom: "-80px" }}
      >
        <div className="container">
          <h2 className="section-title">Find Us</h2>
          <div className="section-underline"></div>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.3789744854234!2d77.27761687478343!3d8.164519591866274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04fd08e77c190d%3A0xf0d69b732f16b163!2sMandaikadu%20Temple%20Parking!5e0!3m2!1sen!2sin!4v1767070616700!5m2!1sen!2sin"
              width="100%"
              height="350"
              style={{ border: 0, borderRadius: "16px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Coffee Shop Location"
            />
            <div className="map-info">
              <h3>📍 Nagercoil Branch</h3>
              <p>
                123 Coffee Street, Near Lawspet Junction
                <br />
                Nagercoil, Tamil Nadu 629001
              </p>
              <p>
                <strong>Open:</strong> 7AM - 11PM Daily
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
