import React, { useState, useEffect, useRef } from "react";
import { spotsData } from "./data/spots";
import SpotCard from "./components/SpotCard";
import SpotModal from "./components/SpotModal";

export default function App() {
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedSpotsReact")) || [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState("");
  const [showSavedBox, setShowSavedBox] = useState(false);
  const toastTimer = useRef(null);

  const savedSpotsList = spotsData.filter((spot) => savedIds.includes(spot.id));

  useEffect(() => {
    localStorage.setItem("savedSpotsReact", JSON.stringify(savedIds));
  }, [savedIds]);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast("");
    }, 2500);
  };

  const handleToggleSave = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast(`${id} u hoq nga Të Ruajturat`);
        return prev.filter((item) => item !== id);
      } else {
        showToast(`${id} u ruajt te Të Ruajturat!`);
        return [...prev, id];
      }
    });
  };

  const now = new Date();
  const hour = now.getHours();
  let greeting = "Mirëmbrëma";
  if (hour >= 5 && hour < 12) greeting = "Mirëmëngjes";
  else if (hour >= 12 && hour < 18) greeting = "Mirëdita";

  const formattedDate = now.toLocaleDateString("sq-AL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      {toast && <div className="spotly-toast show">{toast}</div>}

      <header className="site-header">
        <div className="container top-bar">
          <a href="#top" className="brand-logo">
            <svg width="36" height="42" viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="spotlyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#84CC16" />
                </linearGradient>
              </defs>
              <path
                d="M28 8C28 5.5 25.5 4 22 4C17.5 4 14 7 14 11C14 15.5 20 17 25 19.5C30 22 34 25.5 34 31C34 37.5 26 43 22 46C18 43 10 37.5 10 31C10 27.5 12 24.5 15 23"
                stroke="url(#spotlyGrad)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="22" cy="28" r="2.8" fill="url(#spotlyGrad)" />
              <ellipse cx="22" cy="49" rx="11" ry="2.2" stroke="url(#spotlyGrad)" strokeWidth="2" />
            </svg>
            <span className="logo-text">
              SP<span className="lime-o">O</span>TLY
            </span>
          </a>

          <div className="header-actions" style={{ position: "relative" }}>
            <button
              type="button"
              className="btn-saved"
              onClick={() => setShowSavedBox((prev) => !prev)}
              style={{ cursor: "pointer" }}
            >
              Të Ruajtura ({savedIds.length})
            </button>
            <a href="#vendet" className="btn-login">
              Kyçu
            </a>

            {showSavedBox && (
              <div className="saved-dropdown-box">
                <div className="saved-dropdown-header">
                  <h4>Vendet e ruajtura ({savedSpotsList.length})</h4>
                  <button type="button" onClick={() => setShowSavedBox(false)}>
                    ✕
                  </button>
                </div>

                {savedSpotsList.length === 0 ? (
                  <p className="saved-empty">Nuk keni ruajtur ende asnjë vend.</p>
                ) : (
                  <ul className="saved-list">
                    {savedSpotsList.map((spot) => (
                      <li key={spot.id} className="saved-item">
                        <img src={spot.image} alt={spot.name} />
                        <div
                          className="saved-item-info"
                          onClick={() => {
                            setSelectedSpot(spot);
                            setShowSavedBox(false);
                          }}
                        >
                          <strong>{spot.name}</strong>
                          <span>
                            {spot.city} • {spot.price}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="saved-remove-btn"
                          onClick={() => handleToggleSave(spot.id)}
                          title="Hiqe"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        <nav className="pill-nav">
          <div className="container nav-pills">
            <a href="#top" className="pill active">Eksploro</a>
            <a href="#vendet" className="pill">Ruleta</a>
            <a href="#vendet" className="pill">Planifikuesi</a>
            <a href="#vendet" className="pill">Profili</a>
            <a href="#vendet" className="pill">Propozo</a>
            <a href="#vendet" className="pill">Rreth Nesh</a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="container">
          <div className="hero-card">
            <span className="hero-badge">KËRKUESI I VENDEVE NË KOSOVË</span>
            <p className="dynamic-greeting" style={{ display: "block" }}>
              {greeting}! • {formattedDate}
            </p>
            <h1 className="hero-title">
              <span className="title-left">Ku po dalim sot në </span>
              <span className="title-right">Kosovë?</span>
            </h1>
            <p className="hero-subtitle">
              Zbuloni kafenetë më ikonike, restorantet tradicionale, pamjet panoramike dhe perlat e fshehura me distancë reale, meny speciale dhe orientim me Google Maps.
            </p>
            <div className="hero-buttons">
              <a href="#vendet" className="btn-lime">Gjej Vende Afër Meje</a>
              <a href="#vendet" className="btn-dark">Rrotullo Ruletën Surprizë</a>
              <a href="#vendet" className="btn-dark">Planifiko Udhëtimin (Buxheti)</a>
            </div>
          </div>
        </section>

        <section id="vendet" className="container places-section">
          <div className="places-grid">
            {spotsData.map((spot) => (
              <SpotCard
                key={spot.id}
                spot={spot}
                isSaved={savedIds.includes(spot.id)}
                onToggleSave={handleToggleSave}
                onOpenDetails={setSelectedSpot}
              />
            ))}
          </div>
        </section>
      </main>

      <SpotModal spot={selectedSpot} onClose={() => setSelectedSpot(null)} />
    </>
  );
}