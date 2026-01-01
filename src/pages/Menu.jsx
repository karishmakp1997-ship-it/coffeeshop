// src/pages/Menu.jsx
import React from "react";


const items = [
  { 
    img: "https://tse4.mm.bing.net/th/id/OIP.1cgqigAyJt3Y2dthBUvVkQHaHa?w=500&h=500&rs=1&pid=ImgDetMain&o=7&rm=3", 
    title: "Hazel nut cinnamon coffee", 
    text: "Wide range of steaming hot coffee to make you fresh and light."
  },
  { 
    img: "https://tse2.mm.bing.net/th/id/OIP.tI58XMly7Tc31Vl8e_i7zwHaHa?w=1013&h=1013&rs=1&pid=ImgDetMain&o=7&rm=3", 
    title: "Mexican Taro mug",
    text: "Just for your VEGEN!!."
  },
  { 
    img: "https://www.haushaltstipps.net/wp-content/uploads/cappucino-selber-machen.jpg", 
    title: "Hearty Cappuccino",
    text: "Just for your loved one!"
  },
  { 
    img: "https://th.bing.com/th/id/R.91b8d00ad03f6adef6cf7125740d5499?rik=VCTh8vTO5EY5RQ&riu=http%3a%2f%2fwww.ffactor.com%2fwp-content%2fuploads%2f2018%2f08%2fAdobeStock_202756131.jpeg&ehk=psyxmQ%2fogP7kPf5r0bj7wwbaDI4aAwg2yCTM6AMuUuI%3d&risl=1&pid=ImgRaw&r=0", 
    title: "Espresso Classics", 
    text: "Traditional espresso drinks for coffee lovers."
  },
  { 
    img: "https://tse1.explicit.bing.net/th/id/OIP.1hJkPNqKjzQh9OAOKXHIrgHaLG?w=683&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3", 
    title: "Mexican Mocha",
    text: "Smooth iced lattes for hot summer days."
  },
  { 
    img: "https://img.freepik.com/premium-photo/acorn-coffee-alternative-coffee-beans-autumn-cozy-composition_75517-2576.jpg", 
    title: "Acron Coffee",
    text: "Healthy blended fruit smoothies."
  },
  { 
    img: "https://th.bing.com/th/id/R.34b788b52af9e26aa90472548b3658db?rik=aZ66lBSFg3C2Og&riu=http%3a%2f%2fwww.gustissimo.it%2farticoli%2fricette-bimby%2ftorte-biscotti-bimby%2foriginal_macarons-bimby.jpg&ehk=ijUZ%2fWnJvz2GDV%2ba%2bThnNZzB4QOyM7GfPcVElhN9xmo%3d&risl=1&pid=ImgRaw&r=0", 
    title: "Macaron Combos", 
    text: "Colorful macarons with perfect coffee pairing."
  },
  { 
    img: "https://tse4.mm.bing.net/th/id/OIP.YLijXLbD-pshCnJMUnl2SgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", 
    title: "Refreshment Drinks",
    text: "Fruit and icy drinks to refresh your day."
  },
  { 
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=160", 
    title: "Special Combos", 
    text: "Perfect meal + drink combinations for you."
  },
  { 
    img: "https://tse3.mm.bing.net/th/id/OIP.dQqYMSWOveeFzNLQF6cF8AHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3", 
    title: "Classic Desserts",
    text: "Traditional sweets to end your meal perfectly."
  },
  { 
    img: "https://cdn.loveandlemons.com/wp-content/uploads/2024/08/chocolate-chip-cookies.jpg?w=160", 
    title: "Choco Cookie Bites",
    text: "Chocolava cookie bites make you feel love."
  },
  { 
    img: "https://i.pinimg.com/originals/a6/40/d3/a640d3e134949738f6fd8fcee9fce4b4.jpg?w=160", 
    title: "Mascarpone Delight",
    text: "Creamy mascarpone with fresh fruits."
  }
  
];

const Menu = () => {
  return (
    <section className="page-light">
      <div className="container">
        <h2 className="section-title" style={{color: 'white',fontWeight:'bold',fontSize: "32px"}}>Menu</h2>
        <div className="section-underline"></div>

        <div className="menu-grid">
          {items.map((item) => (
            <div className="menu-card" key={item.title}>
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
