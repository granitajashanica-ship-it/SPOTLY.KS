import React, { useEffect } from "react";

export default function SpotModal({ spot, onClose }) {
  useEffect(() => {
    if (!spot) return;

    document.body.classList.add("modal-open");
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleEsc);
    };
  }, [spot, onClose]);

  if (!spot) return null;

  return (
    <div id="spotDetailsModal" className="spot-details-modal show">
      <div className="spot-modal-overlay" onClick={onClose}></div>

      <div className="spot-modal-window">
        <button className="spot-modal-close" type="button" onClick={onClose}>
          <span>✕</span> Mbyll
        </button>

        <div className="spot-modal-cover">
          <img src={spot.image} alt={spot.alt} />
          <div className="spot-modal-cover-gradient"></div>
          <div className="spot-modal-cover-info">
            <div className="spot-modal-badges">
              <span>{spot.city}</span>
              <span id="detailCategory">{spot.category}</span>
              <span className="detail-photo-badge">Foto-Spot</span>
            </div>
            <h2>{spot.name}</h2>
          </div>
        </div>

        <div className="spot-modal-content">
          <div className="spot-modal-distance">
            <div className="detail-distance-item">
              <span>LARGËSIA NGA QENDRA</span>
              <strong>{spot.distance}</strong>
            </div>
            <div className="detail-distance-item">
              <span>KOHA ME MAKINË</span>
              <strong>{spot.carTime}</strong>
            </div>
            <div className="detail-distance-item">
              <span>KOHA NË KËMBË</span>
              <strong>{spot.walkTime}</strong>
            </div>
          </div>

          <div className="detail-section">
            <h3>PËRSHKRIMI I VENDIT</h3>
            <p>{spot.description}</p>
          </div>

          <div className="detail-section">
            <h3>REKOMANDOHEN NGA VEÇORITË E VENDIT</h3>
            <div className="detail-tags">
              {spot.tags.map((tag) => (
                <span key={tag} className="detail-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-summary">
            <div>
              <span>ÇMIMI MESATAR PËR PERSON</span>
              <strong>{spot.price}</strong>
            </div>
            <div>
              <span>VLERËSIMI I VIZITORËVE</span>
              <strong>{spot.rating}</strong>
            </div>
          </div>

          <div className="detail-modal-actions">
            <a href={spot.mapsUrl} target="_blank" rel="noopener noreferrer">
              ↗ Hape në Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}