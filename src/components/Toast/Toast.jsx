import React from "react";

function Toast({ message, type = "success" }) {
  if (!message) return null;

  return (
    <div className={`toast-notification toast-${type}`} role="status">
      <span className="toast-text">{message}</span>
    </div>
  );
}

export default Toast;
