import { useState } from "react";

const FACE_SHAPES = [
  {
    id: "Oval",
    name: "Oval",
    icon: "🥚",
    description: "Balanced proportions with slightly wider cheekbones.",
    hairstyles: [
      { name: "Textured Waves with Side Part", reason: "Adds dynamic body without lengthening the face outline.", image: "👩‍🦱" },
      { name: "Sleek Curtain Bang Lob", reason: "Frames facial symmetry gracefully.", image: "👩" },
      { name: "Layered Shoulder Cut", reason: "Highlights natural jawline balance.", image: "👩‍🦰" }
    ]
  },
  {
    id: "Round",
    name: "Round",
    icon: "🌕",
    description: "Equal width and length with soft curves.",
    hairstyles: [
      { name: "High Top-Knot with Wisps", reason: "Creates vertical height to elongate facial structure.", image: "👱‍♀️" },
      { name: "Long Shag with Curtain Bangs", reason: "Softens cheek fullness with vertical cheek-framing layers.", image: "👩‍🦱" },
      { name: "Asymmetrical Bob", reason: "Draws eye diagonally to slenderize round features.", image: "👩‍🦳" }
    ]
  },
  {
    id: "Square",
    name: "Square",
    icon: "⬛",
    description: "Strong jawline and angular cheekbones.",
    hairstyles: [
      { name: "Soft Beachy Waves", reason: "Softens sharp jawline angles with organic texture.", image: "👩‍🦱" },
      { name: "Side-Swept Feathered Cut", reason: "Breaks horizontal symmetry across prominent forehead & chin.", image: "👩" },
      { name: "Voluminous Shaggy Layers", reason: "Adds gentle curves to counterbalance angular jaw contour.", image: "👩‍🦰" }
    ]
  },
  {
    id: "Heart",
    name: "Heart",
    icon: "❤️",
    description: "Wider forehead tapering down to a delicate pointed chin.",
    hairstyles: [
      { name: "Chin-Length Bob", reason: "Fills in visual space around chin to harmonize facial width.", image: "👩" },
      { name: "Side-Parted Long Waves", reason: "Draws focus downwards away from forehead area.", image: "👩‍🦱" },
      { name: "Bottleneck Bangs", reason: "Softens forehead width while showcasing cheekbones.", image: "👱‍♀️" }
    ]
  },
  {
    id: "Diamond",
    name: "Diamond",
    icon: "💎",
    description: "High wide cheekbones with narrow forehead and pointed chin.",
    hairstyles: [
      { name: "Fringe with Soft Shoulder Layers", reason: "Widens forehead look and balances high cheekbone height.", image: "👩‍🦰" },
      { name: "Deep Side Sweep Lob", reason: "Softens dramatic cheekbone width while accentuating eyes.", image: "👩" },
      { name: "High Textured Ponytail", reason: "Celebrates sculptured cheekbone bone structure.", image: "👱‍♀️" }
    ]
  }
];

