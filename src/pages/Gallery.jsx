import React from "react";

const images = [
  "https://tse3.mm.bing.net/th/id/OIP.JxvjwappKwg8O67P2hyU0AHaKX?w=736&h=1030&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://hwccoffee.my/storage/images/academy_gallery/og/1714356299_fjPJxeMkkN.jpg",
  "https://th.bing.com/th/id/OIP.HkC-wfsAwAtEvH5ajOHclQHaF7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse3.mm.bing.net/th/id/OIP.qS0so1Sv4GnBm0XMkpnTSgHaFE?w=1216&h=832&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse1.mm.bing.net/th/id/OIP.SxlOEN3Td-AOF8a7cdO9PQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse1.explicit.bing.net/th/id/OIP.hbQaRky50GUEOgUBc5k6NAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse1.explicit.bing.net/th/id/OIP.Q67SSEsTmjIGu6MvQC_rIQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse1.explicit.bing.net/th/id/OIP.06XPUdcUHvWEk7BzSb1E2wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://cdn.shopify.com/s/files/1/0425/9459/9067/files/Cardamom_Latte_480x480.jpg?v=1702619523"
];

const Gallery = () => {
  return (
    <section className="page-light">
      <div className="container">
        <h2 className="section-title" style={{color: 'white',fontWeight:'bold',fontSize: "32px"}}>Gallery</h2>
        <div className="section-underline"></div>

        <div className="gallery-grid">
          {images.map((src, index) => (
            <div className="gallery-item" key={index}>
              <img src={src} alt={`Gallery image ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
