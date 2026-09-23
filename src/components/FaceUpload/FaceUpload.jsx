function FaceUpload({ facePreview, faceFile, handleFaceUpload, skinTone }) {
  return (
    <>
      <div className="upload-section">
        <div className="section-header">
          <div className="section-icon-wrap" style={{ background: "rgba(219,39,119,0.1)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#db2777" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M20 21a8 8 0 1 0-16 0" />
            </svg>
          </div>
          <div>
            <h3 className="section-title">Face Photo</h3>
            <p className="section-subtitle">Personalizes color & makeup suggestions</p>
          </div>
          {faceFile && (
            <div className="upload-count-badge" style={{ background: "rgba(219,39,119,0.1)", color: "#db2777", borderColor: "rgba(219,39,119,0.2)" }}>
              ✓ Added
            </div>
          )}
        </div>

        <label className="upload-zone face-upload-zone">
          <input type="file" accept="image/*" className="upload-input" onChange={handleFaceUpload} aria-label="Upload Face Photo" />
          {facePreview ? (
            <div className="face-preview-container">
              <img src={facePreview} alt="Face preview" className="face-preview-img" />
              <div className="face-preview-overlay">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Change Photo
              </div>
            </div>
          ) : (
            <>
              <div className="upload-icon-wrap face-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#db2777" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M20 21a8 8 0 1 0-16 0" />
                </svg>
              </div>
              <span className="upload-label">Upload Face Photo</span>
              <span className="upload-hint">Optional • Helps tailor color recommendations</span>
            </>
          )}
        </label>
      </div>

      {skinTone && (
        <div className="skin-tone-card">
          <div className="skin-tone-header">
            {skinTone.emoji} Detected Skin Tone
          </div>

          <div className="skin-tone-value">
            {skinTone.tone}
          </div>

          <p className="skin-tone-text">
            Colors that typically complement this tone:
          </p>

          <div className="tone-colors">
            {skinTone.colors.map((color) => (
              <span key={color} className="tone-chip">
                {color}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default FaceUpload;
