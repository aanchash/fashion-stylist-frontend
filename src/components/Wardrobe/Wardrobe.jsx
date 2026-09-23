import { useState, useEffect } from "react";
import { getWardrobe, saveWardrobe, deleteWardrobeItem } from "../../services/wardrobeService";

const CATEGORIES = ["All", "Top", "Bottom", "Shoes", "Accessories", "Dress"];

function Wardrobe({ uid }) {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [newItemTitle, setNewItemTitle] = useState("");
  const [newItemCategory, setNewItemCategory] = useState("Top");
  const [newItemImage, setNewItemImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadWardrobe() {
      setIsLoading(true);
      const data = await getWardrobe(uid);
      setItems(data);
      setIsLoading(false);
    }
    loadWardrobe();
  }, [uid]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewItemImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemTitle.trim()) return;

    setIsUploading(true);
    const added = await saveWardrobe(uid, {
      title: newItemTitle.trim(),
      category: newItemCategory,
      imageUrl: newItemImage
    });

    setItems((prev) => [added, ...prev]);
    setNewItemTitle("");
    setNewItemImage(null);
    setIsUploading(false);
  };

  const removeItem = async (id) => {
    await deleteWardrobeItem(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredItems = activeCategory === "All"
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <div className="wardrobe-page" style={{ padding: "1.5rem 0" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: "700", color: "#1f1235", margin: 0 }}>
          👗 Digital Wardrobe Builder
        </h2>
        <p style={{ color: "#6b7280", fontSize: "0.9rem", margin: "0.25rem 0 0 0" }}>
          Organize & categorize your clothing collection by Tops, Bottoms, Shoes & Accessories
        </p>
      </div>

      {/* Add New Item Form */}
      <div style={{
        background: "rgba(255, 255, 255, 0.85)",
        borderRadius: "16px",
        padding: "1.25rem",
        marginBottom: "1.5rem",
        border: "1px solid rgba(124, 58, 237, 0.15)",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)"
      }}>
        <h3 style={{ fontSize: "1rem", fontWeight: "700", color: "#1f1235", marginBottom: "0.75rem" }}>
          ➕ Add Clothes to Wardrobe
        </h3>
        <form onSubmit={handleAddItem} style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Item title (e.g. Black Leather Jacket)"
            value={newItemTitle}
            onChange={(e) => setNewItemTitle(e.target.value)}
            style={{
              flex: "1 1 200px",
              padding: "0.6rem 0.85rem",
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              fontSize: "0.9rem"
            }}
            required
          />

          <select
            value={newItemCategory}
            onChange={(e) => setNewItemCategory(e.target.value)}
            style={{
              padding: "0.6rem 0.85rem",
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              fontSize: "0.9rem",
              background: "#fff"
            }}
          >
            {CATEGORIES.filter((c) => c !== "All").map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ fontSize: "0.85rem" }}
          />

          <button
            type="submit"
            className="generate-btn"
            disabled={isUploading}
            style={{ padding: "0.6rem 1.25rem", fontSize: "0.9rem", width: "auto", margin: 0 }}
          >
            {isUploading ? "Saving to Cloud..." : "Save Clothing"}
          </button>
        </form>
      </div>

      {/* Category Tabs */}
      <div style={{ display: "flex", gap: "0.5rem", overflowX: "auto", marginBottom: "1.25rem", paddingBottom: "0.25rem" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`nav-btn ${activeCategory === cat ? "active-nav" : ""}`}
            onClick={() => setActiveCategory(cat)}
            style={{ fontSize: "0.85rem", padding: "0.45rem 1rem", borderRadius: "20px" }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Wardrobe Items Grid */}
      {isLoading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
          Loading your wardrobe...
        </div>
      ) : filteredItems.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "3rem 1.5rem",
          background: "rgba(255, 255, 255, 0.7)",
          borderRadius: "16px",
          color: "#6b7280"
        }}>
          No clothing items found in {activeCategory} category. Add your first item above!
        </div>
      ) : (
        <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                background: "rgba(255, 255, 255, 0.9)",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid rgba(124, 58, 237, 0.15)",
                boxShadow: "0 10px 20px -5px rgba(0, 0, 0, 0.05)",
                position: "relative"
              }}
            >
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  style={{ width: "100%", height: "160px", objectFit: "cover" }}
                />
              ) : (
                <div style={{
                  height: "140px",
                  background: "linear-gradient(135deg, #f3e8ff, #fce7f3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2.5rem"
                }}>
                  {item.category === "Top" ? "👕" : item.category === "Bottom" ? "👖" : item.category === "Shoes" ? "👠" : item.category === "Dress" ? "👗" : "💍"}
                </div>
              )}
              <div style={{ padding: "0.85rem" }}>
                <span style={{
                  background: "rgba(124, 58, 237, 0.1)",
                  color: "#7c3aed",
                  fontSize: "0.7rem",
                  fontWeight: "700",
                  padding: "0.15rem 0.5rem",
                  borderRadius: "12px",
                  display: "inline-block",
                  marginBottom: "0.35rem"
                }}>
                  {item.category}
                </span>
                <h4 style={{ fontSize: "0.95rem", fontWeight: "700", color: "#1f1235", margin: 0 }}>
                  {item.title}
                </h4>
              </div>
              <button
                type="button"
                className="remove-item-btn"
                onClick={() => removeItem(item.id)}
                style={{
                  position: "absolute",
                  top: "8px",
                  right: "8px",
                  background: "rgba(239,68,68,0.85)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "50%",
                  width: "26px",
                  height: "26px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.8rem"
                }}
                title="Delete clothing item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wardrobe;
