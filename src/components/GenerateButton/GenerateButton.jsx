import React from "react";

function GenerateButton({ isLoading, wardrobeFiles = [], selectedOccasion, handleGenerate }) {
  const isDisabled = isLoading || wardrobeFiles.length < 2 || !selectedOccasion;

  return (
    <>
      <button
        type="button"
        className="generate-btn"
        disabled={isDisabled}
        onClick={handleGenerate}
        aria-label="Generate AI styling recommendation"
      >
        {isLoading ? (
          <>
            <div className="btn-spinner" />
            <span>Crafting Your Look...</span>
          </>
        ) : (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>Create My Outfit</span>
            <span className="btn-badge">Free</span>
          </>
        )}
      </button>

      {!isLoading && wardrobeFiles.length < 2 && (
        <p className="generate-hint">Upload at least 2 wardrobe items to continue</p>
      )}
    </>
  );
}

export default GenerateButton;
