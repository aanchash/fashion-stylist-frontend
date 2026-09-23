function ProgressTracker({ progress, wardrobeFiles, faceFile, selectedOccasion, recommendation }) {
  const currentStep = wardrobeFiles.length < 2 ? 1 : !selectedOccasion ? 2 : !recommendation ? 3 : 3;

  const steps = [
    { num: 1, label: "Upload Photos", done: wardrobeFiles.length >= 2 },
    { num: 2, label: "Add Face Photo", done: !!faceFile },
    { num: 3, label: "Pick Occasion", done: !!selectedOccasion },
    { num: 4, label: "Get AI Styling", done: !!recommendation },
  ];

  return (
    <div className="progress-tracker">
      <div className="progress-track-header">
        <span className="progress-track-label">Style Progress</span>
        <span className="progress-track-pct">{progress}%</span>
      </div>
      <div className="progress-bar-outer">
        <div className="progress-bar-inner" style={{ width: `${progress}%` }} />
      </div>
      <div className="progress-steps">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`progress-step ${step.done ? "done" : currentStep === step.num ? "active" : ""}`}
          >
            <div className="step-circle">
              {step.done ? (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                step.num
              )}
            </div>
            <span className="step-circle-label">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgressTracker;
