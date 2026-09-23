import { useState } from "react";

const MAKEUP_PRESETS = {
  Casual: {
    title: "Fresh & Natural Glow",
    items: [
      {
        category: "Foundation",
        icon: "🧴",
        swatchColor: "#F3D5C0",
        shade: "Dewy BB Tint / Lightweight Base",
        reason: "Evens skin tone gently without heavy coverage, ideal for everyday radiance."
      },
      {
        category: "Lipstick",
        icon: "💄",
        swatchColor: "#E88A93",
        shade: "Nude Pink or Rose Lip Balm",
        reason: "Adds subtle color and hydration that keeps lips looking effortlessly fresh."
      },
      {
        category: "Eyeshadow",
        icon: "👁️",
        swatchColor: "#D4B296",
        shade: "Champagne Shimmer & Brown Mascara",
        reason: "Brightens eyes softly without harsh lines or dramatic shadows."
      },
      {
        category: "Blush",
        icon: "🌸",
        swatchColor: "#F9A89B",
        shade: "Peach Cream Blush",
        reason: "Melts into skin for a youthful, naturally flushed look."
      }
    ]
  },
  Office: {
    title: "Polished Professional",
    items: [
      {
        category: "Foundation",
        icon: "🧴",
        swatchColor: "#EABF9F",
        shade: "Soft Matte Medium Coverage",
        reason: "Controls shine and maintains clean texture throughout long working hours."
      },
      {
        category: "Lipstick",
        icon: "💄",
        swatchColor: "#B55A67",
        shade: "Mauve Nude or Satin Rose",
        reason: "Provides a sophisticated, professional pop of neutral color."
      },
      {
        category: "Eyeshadow",
        icon: "👁️",
        swatchColor: "#8C7A6B",
        shade: "Matte Taupe & Subtle Eyeliner",
        reason: "Defines eyes with structured contouring for business environments."
      },
      {
        category: "Blush",
        icon: "🌸",
        swatchColor: "#D98880",
        shade: "Dusty Rose Matte Blush",
        reason: "Enhances cheek structure without reflective glitter."
      }
    ]
  },
  Party: {
    title: "Glam & Metallic",
    items: [
      {
        category: "Foundation",
        icon: "🧴",
        swatchColor: "#E2B29F",
        shade: "Full Coverage Velvet Matte",
        reason: "Creates a photo-ready flawless canvas under evening lighting."
      },
      {
        category: "Lipstick",
        icon: "💄",
        swatchColor: "#A91B2E",
        shade: "Bold Crimson Red or Deep Berry",
        reason: "Makes a statement focal point that commands evening glam."
      },
      {
        category: "Eyeshadow",
        icon: "👁️",
        swatchColor: "#4A3B43",
        shade: "Smokey Bronze & Dramatic Lash",
        reason: "Adds depth and metallic luster for high impact."
      },
      {
        category: "Blush",
        icon: "🌸",
        swatchColor: "#C76D6D",
        shade: "Luminous Bronze & Gold Highlight",
        reason: "Sculpts cheekbones with warm metallic radiance."
      }
    ]
  },
  Wedding: {
    title: "Royal Celebration",
    items: [
      {
        category: "Foundation",
        icon: "🧴",
        swatchColor: "#E7C1AC",
        shade: "Radiant Long-Wear HD Finish",
        reason: "Photogenic HD blur formula designed to last through hours of celebration."
      },
      {
        category: "Lipstick",
        icon: "💄",
        swatchColor: "#900C3F",
        shade: "Classic Ruby or Warm Plum Gold",
        reason: "Rich pigment harmony that elevates formal attire."
      },
      {
        category: "Eyeshadow",
        icon: "👁️",
        swatchColor: "#D4AF37",
        shade: "Gold Metallic Eyeshadow & Winged Liner",
        reason: "Shimmers elegantly in festive lighting."
      },
      {
        category: "Blush",
        icon: "🌸",
        swatchColor: "#E07A5F",
        shade: "Deep Warm Rose & Champagne Illuminator",
        reason: "Complements traditional & modern formal color palettes."
      }
    ]
  }
};

function MakeupRecommendation({ skinTone, selectedOccasion }) {
  const [occasion, setOccasion] = useState(selectedOccasion || "Casual");

  const currentPreset = MAKEUP_PRESETS[occasion] || MAKEUP_PRESETS.Casual;

  return (
    <div className="makeup-page" style={{ padding: "1.5rem 0" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: "700", color: "#1f1235", margin: 0 }}>
          💄 Beauty Studio
        </h2>
        <p style={{ color: "#6b7280", fontSize: "0.9rem", margin: "0.25rem 0 0 0" }}>
          Explore curated makeup recommendation cards for Foundation, Lipstick, Eyeshadow & Blush.
        </p>
      </div>

      {/* Occasion Switcher */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
        {Object.keys(MAKEUP_PRESETS).map((occ) => (
          <button
            key={occ}
            type="button"
            className={`nav-btn ${occasion === occ ? "active-nav" : ""}`}
            onClick={() => setOccasion(occ)}
            style={{ fontSize: "0.85rem", padding: "0.45rem 1rem", borderRadius: "20px" }}
          >
            {occ}
          </button>
        ))}
      </div>

      {/* Header Bar */}
      <div style={{
        background: "rgba(255, 255, 255, 0.85)",
        borderRadius: "16px",
        padding: "1rem 1.25rem",
        marginBottom: "1.5rem",
        border: "1px solid rgba(219, 39, 119, 0.2)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div>
          <span style={{ background: "rgba(219, 39, 119, 0.1)", color: "#db2777", fontWeight: "700", fontSize: "0.75rem", padding: "0.25rem 0.6rem", borderRadius: "20px" }}>
            {occasion} Look
          </span>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "700", color: "#1f1235", margin: "0.25rem 0 0 0" }}>
            ✨ {currentPreset.title}
          </h3>
        </div>
        <span style={{ fontSize: "0.85rem", color: "#6b7280" }}>
          Skin Tone: <strong>{skinTone?.tone || "Warm"}</strong>
        </span>
      </div>

      {/* Cards Grid: Foundation, Lipstick, Eyeshadow, Blush */}
      <div style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        {currentPreset.items.map((item) => (
          <div
            key={item.category}
            style={{
              background: "rgba(255, 255, 255, 0.9)",
              borderRadius: "16px",
              padding: "1.25rem",
              border: "1px solid rgba(219, 39, 119, 0.15)",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div>
              {/* Card Header & Swatch */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontSize: "1.3rem" }}>{item.icon}</span>
                  <span style={{ fontWeight: "700", color: "#db2777", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {item.category}
                  </span>
                </div>
                {/* Swatch circle */}
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    backgroundColor: item.swatchColor,
                    border: "2px solid #fff",
                    boxShadow: "0 0 0 1px rgba(0,0,0,0.15)"
                  }}
                  title={`Shade Color Swatch`}
                />
              </div>

              {/* Shade Name */}
              <h4 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1f1235", marginBottom: "0.5rem" }}>
                {item.shade}
              </h4>

              {/* Reason */}
              <p style={{ fontSize: "0.85rem", color: "#4b5563", lineHeight: "1.4", margin: 0 }}>
                <strong>Why:</strong> {item.reason}
              </p>
            </div>

            <div style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px dashed rgba(219,39,119,0.15)", fontSize: "0.75rem", color: "#9ca3af" }}>
              ✓ AI Match for {skinTone?.tone || "Warm"} Tone
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MakeupRecommendation;
