import React from "react";

export default function SpotCard({ spot, isSaved, onToggleSave, onOpenDetails }) {
  return (
    <article className="spot-card">
      <div className="card-image-wrap">
        <img src={spot.image} alt={spot.alt || spot.name} />

        <div className="top-badges">
          <span className="badge-dark">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {spot.city}
          </span>
          <span className="badge-dark badge-cat">{spot.category}</span>
        </div>

        <div className="top-right-badges">
          <span className="badge-lime">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
            FOTO-SPOT
          </span>
          <button
            type="button"
            className={`btn-save ${isSaved ? "saved" : ""}`}
            aria-label="Ruaj"
            onClick={() => onToggleSave(spot.id)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z" />
            </svg>
          </button>
        </div>

        <span className="rating-pill">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="#FACC15">
            <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z" />
          </svg>
          {spot.rating}
        </span>
      </div>

      <div className="spot-body">
        <div className="spot-header">
          <h3>{spot.name}</h3>
          <span className="price-tag">{spot.price}</span>
        </div>

        <p className="spot-desc">{spot.description}</p>

        <div className="distance-box">
          <p className="dist-main">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {spot.distance}
          </p>
          <div className="dist-times">
            <span className="dist-car">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
              {spot.carTime || spot.car}
            </span>
            <span className="dist-walk">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="5" r="1" />
                <path d="m9 20 3-6 3 6" />
                <path d="m6 8 6 2 6-2" />
                <path d="M12 10v4" />
              </svg>
              {spot.walkTime || spot.walk}
            </span>
          </div>
        </div>

        <div className="tags-row">
          {spot.tags.map((tag) => (
            <span key={tag} className="mini-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="btn-card-dark"
            onClick={() => onOpenDetails(spot)}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Detajet
          </button>
          <a
            href={spot.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-card-lime"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <path d="m15 3 6 0 0 6" />
              <path d="M10 14 21 3" />
            </svg>
            Google Maps
          </a>
        </div>
      </div>
    </article>
  );
}