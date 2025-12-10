import React, { useState } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Lightbox
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";

import foto1 from "../../assets/sala1.jpg";
import foto2 from "../../assets/Quadra.jpg";
import foto3 from "../../assets/Sala2.jpg";
import foto4 from "../../assets/Sala3.jpg";
import foto5 from "../../assets/Barcoagua.jpg";
import foto6 from "../../assets/bercario.jpg";
import foto7 from "../../assets/bercario2.jpg";
import foto8 from "../../assets/egito.jpg";
import foto9 from "../../assets/industrial.jpg";
import foto10 from "../../assets/sala4.jpg";
import foto11 from "../../assets/Cachoeira.jpg";

export default function Carrossel() {
  const images = [
    { id: 1, src: foto1, alt: "Sala 1" },
    { id: 11, src: foto11, alt: "Cachoeira" },
    { id: 2, src: foto2, alt: "Quadra" },
    { id: 3, src: foto3, alt: "Sala 2" },
    { id: 4, src: foto4, alt: "Sala 3" },
    { id: 5, src: foto5, alt: "Barco na água" },
    { id: 6, src: foto6, alt: "Berçário 1" },
    { id: 7, src: foto7, alt: "Berçário 2" },
    { id: 8, src: foto8, alt: "Decoração Egito" },
    { id: 9, src: foto9, alt: "Decoração Industrial" },
    { id: 10, src: foto10, alt: "Sala 4" },


  ];

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    centerMode: false,
    variableWidth: true,
  };

  return (
    <div style={{ width: "100%", margin: "0 auto", padding: "50px", paddingBottom: "50px" }}>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={image.id}>
            <img
              src={image.src}
              alt={image.alt}
              style={{
                width: "auto",
                height: window.innerWidth <= 768 ? '200px' : '400px',
                marginRight: "20px",
                cursor: "pointer",
                paddingBottom: "0",
              }}
              onClick={() => {
                setCurrentIndex(index);
                setLightboxOpen(true);
              }}
            />
          </div>
        ))}
      </Slider>

      {lightboxOpen && (
        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          index={currentIndex}
          slides={images.map((img) => ({ src: img.src, alt: img.alt }))}
          plugins={[Thumbnails]}
        />
      )}
    </div>
  );
}