import { OCCASIONS } from "../../constants/occasions";

function OccasionSelector({ selectedOccasion, setSelectedOccasion }) {
  return (
    <div className="upload-section">
      <div className="section-header">
        <div className="section-icon-wrap" style={{ background: "rgba(16,185,129,0.1)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </div>
        <div>
          <h3 className="section-title">Select Occasion</h3>
          <p className="section-subtitle">Where are you wearing this outfit?</p>
        </div>
      </div>

      <div className="occasion-grid" role="radiogroup" aria-label="Occasion Selector">
        {OCCASIONS.map((occ) => (
          <button
            key={occ.id}
            type="button"
            role="radio"
            aria-checked={selectedOccasion === occ.id}
            className={`occasion-card ${selectedOccasion === occ.id ? "selected" : ""}`}
            onClick={() => setSelectedOccasion(occ.id)}
            style={{ "--occasion-gradient": occ.gradient }}
          >
            <div className={`occasion-icon-wrap ${selectedOccasion === occ.id ? "selected" : ""}`}>
              <span className="occasion-icon">{occ.icon}</span>
            </div>
            <span className="occasion-name">{occ.name}</span>
            <span className="occasion-desc">{occ.desc}</span>
            {selectedOccasion === occ.id && (
              <div className="occasion-selected-check">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default OccasionSelector;
