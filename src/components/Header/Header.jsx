import "./Header.css";

function Header({ email, onLogout, activePage, setActivePage }) {
  const getUserName = (userEmail) => {
    if (!userEmail) return "Guest";
    const namePart = userEmail.split("@")[0].toLowerCase();
    if (namePart.startsWith("aanchal")) return "Aanchal";
    const parts = namePart.split(/[._-]/);
    const first = parts[0];
    return first.charAt(0).toUpperCase() + first.slice(1);
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "✨" },
    { id: "history", label: "Style Journal", icon: "📖" },
    { id: "wardrobe", label: "Wardrobe", icon: "👗" },
    { id: "hair", label: "Hairstylist", icon: "💇" },
    { id: "makeup", label: "Beauty Studio", icon: "💄" },
    { id: "tryon", label: "Virtual Try-On", icon: "🪞" },
  ];

  return (
    <header className="dashboard-header">
      <div className="header-brand" onClick={() => setActivePage("dashboard")} style={{ cursor: "pointer" }}>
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
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-btn ${activePage === item.id ? "active-nav" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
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
  );
}

export default Header;
