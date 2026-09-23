import { useState, useEffect } from "react";
import SavedLookCard from "./SavedLookCard";

function SavedLooks() {
  const [savedList, setSavedList] = useState([]);

  useEffect(() => {
    const looks = JSON.parse(localStorage.getItem("savedLooks") || "[]");
    setSavedList(looks);
  }, []);

  const handleDelete = (index) => {
    const updated = savedList.filter((_, i) => i !== index);
    localStorage.setItem("savedLooks", JSON.stringify(updated));
    setSavedList(updated);
  };

  return (
    <div className="saved-page" style={{ padding: "1.5rem 0" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: "700", color: "#1f1235", margin: 0 }}>
          💖 Saved Looks
        </h2>
        <p style={{ color: "#6b7280", fontSize: "0.9rem", margin: "0.25rem 0 0 0" }}>
          Your bookmarked outfit combinations & AI recommendations
        </p>
      </div>

      {savedList.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "3.5rem 1.5rem",
          background: "rgba(255, 255, 255, 0.7)",
          borderRadius: "16px",
          border: "1px stroke rgba(255,255,255,0.6)",
          backdropFilter: "blur(10px)"
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>👗</div>
          <h3 style={{ fontSize: "1.25rem", color: "#1f1235", marginBottom: "0.5rem" }}>No saved looks yet</h3>
          <p style={{ color: "#6b7280", fontSize: "0.9rem", maxWidth: "400px", margin: "0 auto" }}>
            Click the "Save" button on any generated outfit on your Dashboard to bookmark it here!
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
          {savedList.map((look, index) => (
            <SavedLookCard
              key={index}
              look={look}
              onDelete={() => handleDelete(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedLooks;
