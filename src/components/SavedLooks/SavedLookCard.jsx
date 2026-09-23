function SavedLookCard({ look, onDelete }) {
  const dateStr = look.date
    ? new Date(look.date).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    : "Saved Look";

  return (
    <div className="saved-card" style={{
      background: "rgba(255, 255, 255, 0.85)",
      borderRadius: "16px",
      padding: "1.25rem",
      border: "1px solid rgba(236, 72, 153, 0.2)",
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
      position: "relative",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <span style={{
            background: "rgba(236, 72, 153, 0.1)",
            color: "#ec4899",
            fontSize: "0.75rem",
            fontWeight: "700",
            padding: "0.2rem 0.55rem",
            borderRadius: "20px"
          }}>
            {look.occasion || "Style"}
          </span>
          <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "#10b981" }}>
            {look.score}% Match
          </span>
        </div>

        <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1f1235", marginBottom: "0.25rem" }}>
          {look.title}
        </h3>
        
        <span style={{ fontSize: "0.75rem", color: "#9ca3af", display: "block", marginBottom: "0.75rem" }}>
          Saved on {dateStr}
        </span>
      </div>

      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
        <button
          type="button"
          className="action-btn"
          style={{ flex: 1, justifyContent: "center", fontSize: "0.8rem", padding: "0.4rem" }}
          onClick={() => {
            navigator.clipboard.writeText(`${look.title} - ${look.occasion}`);
            alert("Copied saved look details!");
          }}
        >
          📋 Copy
        </button>
        {onDelete && (
          <button
            type="button"
            className="action-btn"
            style={{ padding: "0.4rem 0.6rem", fontSize: "0.8rem", borderColor: "rgba(239, 68, 68, 0.3)", color: "#ef4444" }}
            onClick={onDelete}
            title="Delete look"
          >
            🗑️
          </button>
        )}
      </div>
    </div>
  );
}

export default SavedLookCard;
