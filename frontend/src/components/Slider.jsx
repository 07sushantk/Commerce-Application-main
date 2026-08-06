import React, { useState, useEffect } from "react";
import "../comp_css/Slider.css";

const Slider = ({ images, interval }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images, interval]);

  return (
    <div className="slider">
      <img key={currentIndex} src={images[currentIndex]} alt={`Slide ${currentIndex + 1}`} />
      <div className="slider-dots">
        {images.map((_, i) => (
          <span key={i} className={i === currentIndex ? "active" : ""} onClick={() => setCurrentIndex(i)} />
        ))}
      </div>
    </div>
  );
};

export default Slider;
