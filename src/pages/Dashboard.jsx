import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./Dashboard.css";

const OCCASIONS = [
  { id: "Casual", name: "Casual", desc: "Everyday comfort", icon: "👕", gradient: "linear-gradient(135deg,#f97316,#fb923c)" },
  { id: "Office", name: "Office", desc: "Professional looks", icon: "💼", gradient: "linear-gradient(135deg,#3b82f6,#6366f1)" },
  { id: "Party", name: "Party", desc: "Festive & trendy", icon: "✨", gradient: "linear-gradient(135deg,#ec4899,#a855f7)" },
  { id: "Wedding", name: "Wedding", desc: "Elegant celebrations", icon: "💍", gradient: "linear-gradient(135deg,#d97706,#f59e0b)" },
];

const STYLE_TIPS = [
  { icon: "🎨", title: "Color Theory", tip: "Combine no more than 3 colors for a cohesive look." },
  { icon: "📐", title: "Fit is King", tip: "Even budget clothes look premium when they fit perfectly." },
  { icon: "✨", title: "Accessorize", tip: "One statement accessory can elevate any outfit instantly." },
  { icon: "🔄", title: "Mix Textures", tip: "Pair smooth and textured fabrics for depth and interest." },
];

const COLOR_MAP = {
  White: "#FFFFFF",
  "Olive Green": "#708238",
  Charcoal: "#36454F",
  Beige: "#F5F5DC",
  "Navy Blue": "#000080",
  Cream: "#FFFDD0",
  Brown: "#8B4513",
  Grey: "#808080",
  Burgundy: "#800020",
  Black: "#000000",
  Silver: "#C0C0C0",
  Emerald: "#50C878",
  Ivory: "#FFFFF0",
  Gold: "#D4AF37",
  "Forest Green": "#228B22",
  "Midnight Blue": "#191970",
};

