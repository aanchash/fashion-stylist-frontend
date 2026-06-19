import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [userSession, setUserSession] = useState(null);

  const handleLoginSuccess = (email) => {
    setUserSession({ email });
  };

  const handleLogout = () => {
    setUserSession(null);
  };

  return userSession ? (
    <Dashboard email={userSession.email} onLogout={handleLogout} />
  ) : (
    <Login onLoginSuccess={handleLoginSuccess} />
  );
}

export default App;
