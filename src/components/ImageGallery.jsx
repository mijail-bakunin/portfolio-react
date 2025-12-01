import React, { useState } from "react";

const ImageGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: "/gallery/img1.jpg", description: "Atardecer en Cusco" },
    { src: "/gallery/img2.jpg", description: "Montañas sagradas" },
    { src: "/gallery/img3.jpg", description: "Calles de Lima" },
    { src: "/gallery/img4.jpg", description: "Ruinas de Machu Picchu" },
  ];

  return (
    <>
      <section className="image-gallery">
        <div className="image-grid">
          {images.map((image, index) => (
            <div
              key={index}
              className="image-wrapper"
              onClick={() => setSelectedImage(image)}
            >
              <img src={image.src} alt={`Imagen ${index + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            tabIndex={-1}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Cerrar modal"
            >
              ✕
            </button>

            <div className="modal-image-wrapper">
              <img src={selectedImage.src} alt="Imagen ampliada" />
              <div className="floating-description">
                {selectedImage.description}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;
