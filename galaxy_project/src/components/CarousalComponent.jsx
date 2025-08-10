import React, { useState } from 'react';
import images_C from './../assets/images/images_C .jpeg';
import images_Htl from './../assets/images/images_Htl.jpeg';
import images_ktn from './../assets/images/images_ktn.jpeg';
import download from './../assets/images/download.jpeg';

const CarousalComponent = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      image: images_C,
      title: "First slide label",
      description: "we provide a sustainable business model."
    },
    {
      image: images_Htl,
      title: "Second slide label",
      description: "helping you to start a hotel with best management."
    },
    {
      image: images_ktn,
      title: "Third slide label",
      description: "hotel management is a extensive job."
    },
    {
      image: download,
      title: "Fourth slide label",
      description: "experience luxury like never before."
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  return (
    <div style={{
      position: 'relative',
      maxWidth: '800px',
      margin: '0 auto',
      overflow: 'hidden',
      borderRadius: '8px'
    }}>
      {/* Carousel Container */}
      <div style={{
        display: 'flex',
        transition: 'transform 0.5s ease-in-out',
        transform: `translateX(-${currentIndex * 100}%)`
      }}>
        {slides.map((slide, index) => (
          <div key={index} style={{
            minWidth: '100%',
            position: 'relative'
          }}>
            <img 
              src={slide.image} 
              alt={`Slide ${index + 1}`} 
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover'
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '20px',
              right: '20px',
              color: 'white',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              padding: '10px',
              borderRadius: '4px'
            }}>
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button 
        onClick={prevSlide}
        style={{
          position: 'absolute',
          top: '50%',
          left: '10px',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          fontSize: '20px',
          cursor: 'pointer',
          zIndex: '2'
        }}
      >
        &#10094;
      </button>
      
      <button 
        onClick={nextSlide}
        style={{
          position: 'absolute',
          top: '50%',
          right: '10px',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          fontSize: '20px',
          cursor: 'pointer',
          zIndex: '2'
        }}
      >
        &#10095;
      </button>

      {/* Indicators */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '10px'
      }}>
        {slides.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrentIndex(index)}
            style={{
              cursor: 'pointer',
              height: '12px',
              width: '12px',
              borderRadius: '50%',
              display: 'inline-block',
              backgroundColor: index === currentIndex ? 'white' : 'rgba(255, 255, 255, 0.5)'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default CarousalComponent;

