// src/pages/About.jsx
import React from "react";

const aboutImg = "https://img.freepik.com/premium-photo/portrait-joyful-coffee-shop-owner_985323-11128.jpg";
const beanImg = "https://tse4.mm.bing.net/th/id/OIP.VGBB-9LUeXjjS9KBv29a_AHaEo?rs=1&pid=ImgDetMain&o=7&rm=3";
const farmImg = "https://img.freepik.com/premium-photo/coffee-plantation-with-coffee-beans-mountain-background_1128647-52362.jpg?w=2000";
const roastImg = "https://th.bing.com/th/id/R.8e807b71c8cee4f74ecb96b0d9a437b2?rik=Cnb1Os2DPdlkAA&riu=http%3a%2f%2fblog.jporganiccoffee.com%2fwp-content%2fuploads%2f2023%2f10%2fword-image-1402-3-1024x574.png&ehk=fQLNLWiOsZH7PvzmgZZ48Fdj6S21jt2ZD4K94j2r5og%3d&risl=&pid=ImgRaw&r=0";

const About = () => {
  return (
    <section className="page-light">
      <div className="container">
        {/* Hero Section */}
        <div className="about-hero">
          <div className="about-grid">
            <div className="about-img-wrap">
              <img src={aboutImg} alt="Coffee shop owner" />
            </div>
            <div className="about-content" style={{color: 'white',fontWeight:'bold'}}>
              <h2 className="section-title text-left" style={{ color: 'white' }} >About Us</h2>
              <div className="section-underline left" ></div>

              <p>Our coffee shop started with a simple dream – to serve a perfect cup of coffee that brightens every day.</p>
              <p>We carefully select premium beans, roast them in small batches, and brew with passion.</p>
              <p>Every drink is crafted by experienced baristas who love experimenting with flavors.</p>
              <p>From classic espresso to creative seasonal specials, there is something for every mood.</p>
              <p>Our cozy ambience, warm lighting, and soft music make it a perfect spot to relax or work.</p>
              <p>Freshly baked desserts and light snacks are prepared daily to pair with your coffee.</p>
              <p>We believe in sustainability and work with farms that follow ethical practices.</p>
              <p>Reusable cups and eco-friendly packaging are a small step toward a greener planet.</p>
              <p>Whether you visit alone or with friends, we want you to feel at home here.</p>
              <p>Come, sip, and make beautiful memories with every cup you enjoy.</p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h3 className="section-subtitle"  style={{color: 'white',fontWeight:'bold',fontSize: "32px"}}>🌱 Where Our Coffee Comes From</h3>
          <div className="features-grid">
            <div className="feature-item">
              <img src={farmImg} alt="Coffee farms" />
              <h4>South Indian Farms</h4>
              <p>Directly sourced from Coorg & Chikmagalur estates. Rainforest Alliance certified.</p>
            </div>
            <div className="feature-item">
              <img src={beanImg} alt="Coffee beans" />
              <h4>Single Origin Beans</h4>
              <p>Arabica & Robusta varieties. Hand-picked at peak ripeness for maximum flavor.</p>
            </div>
            <div className="feature-item">
              <img src={roastImg} alt="Roasting process" />
              <h4>Small Batch Roasting</h4>
              <p>Freshly roasted every week in-house. Perfect roast profile for each bean type.</p>
            </div>
          </div>
        </div>

        {/* Rest same... */}
        <div className="about-section">
          <h3 className="section-subtitle" style={{color: 'white',fontWeight:'bold',fontSize: "32px"}}>☕ From Bean to Cup</h3>
          <div className="process-list" style={{color: 'white',fontWeight:'bold'}}>
            <div className="process-step">
              <span className="step-number">1</span>
              <p>Bean Selection → Only 5% of harvested beans make it to our roastery</p>
            </div>
            <div className="process-step">
              <span className="step-number">2</span>
              <p>Roasting → 15-20 mins at precise temperatures for each variety</p>
            </div>
            <div className="process-step">
              <span className="step-number">3</span>
              <p>Brewing → Baristas trained in 5 brewing methods</p>
            </div>
            <div className="process-step">
              <span className="step-number">4</span>
              <p>Serving → Fresh within 30 seconds of brewing</p>
            </div>
          </div>
        </div>

        <div className="about-values">
          <h3 className="section-subtitle" style={{color: 'white',fontWeight:'bold',fontSize: "32px"}} >💚 Our Values</h3>
          <div className="values-grid">
            <div className="value-card">
              <strong>Sustainability</strong>
              <p>100% compostable packaging. Tree planting program.</p>
            </div>
            <div className="value-card">
              <strong>Quality</strong>
              <p>Never serve coffee older than 2 weeks post-roast.</p>
            </div>
            <div className="value-card">
              <strong>Community</strong>
              <p>Local employment. Support for women farmers.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
