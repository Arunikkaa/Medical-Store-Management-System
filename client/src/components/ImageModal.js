// src/components/ImageModal.js
import React from 'react';
import '../styles/ImageModal.css';

const ImageModal = ({ imageUrl, onClose }) => {
    if (!imageUrl) {
        return null;
    }

    // Prevents closing the modal when clicking on the image itself
    const handleImageClick = (e) => {
        e.stopPropagation();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={handleImageClick}>
                <button className="modal-close-btn" onClick={onClose}>&times;</button>
                <img src={imageUrl} alt="Enlarged Product" className="modal-image" />
            </div>
        </div>
    );
};

export default ImageModal;