function Dashboard({ email, onLogout }) {
  const [activePage, setActivePage] = useState("dashboard");

  const [wardrobeFiles, setWardrobeFiles] = useState([]);
  const [faceFile, setFaceFile] = useState(null);
  const [skinTone, setSkinTone] = useState(null);
  const [wardrobePreviews, setWardrobePreviews] = useState([]);
  const [facePreview, setFacePreview] = useState(null);
  const [selectedOccasion, setSelectedOccasion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [stepText, setStepText] = useState("");
  const [recommendation, setRecommendation] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [activeTipIndex, setActiveTipIndex] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [selectedLook, setSelectedLook] = useState(0);
  const [checkedItems, setCheckedItems] = useState({});
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef(null);
  // const faceInputRef = useRef(null); // unused (kept as comment to avoid behavior changes)

  const LOADING_MESSAGES = [
    "🔍 Analyzing your outfit...",
    "🎨 Matching color palettes...",
    "👗 Curating style combinations...",
    "✨ Preparing recommendations...",
    "🌟 Almost ready for you...",
  ];

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    const previews = wardrobeFiles.map((file) => URL.createObjectURL(file));
    setWardrobePreviews(previews);

    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [wardrobeFiles]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (!faceFile) {
      setFacePreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(faceFile);
    setFacePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [faceFile]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    setCopied(false);
    setSelectedLook(0);
  }, [recommendation]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (!isLoading) return;

    const messages = [
      "🔍 Analyzing your outfit...",
      "🎨 Matching color palettes...",
      "👗 Curating style combinations...",
      "✨ Preparing recommendations...",
      "🌟 Almost ready for you...",
    ];

    let index = 0;
    setStepText(messages[0]);

    const intervalId = setInterval(() => {
      index = (index + 1) % messages.length;
      setStepText(messages[index]);
    }, 1200);

    return () => clearInterval(intervalId);
  }, [isLoading]);

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setActiveTipIndex((prev) => (prev + 1) % STYLE_TIPS.length);
    }, 4000);
    return () => clearInterval(tipInterval);
  }, []);

  const getUserName = (userEmail) => {
    if (!userEmail) return "Guest";
    const namePart = userEmail.split("@")[0].toLowerCase();
    if (namePart.startsWith("aanchal")) return "Aanchal";
    const parts = namePart.split(/[._-]/);
    const first = parts[0];
    return first.charAt(0).toUpperCase() + first.slice(1);
  };

  const showToast = (msg, type = "success") => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const look = recommendation?.looks?.[selectedLook];

  const handleSave = () => {
    if (!look) return;

    const savedLooks =
      JSON.parse(localStorage.getItem("savedLooks") || "[]");

    savedLooks.push({
      title: look.title,
      occasion: selectedOccasion,
      score: look.suitabilityScore ?? look.confidence ?? 90,
      date: new Date().toISOString(),
    });

    localStorage.setItem("savedLooks", JSON.stringify(savedLooks));

    showToast("💾 Look Saved!");
  };

  const handleCopy = async () => {
    if (!look) return;

    const text = `
✨ ${look.title}

Occasion: ${selectedOccasion}
Fashion Vibe: ${look.fashionVibe}

Best Outfit:
${look.outfit?.join(", ")}

Shoes: ${look.shoes}
Bag: ${look.bag}
Accessories: ${look.accessories}

Stylist Tip:
${look.stylistTip}

Generated by Fashion Stylist AI
`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showToast("📋 Look copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Failed to copy", "error");
    }
  };

  const handleShare = async () => {
    if (!look) return;

    const text = `${look.title}

Perfect for ${selectedOccasion}

${look.outfit?.join(", ")}

${look.stylistTip}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Fashion Stylist AI",
          text,
        });
        showToast("🔗 Shared!");
      } else {
        await navigator.clipboard.writeText(text);
        showToast("🔗 Share text copied!");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleWardrobeUpload = (files) => {
    const fileArr = Array.from(files);
    if (fileArr.length > 6) {
      showToast("⚠️ Maximum 6 wardrobe items allowed", "warning");
      return;
    }
    setWardrobeFiles(fileArr);
    setCheckedItems({});
    showToast(`✅ ${fileArr.length} item${fileArr.length > 1 ? "s" : ""} uploaded!`);
  };

  const handleFaceUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setFaceFile(file);

    try {
      const formData = new FormData();
      formData.append("face", file);

      const response = await axios.post(
        "https://fashion-stylist-backend.onrender.com/analyze-face",
        formData
      );

      const result = response.data;

      setSkinTone({
        tone: result.tone,
        colors: result.recommendedColors,
        emoji:
          result.tone === "Warm"
            ? "☀️"
            : result.tone === "Cool"
            ? "❄️"
            : "🌿",
      });

      showToast(`📸 ${result.tone} skin tone detected`);
    } catch (error) {
      console.error(error);
      showToast("❌ Face analysis failed", "error");
    }
  };

  const removeWardrobeItem = (index) => {
    const newFiles = wardrobeFiles.filter((_, i) => i !== index);
    setWardrobeFiles(newFiles);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };
  const handleDragLeave = () => setDragOver(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files) handleWardrobeUpload(e.dataTransfer.files);
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const formData = new FormData();
      formData.append("occasion", selectedOccasion);
      if (faceFile) formData.append("face", faceFile);
      wardrobeFiles.forEach((file) => formData.append("wardrobe", file));

      const response = await fetch("https://fashion-stylist-backend.onrender.com/recommend", { method: "POST", body: formData });
      const data = await response.json();
      setRecommendation(data);
      showToast("🎉 Your style is ready!");
    } catch (error) {
      console.error(error);
      showToast("❌ Failed to generate recommendation", "error");
    }
    setIsLoading(false);
  };

  const progress = Math.min(
    Math.round(
      (wardrobeFiles.length >= 2 ? 33 : wardrobeFiles.length > 0 ? 16 : 0) +
        (faceFile ? 17 : 0) +
        (selectedOccasion ? 33 : 0) +
        (recommendation ? 17 : 0)
    ),
    100
  );

  const currentStep = wardrobeFiles.length < 2 ? 1 : !selectedOccasion ? 2 : !recommendation ? 3 : 3;

  // Gemini confidence only (do not fake with deterministic hash score)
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
    <div className="dashboard-container">
      <div className="dashboard-overlay" />

      {/* Floating Orbs Background */}
      <div className="bg-orb orb-1" aria-hidden="true" />
      <div className="bg-orb orb-2" aria-hidden="true" />
      <div className="bg-orb orb-3" aria-hidden="true" />

      {/* Header */}
      <header className="dashboard-header">
        <div className="header-brand">
          <div className="brand-logo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3h6a3 3 0 0 0-3-3z" />
              <path d="M21 16.5A3.5 3.5 0 0 1 17.5 20H6.5A3.5 3.5 0 0 1 3 16.5c0-3 2.5-6.5 9-11.5 6.5 5 9 8.5 9 11.5z" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="header-title">Fashion Stylist AI</span>
            <span className="header-subtitle">Powered by AI</span>
          </div>
        </div>

        <nav className="header-nav" aria-label="Header navigation">
          <button
            type="button"
            className={`nav-btn ${
              activePage === "dashboard" ? "active-nav" : ""
            }`}
            onClick={() => setActivePage("dashboard")}
          >
            Dashboard
          </button>

          <button
            type="button"
            className={`nav-btn ${activePage === "saved" ? "active-nav" : ""}`}
            onClick={() => setActivePage("saved")}
          >
            Saved Looks
          </button>

          <button
            type="button"
            className={`nav-btn ${activePage === "trends" ? "active-nav" : ""}`}
            onClick={() => setActivePage("trends")}
          >
            Trends
          </button>
        </nav>

        <div className="header-user">
          <div className="user-avatar-pill">
            <div className="user-avatar">{getUserName(email).charAt(0)}</div>
            <div className="user-info-mini">
              <span className="user-name-mini">{getUserName(email)}</span>
              <span className="user-status">✦ Style Active</span>
            </div>
          </div>
          <button type="button" className="logout-btn" onClick={onLogout}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign Out
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="dashboard-main">
        {activePage === "dashboard" && (
          <>
            {/* Welcome Banner */}
            <div className="dashboard-welcome">
              <div className="welcome-content">
                <div className="welcome-badge">
                  <span className="badge-dot" />
                  AI Stylist Online
                </div>
                <h1 className="welcome-heading">
                  Hello, {getUserName(email)} 👋
                  <span className="welcome-sub">Your personal style awaits</span>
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
                  <span className="tip-rotator-icon">
                    {STYLE_TIPS[activeTipIndex].icon}
                  </span>
                  <div>
                    <div className="tip-rotator-title">
                      {STYLE_TIPS[activeTipIndex].title}
                    </div>
                    <div className="tip-rotator-text">
                      {STYLE_TIPS[activeTipIndex].tip}
                    </div>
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

        {/* Two Column Layout */}
        <div className="columns-wrapper">
          {/* Left Column */}
          <section className="creator-card" aria-label="Style configuration">
            {/* Progress Tracker */}
            <div className="progress-tracker">
              <div className="progress-track-header">
                <span className="progress-track-label">Styling Progress</span>
                <span className="progress-track-pct">{progress}%</span>
              </div>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${progress}%` }} />
              </div>
              <div className="progress-steps">
                {[
                  { num: 1, label: "Upload Photos", done: wardrobeFiles.length >= 2 },
                  { num: 2, label: "Add Face Photo", done: !!faceFile },
                  { num: 3, label: "Pick Occasion", done: !!selectedOccasion },
                  { num: 4, label: "Get AI Styling", done: !!recommendation },
                ].map((step, i) => (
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

            {/* Wardrobe Upload */}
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
              )}
            </div>

            {/* Face Upload */}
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

            {/* Occasion Selector */}
            <div className="upload-section">
              <div className="section-header">
                <div className="section-icon-wrap" style={{ background: "rgba(16,185,129,0.1)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <div>
                  <h3 className="section-title">Select Occasion</h3>
                  <p className="section-subtitle">Where are you wearing this outfit?</p>
                </div>
              </div>

              <div className="occasion-grid" role="radiogroup" aria-label="Occasion Selector">
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ.id}
                    type="button"
                    role="radio"
                    aria-checked={selectedOccasion === occ.id}
                    className={`occasion-card ${selectedOccasion === occ.id ? "selected" : ""}`}
                    onClick={() => setSelectedOccasion(occ.id)}
                    style={{ "--occasion-gradient": occ.gradient }}
                  >
                    <div className={`occasion-icon-wrap ${selectedOccasion === occ.id ? "selected" : ""}`}>
                      <span className="occasion-icon">{occ.icon}</span>
                    </div>
                    <span className="occasion-name">{occ.name}</span>
                    <span className="occasion-desc">{occ.desc}</span>
                    {selectedOccasion === occ.id && (
                      <div className="occasion-selected-check">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              type="button"
              className="generate-btn"
              disabled={isLoading || wardrobeFiles.length < 2 || !selectedOccasion}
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
                  <span>Generate AI Look</span>
                  <span className="btn-badge">Free</span>
                </>
              )}
            </button>

            {!isLoading && wardrobeFiles.length < 2 && <p className="generate-hint">Upload at least 2 wardrobe items to continue</p>}
          </section>

          {/* Right Column */}
          <section className="recommendation-card" aria-label="AI recommendations">
            <div className="output-header">
              <div className="output-tag-row">
                <span className="output-tag">
                  <span className="tag-dot" />
                  AI Assistant
                </span>
                {recommendation && (
                  <div className="outfit-badges">
                    <span className="outfit-badge badge-season">🌸 Spring 2025</span>
                    <span className="outfit-badge badge-trend">🔥 Trending</span>
                  </div>
                )}
              </div>

              {recommendation ? (
                <h2 className="output-title">
                  {getUserName(email)}, Here's Your Perfect Look ✨
                </h2>
              ) : (
                <h2 className="output-title">Personalized Recommendation</h2>
              )}
            </div>

            {/* Placeholder */}
            {!isLoading && !recommendation && (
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
                <p className="placeholder-text">Follow the steps on the left to get an AI-curated outfit recommendation tailored to your style.</p>
                <div className="placeholder-steps">
                  {["Upload 2–6 wardrobe photos", "Add a face photo (optional)", "Choose your occasion", "Generate your look"].map((s, i) => (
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
            )}

            {/* Loader */}
            {isLoading && (
              <div className="loader-state" role="status">
                <div className="loader-animation">
                  <div className="loader-hanger-wrap">
                    <span className="loader-hanger" aria-hidden="true">👗</span>
                  </div>
                  <div className="loader-bars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div key={i} className="loader-bar" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                </div>
                <span className="loader-step" aria-live="polite">{stepText}</span>
                <div className="loader-bar-bg">
                  <div className="loader-bar-fill" />
                </div>
                <p className="loader-subtext">This usually takes a few seconds...</p>
              </div>
            )}

            {/* Recommendation */}
            {recommendation && (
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

                {/* MOST IMPORTANT: Show which uploaded items belong to selected look */}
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
                        👠 Shoes: {look.shoes}
                      </div>

                      <div>
                        👜 Bag: {look.bag}
                      </div>

                      <div>
                        💍 Accessories: {look.accessories}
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

                {/* Checklist (keep logic) */}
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

                {/* Pro Stylist Tip block (replace) */}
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
                    📋 Copy
                  </button>
                  <button type="button" className="action-btn" onClick={handleShare} aria-label="Share look">
                    🔗 Share
                  </button>
                  <button type="button" className="action-btn" onClick={handleSave} aria-label="Save look">
                    💾 Save
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
            {/* end dashboard page */}
          </>
        )}

        {activePage === "saved" && (
          <div className="saved-page">
            <h2>Saved Looks</h2>

            {JSON.parse(localStorage.getItem("savedLooks") || "[]")
              .map((look, index) => (
                <div key={index} className="saved-card">
                  <h3>{look.title}</h3>
                  <p>{look.occasion}</p>
                </div>
              ))}
          </div>
        )}

        {activePage === "trends" && (
          <div className="trends-page">
            <h1>🔥 Fashion Trends 2026</h1>

            <div className="trends-grid">
              <div className="trend-card">
                <div className="trend-icon">🌸</div>
                <h3>Pastel Lehengas</h3>
                <p>Soft pinks, lavender and powder blue wedding looks.</p>
              </div>

              <div className="trend-card">
                <div className="trend-icon">✨</div>
                <h3>Minimal Jewelry</h3>
                <p>Clean styling with elegant lightweight accessories.</p>
              </div>

              <div className="trend-card">
                <div className="trend-icon">💜</div>
                <h3>Monochrome Looks</h3>
                <p>Single color outfits with layered textures.</p>
              </div>

              <div className="trend-card">
                <div className="trend-icon">👗</div>
                <h3>Co-ord Sets</h3>
                <p>Matching tops and bottoms are dominating casual fashion.</p>
              </div>

              <div className="trend-card">
                <div className="trend-icon">👜</div>
                <h3>Statement Bags</h3>
                <p>Bold handbags are becoming the centerpiece accessory.</p>
              </div>

              <div className="trend-card">
                <div className="trend-icon">🌿</div>
                <h3>Earth Tones</h3>
                <p>Olive, beige and brown palettes remain highly popular.</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Toast */}
      {toastMessage && (
        <div className={`toast-notification toast-${toastType}`} role="status">
          <span className="toast-text">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
