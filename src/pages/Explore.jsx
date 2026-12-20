import { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import Navbar from "../components/Navbar";
import australiaImage from "../assets/Australia.webp";
import japanImage from "../assets/Japan.webp";
import chinaImage from "../assets/China.webp";
import koreaImage from "../assets/Korea.webp";
import americaImage from "../assets/America.webp";
import franceImage from "../assets/France.webp";
import indonesiaImage from "../assets/Indonesia.webp";
import moroccoImage from "../assets/Morocco.webp";
import brazilImage from "../assets/Brazil.webp";
import "../styles/Explore.css";
import "../styles/CountrySidebar.css";

const GlobeView = lazy(() => import("../components/Globe"));

const countryImages = {
  Australia: australiaImage,
  Japan: japanImage,
  China: chinaImage,
  Korea: koreaImage,
  Indonesia: indonesiaImage,
  France: franceImage,
  America: americaImage,
  Morocco: moroccoImage,
  Brazil: brazilImage,
};

function getExploreGlobeSize() {
  return {
    width: Math.min(850, Math.max(240, window.innerWidth - 48)),
    height: Math.min(700, Math.max(240, window.innerHeight - 250)),
  };
}

function Explore() {
  const navigate = useNavigate();
  const [selectedContinent, setSelectedContinent] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [globeSize, setGlobeSize] = useState(getExploreGlobeSize);
  const selectedCountryImage = selectedCountry
    ? countryImages[selectedCountry.name]
    : null;

  useEffect(() => {
    const updateGlobeSize = () => setGlobeSize(getExploreGlobeSize());

    window.addEventListener("resize", updateGlobeSize);
    return () => window.removeEventListener("resize", updateGlobeSize);
  }, []);

  return (
    <div className="explore-page">
      <Navbar />

      <main
        className={`explore-content${selectedCountry ? " has-country-sidebar" : ""}`}
      >
        <div className="explore-heading">
          <p className="eyebrow">DISCOVER THE WORLD</p>
          <h1>
            {selectedContinent
              ? `Explore ${selectedContinent}.`
              : "Explore Cultures."}
          </h1>
          <p>
            {selectedContinent
              ? "Select a country on the globe to discover its language, traditions, and culture."
              : "Choose a continent to see its countries on the globe."}
          </p>
          {selectedContinent ? (
            <button
              className="continent-back-button"
              onClick={() => {
                setSelectedContinent(null);
                setSelectedCountry(null);
              }}
            >
              Choose another continent
            </button>
          ) : null}
        </div>

        <div className="explore-globe">
          <Suspense fallback={null}>
            <GlobeView
              width={globeSize.width}
              height={globeSize.height}
              interactive={true}
              minDistance={259}
              maxDistance={495}
              initialAltitude={2.3}
              selectedContinent={selectedContinent}
              onContinentClick={setSelectedContinent}
              onCountryClick={setSelectedCountry}
            />
          </Suspense>
        </div>

        {selectedCountry && (
          <div className="country-popup">
            <div className="country-preview-body" key={selectedCountry.name}>
              {selectedCountryImage ? (
                <img
                  className="country-preview-image"
                  src={selectedCountryImage}
                  alt={`${selectedCountry.name} landscape`}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div
                  className="country-preview-image country-preview-placeholder"
                  aria-hidden="true"
                />
              )}

              <div className="country-popup-content">
                <p className="eyebrow">SELECTED COUNTRY</p>
                <h2>{selectedCountry.name}</h2>
                <p className="country-description">
                  {selectedCountry.description}
                </p>
                <dl className="country-facts">
                  <div>
                    <dt>Language</dt>
                    <dd>{selectedCountry.language}</dd>
                  </div>
                  <div>
                    <dt>Writing system</dt>
                    <dd>{selectedCountry.writingSystem}</dd>
                  </div>
                  <div>
                    <dt>Region</dt>
                    <dd>{selectedCountry.region}</dd>
                  </div>
                </dl>

                <button
                  className="country-explore-button"
                  onClick={() =>
                    navigate(`/country/${selectedCountry.name.toLowerCase()}`)
                  }
                >
                  <span className="country-explore-title">
                    Explore {selectedCountry.name}
                  </span>
                  <span className="country-explore-icon" aria-hidden="true">
                    <FiChevronRight size={22} />
                  </span>
                </button>
              </div>
            </div>

            <button
              className="close-popup"
              aria-label="Close country preview"
              onClick={() => setSelectedCountry(null)}
            >
              ×
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Explore;
