function UploadSection({
  wardrobeFiles,
  wardrobePreviews,
  handleWardrobeUpload,
  removeWardrobeItem,
  look,
  dragOver,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  fileInputRef,
  onSaveToWardrobe
}) {
  return (
    <div className="upload-section">
      <div className="section-header">
        <div className="section-icon-wrap" style={{ background: "rgba(124,58,237,0.1)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 16 12 12 8 16" />
            <line x1="12" y1="12" x2="12" y2="21" />
            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
          </svg>
        </div>
        <div>
          <h3 className="section-title">Upload Your Wardrobe</h3>
          <p className="section-subtitle">Add 2–6 clothing items · Drag & drop supported</p>
        </div>
        {wardrobeFiles.length > 0 && <div className="upload-count-badge">{wardrobeFiles.length}/6</div>}
      </div>

      <label
        className={`upload-zone ${dragOver ? "drag-active" : ""} ${wardrobeFiles.length >= 2 ? "upload-zone-success" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          className="upload-input"
          ref={fileInputRef}
          onChange={(e) => handleWardrobeUpload(e.target.files)}
          aria-label="Upload Wardrobe Items"
        />
        <div className="upload-icon-wrap">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 16 12 12 8 16" />
            <line x1="12" y1="12" x2="12" y2="21" />
            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
          </svg>
        </div>
        <span className="upload-label">{dragOver ? "✨ Drop to Upload!" : "Drop files or click to browse"}</span>
        <span className="upload-hint">PNG, JPG, WEBP • Max 6 items</span>
      </label>

      {wardrobeFiles.length > 0 && (
        <>
          <div className="wardrobe-preview-grid">
            {wardrobeFiles.map((_, index) => (
              <div
                key={index}
                className={`wardrobe-preview-card ${
                  look?.usedWardrobeItems?.some((item) => item.itemNumber === index + 1) ? "selected-item" : ""
                }`}
              >
                <img
                  src={wardrobePreviews[index] || ""}
                  alt={`Wardrobe item ${index + 1}`}
                  className="image-preview"
                />
                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => removeWardrobeItem(index)}
                  aria-label={`Remove item ${index + 1}`}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
                <div className="item-badge">
                  <span className="item-number">Item {index + 1}</span>
                </div>
              </div>
            ))}
            {wardrobeFiles.length < 6 && (
              <label className="add-more-card">
                <input
                  type="file"
                  accept="image/*"
                  className="upload-input"
                  onChange={(e) => {
                    if (e.target.files?.[0]) handleWardrobeUpload([...wardrobeFiles, e.target.files[0]]);
                  }}
                />
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <span>Add More</span>
              </label>
            )}
          </div>

          {onSaveToWardrobe && (
            <button
              type="button"
              className="action-btn"
              style={{ marginTop: "0.75rem", width: "100%", justifyContent: "center" }}
              onClick={onSaveToWardrobe}
            >
              📥 Save To Wardrobe Builder
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default UploadSection;
