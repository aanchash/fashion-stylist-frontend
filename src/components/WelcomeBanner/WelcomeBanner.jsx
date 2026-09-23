import React from "react";
import { STYLE_TIPS } from "../../constants/styleTips";
import { getUserName } from "../../utils/userUtils";

function WelcomeBanner({ email, activeTipIndex, setActiveTipIndex }) {
  const name = getUserName(email);

  return (
    <div className="dashboard-welcome">
      <div className="welcome-content">
        <div className="welcome-badge">
          <span className="badge-dot" />
          AI Stylist Online
        </div>
        <h1 className="welcome-heading">
          Welcome back, {name} 👋
          <span className="welcome-sub">Let's create your perfect outfit for today.</span>
        </h1>
        <p className="welcome-desc">
          Upload your wardrobe, choose an occasion, and let our AI craft a
          stunning look tailored exclusively for you.
        </p>
      </div>

      {/* Style Tip Rotator */}
      <div className="tip-rotator" aria-live="polite">
        <div className="tip-rotator-label">Style Tip of the Moment</div>
        <div className="tip-rotator-content" key={activeTipIndex}>
          <span className="tip-rotator-icon">{STYLE_TIPS[activeTipIndex]?.icon}</span>
          <div>
            <div className="tip-rotator-title">{STYLE_TIPS[activeTipIndex]?.title}</div>
            <div className="tip-rotator-text">{STYLE_TIPS[activeTipIndex]?.tip}</div>
          </div>
        </div>
        <div className="tip-dots">
          {STYLE_TIPS.map((_, i) => (
            <button
              type="button"
              key={i}
              className={`tip-dot ${i === activeTipIndex ? "active" : ""}`}
              onClick={() => setActiveTipIndex(i)}
              aria-label={`Tip ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default WelcomeBanner;
