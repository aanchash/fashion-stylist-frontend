import { useState } from "react";

function VirtualTryOn() {
  const [selfImage, setSelfImage] = useState(null);
  const [outfitImage, setOutfitImage] = useState(null);
  const [selfPreview, setSelfPreview] = useState(null);
  const [outfitPreview, setOutfitPreview] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleSelfUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelfImage(file);
    setSelfPreview(URL.createObjectURL(file));
    setGenerated(false);
  };

  const handleOutfitUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setOutfitImage(file);
    setOutfitPreview(URL.createObjectURL(file));
    setGenerated(false);
  };

  const handleGenerate = async () => {
    if (!selfImage || !outfitImage) return;
    setIsGenerating(true);
    // Simulate processing for virtual try-on engine
    await new Promise((r) => setTimeout(r, 2000));
    setIsGenerating(false);
    setGenerated(true);
  };

  const resetAll = () => {
    setSelfImage(null);
    setOutfitImage(null);
    setSelfPreview(null);
    setOutfitPreview(null);
    setGenerated(false);
  };

  const canGenerate = selfImage && outfitImage && !isGenerating;

  return (
    <div style={{ padding: "1.5rem 0" }}>
      {/* Page Header */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          background: "rgba(124,58,237,0.1)",
          border: "1px solid rgba(124,58,237,0.2)",
          borderRadius: "20px",
          padding: "0.3rem 0.9rem",
          fontSize: "0.75rem",
          fontWeight: "700",
          color: "#7c3aed",
          marginBottom: "0.75rem"
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#7c3aed", display: "inline-block" }} />
          AI Studio Preview
        </div>
        <h2 style={{ fontSize: "1.85rem", fontWeight: "800", color: "#1f1235", margin: "0 0 0.4rem 0", letterSpacing: "-0.02em" }}>
          🪞 Virtual Try-On Studio
        </h2>
        <p style={{ color: "#6b7280", fontSize: "0.95rem", margin: 0, maxWidth: "560px" }}>
          Upload your photo and a dress/outfit photo to visualize how it fits on you with AI diffusion technology.
        </p>
      </div>

      {/* Upload & Preview Step Cards */}
      <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", marginBottom: "1.5rem" }}>

        {/* Step 1: Upload Self */}
        <div style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          padding: "1.5rem",
          border: "1px solid rgba(124,58,237,0.15)",
          boxShadow: "0 10px 30px -8px rgba(124,58,237,0.12)"
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "rgba(124,58,237,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>
                👤
              </div>
              <div>
                <div style={{ fontWeight: "700", color: "#1f1235", fontSize: "0.95rem" }}>Step 1: Upload Self</div>
                <div style={{ fontSize: "0.78rem", color: "#9ca3af" }}>Full body or front-facing photo</div>
              </div>
            </div>
            {selfPreview && (
              <button
                type="button"
                onClick={() => { setSelfImage(null); setSelfPreview(null); setGenerated(false); }}
                style={{ background: "none", border: "none", color: "#ef4444", fontSize: "0.75rem", cursor: "pointer", fontWeight: "600" }}
              >
                Change
              </button>
            )}
          </div>

          <label style={{ display: "block", cursor: "pointer" }}>
            <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleSelfUpload} />
            <div style={{
              border: selfPreview ? "2px solid #7c3aed" : "2px dashed rgba(124,58,237,0.3)",
              borderRadius: "14px",
              minHeight: "220px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: selfPreview ? "transparent" : "rgba(124,58,237,0.03)",
              overflow: "hidden",
              position: "relative"
            }}>
              {selfPreview ? (
                <img src={selfPreview} alt="Self Photo" style={{ width: "100%", height: "220px", objectFit: "cover" }} />
              ) : (
                <>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>📷</div>
                  <div style={{ fontWeight: "600", color: "#374151", fontSize: "0.9rem", marginBottom: "0.25rem" }}>
                    Select Your Photo
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "#9ca3af" }}>PNG, JPG or WEBP</div>
                </>
              )}
            </div>
          </label>
        </div>

        {/* Step 2: Upload Dress */}
        <div style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          padding: "1.5rem",
          border: "1px solid rgba(236,72,153,0.15)",
          boxShadow: "0 10px 30px -8px rgba(236,72,153,0.12)"
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "rgba(236,72,153,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>
                👗
              </div>
              <div>
                <div style={{ fontWeight: "700", color: "#1f1235", fontSize: "0.95rem" }}>Step 2: Upload Dress</div>
                <div style={{ fontSize: "0.78rem", color: "#9ca3af" }}>Clothing or dress item image</div>
              </div>
            </div>
            {outfitPreview && (
              <button
                type="button"
                onClick={() => { setOutfitImage(null); setOutfitPreview(null); setGenerated(false); }}
                style={{ background: "none", border: "none", color: "#ef4444", fontSize: "0.75rem", cursor: "pointer", fontWeight: "600" }}
              >
                Change
              </button>
            )}
          </div>

          <label style={{ display: "block", cursor: "pointer" }}>
            <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleOutfitUpload} />
            <div style={{
              border: outfitPreview ? "2px solid #ec4899" : "2px dashed rgba(236,72,153,0.3)",
              borderRadius: "14px",
              minHeight: "220px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: outfitPreview ? "transparent" : "rgba(236,72,153,0.03)",
              overflow: "hidden",
              position: "relative"
            }}>
              {outfitPreview ? (
                <img src={outfitPreview} alt="Dress Photo" style={{ width: "100%", height: "220px", objectFit: "cover" }} />
              ) : (
                <>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🛍️</div>
                  <div style={{ fontWeight: "600", color: "#374151", fontSize: "0.9rem", marginBottom: "0.25rem" }}>
                    Select Dress Photo
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "#9ca3af" }}>PNG, JPG or WEBP</div>
                </>
              )}
            </div>
          </label>
        </div>
      </div>

      {/* Step 3: Live Preview Comparison Bar (if photos uploaded) */}
      {(selfPreview || outfitPreview) && (
        <div style={{
          background: "rgba(255,255,255,0.7)",
          borderRadius: "16px",
          padding: "1rem 1.25rem",
          marginBottom: "1.5rem",
          border: "1px solid rgba(124,58,237,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#1f1235" }}>
              🖼️ Upload Previews:
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {selfPreview && <img src={selfPreview} alt="Self Thumb" style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }} />}
              {selfPreview && outfitPreview && <span style={{ color: "#7c3aed", fontWeight: "bold" }}>+</span>}
              {outfitPreview && <img src={outfitPreview} alt="Dress Thumb" style={{ width: "36px", height: "36px", borderRadius: "8px", objectFit: "cover" }} />}
            </div>
          </div>
          <button
            type="button"
            onClick={resetAll}
            style={{ fontSize: "0.8rem", color: "#6b7280", background: "none", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "0.3rem 0.7rem", cursor: "pointer" }}
          >
            Clear Selection
          </button>
        </div>
      )}

      {/* Step 4: Generate Button */}
      <button
        type="button"
        onClick={handleGenerate}
        disabled={!canGenerate}
        style={{
          width: "100%",
          padding: "1rem",
          borderRadius: "14px",
          border: "none",
          background: canGenerate
            ? "linear-gradient(135deg, #7c3aed, #db2777)"
            : "rgba(156,163,175,0.3)",
          color: canGenerate ? "#fff" : "#9ca3af",
          fontWeight: "700",
          fontSize: "1rem",
          cursor: canGenerate ? "pointer" : "not-allowed",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.6rem",
          boxShadow: canGenerate ? "0 8px 25px -5px rgba(124,58,237,0.4)" : "none",
          marginBottom: "1.5rem"
        }}
      >
        {isGenerating ? (
          <>
            <div style={{
              width: "18px", height: "18px", border: "2px solid rgba(255,255,255,0.3)",
              borderTopColor: "#fff", borderRadius: "50%",
              animation: "spin 0.7s linear infinite"
            }} />
            Processing Neural Virtual Try-On...
          </>
        ) : (
          <>
            <span style={{ fontSize: "1.2rem" }}>🪞</span>
            Generate Virtual Try-On
          </>
        )}
      </button>

      {/* Step 5: Result Card */}
      {generated && (
        <div style={{
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(16px)",
          borderRadius: "20px",
          padding: "2rem",
          border: "1px solid rgba(124,58,237,0.2)",
          boxShadow: "0 20px 50px -12px rgba(124,58,237,0.2)"
        }}>
          <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            <span style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", fontWeight: "700", fontSize: "0.75rem", padding: "0.25rem 0.75rem", borderRadius: "20px" }}>
              ✓ Try-On Composition Ready
            </span>
            <h3 style={{ fontSize: "1.5rem", fontWeight: "800", color: "#1f1235", marginTop: "0.5rem" }}>
              Virtual Fitting Output ✨
            </h3>
          </div>

          <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", alignItems: "center" }}>
            {/* Split Preview Display */}
            <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", border: "2px solid #7c3aed", height: "300px" }}>
              <img src={selfPreview} alt="Target Model" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                padding: "1rem", color: "#fff", fontSize: "0.85rem", fontWeight: "600"
              }}>
                Target Model Body
              </div>
            </div>

            <div style={{ textAlign: "center", fontSize: "2rem" }}>
              ⚡
            </div>

            <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", border: "2px solid #ec4899", height: "300px" }}>
              <img src={outfitPreview} alt="Fitted Outfit" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                padding: "1rem", color: "#fff", fontSize: "0.85rem", fontWeight: "600"
              }}>
                Overlay Dress Garment
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VirtualTryOn;
