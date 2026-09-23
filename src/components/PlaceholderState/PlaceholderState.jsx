import React from "react";

function PlaceholderState({ currentStep }) {
  const steps = [
    "Upload 2–6 wardrobe photos",
    "Add a face photo (optional)",
    "Choose your occasion",
    "Generate your look",
  ];

  return (
    <div className="placeholder-state">
      <div className="placeholder-animation">
        <div className="placeholder-ring ring-1" />
        <div className="placeholder-ring ring-2" />
        <div className="placeholder-ring ring-3" />
        <div className="placeholder-icon-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 4V2M15 16v-2M8 9h2M20 9h-2M17.8 6.2l-1.4 1.4M6.2 6.2l1.4 1.4M19 9a4 4 0 0 0-4-4 4 4 0 0 0-4 4c0 2.2 4 8 4 8s4-5.8 4-8z" />
          </svg>
        </div>
      </div>
      <h3 className="placeholder-title">Build Your Perfect Look</h3>
      <p className="placeholder-text">
        Follow the steps on the left to get an AI-curated outfit recommendation tailored to your style.
      </p>
      <div className="placeholder-steps">
        {steps.map((s, i) => (
          <div
            key={i}
            className={`placeholder-step ${i < currentStep - 1 ? "step-completed" : i === currentStep - 1 ? "step-current" : ""}`}
          >
            <div className="pstep-dot">{i < currentStep - 1 ? "✓" : i + 1}</div>
            <span>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlaceholderState;
