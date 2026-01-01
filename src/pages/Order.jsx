// src/pages/Order.jsx
import React from "react";
import { useNavigate } from "react-router-dom"; 


const Order = () => {
      const navigate = useNavigate(); 

  return (
    <section className="page-light">
      <div className="container">
        <h2 className="section-title" style={{ color: 'white', fontWeight: 'bold', fontSize: "32px" }}>Order Now</h2>
        <div className="section-underline"></div>

        <div className="order-content">
          <div className="order-hero">
            <img
              src="https://img.freepik.com/premium-photo/waiter-black-apron-stretches-cup-coffee-with-cream-hands_266732-8717.jpg"
              alt="Order coffee"
              className="order-img"
            />
          </div>

          <div className="order-info">
            <h3 className="text" style={{ color: 'white', fontWeight: 'bold', fontSize: "25px" }}>Online Ordering Coming Soon!</h3>
            <p className="text" style={{ color: 'white', fontSize: "20px" }}>
              We're working hard to launch our online ordering system.
              For now, visit us in-store or call to place your order.
            </p>

            <div className="order-contact">
              <h4 className="text" style={{ color: 'white', fontWeight: 'bold', fontSize: "20px" }}>📞 Call us: (123) 456-7890</h4>
              <h4 className="text" style={{ color: 'white', fontWeight: 'bold', fontSize: "20px" }}>📍 Visit: 123 Coffee Street, Nagercoil</h4>
              <p className="text" style={{ color: 'white', fontWeight: 'bold', fontSize: "20px" }}>Open: Mon-Fri 8AM-10PM | Sat-Sun 9AM-11PM</p>
            </div>

            <div className="order-buttons">
              <button className="btn btn-primary">Call Now</button>
              <button
                className="btn btn-outline"
                onClick={() => {
                  navigate("/menu");
                }}
              >
                View Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Order;