function HairRecommendation({ facePreview, skinTone }) {
  const [selectedShape, setSelectedShape] = useState("Oval");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStyles, setGeneratedStyles] = useState(null);

  const currentShapeObj = FACE_SHAPES.find((s) => s.id === selectedShape) || FACE_SHAPES[0];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedStyles(currentShapeObj.hairstyles);
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <div className="hair-page" style={{ padding: "1.5rem 0" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: "700", color: "#1f1235", margin: 0 }}>
          💇 AI Hairstylist Studio
        </h2>
        <p style={{ color: "#6b7280", fontSize: "0.9rem", margin: "0.25rem 0 0 0" }}>
          Analyze face preview and discover tailored hairstyle cards with reasoning.
        </p>
      </div>

      <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
        {/* Left Column: Face Preview & Shape Selector */}
        <div style={{
          background: "rgba(255, 255, 255, 0.85)",
          borderRadius: "16px",
          padding: "1.5rem",
          border: "1px solid rgba(124, 58, 237, 0.15)",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)"
        }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1f1235", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            📸 Face Preview & Tone Profile
          </h3>

          {/* Step 1: Face Preview */}
          {facePreview ? (
            <div style={{ textAlign: "center", marginBottom: "1.25rem", padding: "1rem", background: "rgba(124,58,237,0.05)", borderRadius: "12px" }}>
              <img
                src={facePreview}
                alt="Face Preview"
                style={{ width: "130px", height: "130px", borderRadius: "50%", objectFit: "cover", border: "4px solid #7c3aed", boxShadow: "0 8px 20px rgba(124,58,237,0.2)" }}
              />
              <div style={{ fontSize: "0.85rem", color: "#10b981", fontWeight: "700", marginTop: "0.5rem" }}>
                ✓ Face Scan Loaded
              </div>
            </div>
          ) : (
            <div style={{
              padding: "1.5rem",
              textAlign: "center",
              background: "rgba(124, 58, 237, 0.04)",
              borderRadius: "12px",
              border: "1px dashed #7c3aed",
              marginBottom: "1.25rem"
            }}>
              <span style={{ fontSize: "2.5rem" }}>👤</span>
              <p style={{ fontSize: "0.85rem", color: "#6b7280", margin: "0.5rem 0 0 0" }}>
                No face image uploaded. Select face shape manually below.
              </p>
            </div>
          )}

          {/* Select Face Shape */}
          <div style={{ marginBottom: "1.25rem" }}>
            <label style={{ fontSize: "0.85rem", fontWeight: "700", color: "#374151", display: "block", marginBottom: "0.6rem" }}>
              Select Face Shape:
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
              {FACE_SHAPES.map((shape) => (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() => {
                    setSelectedShape(shape.id);
                    setGeneratedStyles(null);
                  }}
                  style={{
                    padding: "0.6rem 0.3rem",
                    borderRadius: "10px",
                    border: selectedShape === shape.id ? "2px solid #7c3aed" : "1px solid #e5e7eb",
                    background: selectedShape === shape.id ? "rgba(124, 58, 237, 0.1)" : "#fff",
                    fontWeight: selectedShape === shape.id ? "700" : "500",
                    fontSize: "0.8rem",
                    color: selectedShape === shape.id ? "#7c3aed" : "#374151",
                    cursor: "pointer",
                    textAlign: "center"
                  }}
                >
                  <div style={{ fontSize: "1.2rem" }}>{shape.icon}</div>
                  <div>{shape.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Generate Hairstyles Button */}
          <button
            type="button"
            className="generate-btn"
            onClick={handleGenerate}
            disabled={isGenerating}
            style={{ width: "100%", margin: 0, padding: "0.75rem", fontSize: "0.95rem" }}
          >
            {isGenerating ? "Analyzing Facial Metrics..." : "✨ Generate Hairstyles"}
          </button>
        </div>

        {/* Right Column: Cards Result */}
        <div style={{
          background: "rgba(255, 255, 255, 0.85)",
          borderRadius: "16px",
          padding: "1.5rem",
          border: "1px solid rgba(124, 58, 237, 0.15)",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)"
        }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: "700", color: "#1f1235", marginBottom: "0.25rem" }}>
            ✂️ Recommended Hairstyles
          </h3>
          <p style={{ color: "#6b7280", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
            Curated cuts for <strong>{currentShapeObj.name}</strong> face shape ({currentShapeObj.description})
          </p>

          {!generatedStyles ? (
            <div style={{
              textAlign: "center",
              padding: "3rem 1rem",
              background: "rgba(124,58,237,0.03)",
              borderRadius: "12px",
              border: "1px dashed rgba(124,58,237,0.2)"
            }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>💇‍♀️</div>
              <p style={{ fontSize: "0.9rem", color: "#6b7280", margin: 0 }}>
                Click <strong>"Generate Hairstyles"</strong> above to inspect matching cards.
              </p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "1rem" }}>
              {generatedStyles.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "#fff",
                    borderRadius: "14px",
                    padding: "1rem 1.1rem",
                    border: "1px solid #f3e8ff",
                    boxShadow: "0 4px 15px -3px rgba(124,58,237,0.08)",
                    display: "flex",
                    gap: "1rem",
                    alignItems: "center"
                  }}
                >
                  <div style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #f3e8ff, #fce7f3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2rem",
                    flexShrink: 0
                  }}>
                    {item.image}
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                      <h4 style={{ fontSize: "1rem", fontWeight: "700", color: "#1f1235", margin: 0 }}>
                        {item.name}
                      </h4>
                      <span style={{ fontSize: "0.7rem", color: "#7c3aed", fontWeight: "700", background: "rgba(124,58,237,0.1)", padding: "0.15rem 0.45rem", borderRadius: "6px" }}>
                        Top Match
                      </span>
                    </div>
                    <p style={{ fontSize: "0.85rem", color: "#4b5563", margin: 0, lineHeight: "1.4" }}>
                      <strong>Reason:</strong> {item.reason}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HairRecommendation;
