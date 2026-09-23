import { COLOR_MAP } from "../../constants/colorMap";

function RecommendationPanel({
  recommendation,
  look,
  selectedLook,
  setSelectedLook,
  selectedOccasion,
  checkedItems,
  setCheckedItems,
  handleCopy,
  handleShare,
  handleSave,
  copied
}) {
  if (!recommendation) return null;

  const confidenceVal =
    look?.suitabilityScore ??
    look?.confidence ??
    90;
  const confidencePct = `${confidenceVal}%`;
  const confidenceRingDasharray = `${(2 * Math.PI * 32 * confidenceVal) / 100} ${2 * Math.PI * 32}`;

  const checklistItems = [
    ...(look?.outfit || []),
    look?.shoes,
    look?.bag,
    look?.accessories,
    look?.missingItem,
  ].filter(Boolean);

  return (
    <div className="output-body">
      {/* Stylist Verdict */}
      {recommendation?.stylistVerdict && (
        <div className="output-section">
          <div className="stylist-verdict">
            <h3>👑 Stylist Verdict</h3>

            <p className="verdict-line">
              <strong>Best Pick:</strong>{" "}
              {recommendation.looks?.[0]?.title}
            </p>

            <p className="verdict-reason">
              Why? {recommendation.stylistVerdict.reason}
            </p>

            <p className="verdict-line">
              <strong>✨ Alternative:</strong>{" "}
              {recommendation.looks?.[1]?.title}
            </p>
          </div>
        </div>
      )}

      {/* Make Looks Attractive */}
      {recommendation.looks?.length > 0 && (
        <div className="output-section">
          <span className="section-label">Choose a Look</span>

          <div className="look-selector">
            {recommendation.looks.map((lookItem, index) => (
              <button
                key={index}
                className={`look-card ${
                  selectedLook === index ? "active" : ""
                }`}
                onClick={() => setSelectedLook(index)}
                type="button"
              >
                <div className="look-card-title">
                  {index === 0 ? "👑 BEST PICK" : `Look ${index + 1}`}
                </div>

                <h4 className="look-name">{lookItem.title}</h4>

                <div className="look-score">
                  {(
                    lookItem.suitabilityScore ??
                    lookItem.confidence ??
                    90
                  )}{" "}
                  % Match
                </div>

                <div className="look-uses">
                  Uses:{" "}
                  {lookItem.usedWardrobeItems
                    ?.map((item) => `Item ${item.itemNumber}`)
                    .join(", ") || "—"}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Look Items */}
      <div className="output-section">
        <div className="selected-look-items">
          <span className="section-label">This Look Uses</span>

          <div className="look-items-grid">
            {look?.usedWardrobeItems?.map((item) => (
              <div key={item.itemNumber} className="look-item-card">
                <div className="look-item-title">
                  👗 Item {item.itemNumber}: {item.itemDescription}
                </div>
              </div>
            ))}
          </div>

          <div className="look-extra-items">
            <div>
              👠 Shoes: {look?.shoes}
            </div>

            <div>
              👜 Bag: {look?.bag}
            </div>

            <div>
              💍 Accessories: {look?.accessories}
            </div>
          </div>
        </div>
      </div>

      {/* Match Score Ring */}
      <div className="output-section score-section">
        <div className="score-row">
          <div className="score-ring">
            <svg width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
              </defs>
              <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(124,58,237,0.15)" strokeWidth="8" />
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="url(#scoreGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={confidenceRingDasharray}
                strokeDashoffset={2 * Math.PI * 32 * 0.25}
                transform="rotate(-90 40 40)"
                style={{ transition: "stroke-dasharray 1.5s ease" }}
              />
              <text
                x="40"
                y="45"
                textAnchor="middle"
                fontSize="17"
                fontWeight="800"
                fill="#1f1235"
                fontFamily="Outfit, system-ui, sans-serif"
              >
                {confidencePct}
              </text>
            </svg>
          </div>

          <div className="score-details">
            <span className="section-label">AI Match Score</span>
            <div className="score-title">{confidenceVal >= 93 ? "Excellent Match" : "Great Match"}</div>
            <p className="score-sub">Based on your wardrobe & occasion</p>
            <div className="score-tags">
              <span className="score-tag">✦ Color Harmony</span>
              <span className="score-tag">✦ Style Fit</span>
              <span className="score-tag">✦ Occasion Match</span>
            </div>
          </div>
        </div>
      </div>

      {/* Style Theme */}
      <div className="output-section theme-section">
        <span className="section-label">Suggested Style Theme</span>
        <div className="theme-card">
          <div className="theme-icon">🎯</div>
          <div className="theme-content">
            <h3 className="theme-name">{look?.title}</h3>
            <p className="theme-desc">Curated for your {selectedOccasion} occasion</p>
          </div>
          <div className="theme-arrow">→</div>
        </div>
      </div>

      {/* Why This Works */}
      <div className="output-section">
        <span className="section-label">Why This Style Works</span>
        <div className="why-this-works-box">
          <div className="why-icon">💡</div>
          <p className="why-this-works-text">{look?.reason}</p>
        </div>
      </div>

      {/* Wardrobe Advice */}
      <div className="output-section">
        <span className="section-label">Wardrobe Advice</span>
        <ul className="advice-list">
          <li className="advice-item">
            <span className="advice-num">👠</span>
            <span className="advice-text">Shoes: {look?.shoes}</span>
          </li>
          <li className="advice-item">
            <span className="advice-num">👜</span>
            <span className="advice-text">Bag: {look?.bag}</span>
          </li>
          <li className="advice-item">
            <span className="advice-num">💍</span>
            <span className="advice-text">Accessories: {look?.accessories}</span>
          </li>
        </ul>
      </div>

      {/* Color Palette */}
      <div className="output-section">
        <span className="section-label">Harmonious Color Palette</span>
        <div className="palette-container">
          {look?.colorPalette?.map((color, index) => (
            <div key={index} className="color-swatch-wrap">
              <div
                className="color-swatch"
                title={color}
                style={{
                  backgroundColor: COLOR_MAP[color] || color,
                }}
              />
              <span className="color-hex">{color}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Checklist */}
      <div className="output-section">
        <span className="section-label">Your Styling Checklist</span>
        <ul className="checklist">
          {checklistItems.map((item, idx) => (
            <li key={idx} className="checklist-item">
              <label className="checklist-label">
                <input
                  type="checkbox"
                  checked={!!checkedItems[item]}
                  onChange={() =>
                    setCheckedItems((prev) => ({
                      ...prev,
                      [item]: !prev[item],
                    }))
                  }
                />
                <span className="checklist-text">{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      {/* Pro Stylist Tip */}
      <div className="output-section">
        <span className="section-label">Pro Stylist Tip</span>
        <div className="stylist-tip-box">
          <div className="tip-quote-mark">"</div>
          <p className="stylist-tip-text">
            {look?.stylistTip || look?.makeup || "Confidence is your best accessory."}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="action-buttons-group">
        <button type="button" className="action-btn" onClick={handleCopy} aria-label="Copy advice">
          {copied ? "✅ Copied!" : "📋 Copy"}
        </button>
        <button type="button" className="action-btn" onClick={handleShare} aria-label="Share look">
          🔗 Share
        </button>
        <button type="button" className="action-btn" onClick={handleSave} aria-label="Save look">
          💾 Save
        </button>
      </div>
    </div>
  );
}

export default RecommendationPanel;
