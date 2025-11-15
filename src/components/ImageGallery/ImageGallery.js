import React, { useState } from 'react';
import './ImageGallery.css';

const ImageGallery = ({ images, title }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const openLightbox = (index) => {
    setCurrentImage(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  };

  if (!images || images.length === 0) {
    return (
      <div className="image-gallery">
        <div className="no-images">
          <span>📷</span>
          <p>No images available</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="image-gallery">
        {/* Main Image */}
        <div className="main-image-container">
          <img
            src={images[currentImage]}
            alt={`${title} - Image ${currentImage + 1}`}
            className="main-image"
            onClick={() => openLightbox(currentImage)}
          />
          <button className="gallery-btn expand-btn" onClick={() => openLightbox(currentImage)}>
            🔍
          </button>
          {images.length > 1 && (
            <>
              <button className="gallery-btn prev-btn" onClick={prevImage}>
                ‹
              </button>
              <button className="gallery-btn next-btn" onClick={nextImage}>
                ›
              </button>
            </>
          )}
          <div className="image-counter">
            {currentImage + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnail Strip */}
        {images.length > 1 && (
          <div className="thumbnail-strip">
            {images.map((image, index) => (
              <div
                key={index}
                className={`thumbnail ${index === currentImage ? 'thumbnail-active' : ''}`}
                onClick={() => setCurrentImage(index)}
              >
                <img src={image} alt={`${title} thumbnail ${index + 1}`} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div 
          className="lightbox" 
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              ×
            </button>
            <img
              src={images[currentImage]}
              alt={`${title} - Image ${currentImage + 1}`}
              className="lightbox-image"
            />
            {images.length > 1 && (
              <>
                <button className="lightbox-btn lightbox-prev" onClick={prevImage}>
                  ‹
                </button>
                <button className="lightbox-btn lightbox-next" onClick={nextImage}>
                  ›
                </button>
              </>
            )}
            <div className="lightbox-counter">
              {currentImage + 1} of {images.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;