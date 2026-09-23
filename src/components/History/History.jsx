import { useState, useEffect } from "react";
import {
  getHistory,
  deleteHistory,
  getSavedLooks,
  deleteSavedLook
} from "../../services/historyService";

function History({ uid, onSelectRecommendation }) {
  const [historyList, setHistoryList] = useState([]);
  const [savedLooks, setSavedLooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    setIsLoading(true);
    const items = await getHistory(uid);
    const looks = await getSavedLooks(uid);
    setHistoryList(items);
    setSavedLooks(looks);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [uid]);

  const handleDeleteHistoryItem = async (id) => {
    await deleteHistory(id);
    setHistoryList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDeleteSavedItem = async (id, index) => {
    await deleteSavedLook(id || index);
    setSavedLooks((prev) => prev.filter((item, idx) => (id ? item.id !== id : idx !== index)));
  };

  return (
    <div className="history-page" style={{ padding: "1.5rem 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ fontSize: "1.75rem", fontWeight: "700", color: "#1f1235", margin: 0 }}>
            📖 Style Journal
          </h2>
          <p style={{ color: "#6b7280", fontSize: "0.9rem", margin: "0.25rem 0 0 0" }}>
            Revisit every outfit you've created with your personal AI stylist.
          </p>
        </div>
      </div>

      {/* ── Recent Recommendations Section ── */}
      <div style={{ marginBottom: "2.5rem" }}>
        <h3 style={{ fontSize: "1.2rem", fontWeight: "700", color: "#1f1235", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ fontSize: "1.1rem" }}>🕐</span> Recommendation Cards
        </h3>

        {isLoading ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
            Loading your styling history...
          </div>
        ) : historyList.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "3.5rem 1.5rem",
            background: "rgba(255, 255, 255, 0.7)",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.6)",
            backdropFilter: "blur(10px)"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📖</div>
            <h3 style={{ fontSize: "1.25rem", color: "#1f1235", marginBottom: "0.5rem" }}>Your Style Journal is Empty</h3>
            <p style={{ color: "#6b7280", fontSize: "0.9rem", maxWidth: "400px", margin: "0 auto" }}>
              Generate your first outfit recommendation on the Dashboard to track your styling journey!
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
            {historyList.map((item, index) => {
              const look = item.recommendation?.looks?.[0] || item.look;
              const dateStr = item.date ? new Date(item.date).toLocaleDateString(undefined, {
                month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit"
              }) : "Recent";

              return (
                <div
                  key={item.id || index}
                  style={{
                    background: "rgba(255, 255, 255, 0.85)",
                    borderRadius: "16px",
                    padding: "1.25rem",
                    border: "1px solid rgba(124, 58, 237, 0.15)",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative"
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                      <span style={{
                        background: "rgba(124, 58, 237, 0.1)",
                        color: "#7c3aed",
                        fontSize: "0.75rem",
                        fontWeight: "700",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "20px"
                      }}>
                        Occasion: {item.occasion || "Custom"}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "#9ca3af" }}>
                        📅 {dateStr}
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1f1235", marginBottom: "0.5rem" }}>
                      {look?.title || "AI Styled Outfit"}
                    </h3>

                    {look?.fashionVibe && (
                      <div style={{ fontSize: "0.8rem", color: "#ec4899", fontWeight: "600", marginBottom: "0.5rem" }}>
                        ✨ Vibe: {look.fashionVibe}
                      </div>
                    )}

                    {look?.outfit && (
                      <p style={{
                        fontSize: "0.85rem",
                        color: "#4b5563",
                        marginBottom: "0.75rem",
                        lineHeight: "1.4"
                      }}>
                        <strong>Outfit:</strong> {Array.isArray(look.outfit) ? look.outfit.join(", ") : look.outfit}
                      </p>
                    )}

                    {look?.stylistTip && (
                      <p style={{
                        fontSize: "0.8rem",
                        color: "#6b7280",
                        fontStyle: "italic",
                        marginBottom: "0.75rem",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden"
                      }}>
                        💡 "{look.stylistTip}"
                      </p>
                    )}
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                    {onSelectRecommendation && (
                      <button
                        type="button"
                        className="action-btn"
                        style={{ flex: 1, justifyContent: "center", fontSize: "0.85rem" }}
                        onClick={() => onSelectRecommendation(item)}
                      >
                        ✨ Open Again
                      </button>
                    )}
                    <button
                      type="button"
                      className="action-btn"
                      style={{
                        padding: "0.5rem 0.75rem",
                        fontSize: "0.85rem",
                        background: "rgba(239, 68, 68, 0.1)",
                        color: "#ef4444",
                        border: "1px solid rgba(239, 68, 68, 0.2)"
                      }}
                      onClick={() => handleDeleteHistoryItem(item.id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <hr style={{ border: "none", borderTop: "1px solid rgba(124, 58, 237, 0.15)", margin: "0 0 2rem 0" }} />

      {/* ── Saved Looks Section ── */}
      <div>
        <h3 style={{ fontSize: "1.2rem", fontWeight: "700", color: "#1f1235", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ fontSize: "1.1rem" }}>💾</span> Saved Looks
        </h3>

        {savedLooks.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "3.5rem 1.5rem",
            background: "rgba(255, 255, 255, 0.7)",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.6)",
            backdropFilter: "blur(10px)"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>👗</div>
            <h3 style={{ fontSize: "1.25rem", color: "#1f1235", marginBottom: "0.5rem" }}>You haven't bookmarked any looks yet.</h3>
            <p style={{ color: "#6b7280", fontSize: "0.9rem", maxWidth: "400px", margin: "0 auto" }}>
              Click the "Save" button on any generated outfit on your Dashboard to bookmark it here!
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
            {savedLooks.map((lookItem, index) => (
              <div
                key={lookItem.id || index}
                style={{
                  background: "rgba(255, 255, 255, 0.85)",
                  borderRadius: "16px",
                  padding: "1.25rem",
                  border: "1px solid rgba(236, 72, 153, 0.15)",
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                    <span style={{
                      background: "rgba(236, 72, 153, 0.1)",
                      color: "#ec4899",
                      fontSize: "0.75rem",
                      fontWeight: "700",
                      padding: "0.25rem 0.6rem",
                      borderRadius: "20px"
                    }}>
                      Occasion: {lookItem.occasion || "Custom"}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "#9ca3af" }}>
                      📅 {lookItem.date ? new Date(lookItem.date).toLocaleDateString(undefined, {
                        month: "short", day: "numeric", year: "numeric"
                      }) : "Recent"}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1f1235", marginBottom: "0.5rem" }}>
                    {lookItem.title || "Saved Look"}
                  </h3>

                  {lookItem.score && (
                    <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.5rem" }}>
                      <span style={{ fontSize: "0.8rem", color: "#10b981", fontWeight: "700" }}>
                        ✦ {lookItem.score}% Suitability Score
                      </span>
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                  <button
                    type="button"
                    className="action-btn"
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      fontSize: "0.85rem",
                      background: "rgba(239, 68, 68, 0.1)",
                      color: "#ef4444",
                      border: "1px solid rgba(239, 68, 68, 0.2)"
                    }}
                    onClick={() => handleDeleteSavedItem(lookItem.id, index)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
