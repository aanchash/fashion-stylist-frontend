import React from "react";

function Footer() {
  return (
    <footer className="dashboard-footer" style={{
      textAlign: "center",
      padding: "1.5rem 2rem",
      marginTop: "2rem",
      borderTop: "1px solid rgba(124,58,237,0.1)"
    }}>
      <div style={{ fontWeight: "600", color: "#1f1235", fontSize: "0.85rem", marginBottom: "0.25rem" }}>
        Fashion Stylist AI
      </div>
      <div style={{ color: "#9ca3af", fontSize: "0.75rem", marginBottom: "0.35rem" }}>
        Version 1.0
      </div>
      <div style={{ color: "#9ca3af", fontSize: "0.7rem" }}>
        Built with React • FastAPI • Firebase • AI
      </div>
    </footer>
  );
}

export default Footer;
