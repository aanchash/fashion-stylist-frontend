import { useState } from "react";
import "./Login.css";
import { auth, db } from "../firebase/config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import {
  doc,
  setDoc
} from "firebase/firestore";

function Login({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      setError("");

      if (isLogin) {
        const userCredential =
          await signInWithEmailAndPassword(
            auth,
            email,
            password
          );

        onLoginSuccess(userCredential.user.email);
      } else {
        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            email,
            password
          );

        await setDoc(
          doc(db, "users", userCredential.user.uid),
          {
            name,
            email,
            createdAt: new Date().toISOString()
          }
        );

        onLoginSuccess(userCredential.user.email);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      setError("");
      const provider = new GoogleAuthProvider();

      const result = await signInWithPopup(
        auth,
        provider
      );

      await setDoc(
        doc(db, "users", result.user.uid),
        {
          name: result.user.displayName,
          email: result.user.email
        },
        { merge: true }
      );

      onLoginSuccess(result.user.email);

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-overlay" />
      
      <div className="login-card">
        <header className="login-header">
          <h1 className="login-title">Fashion Stylist AI</h1>
          <p className="login-subtitle">
            {isLogin 
              ? "Your Personal AI Fashion Assistant" 
              : "Create an account to start styling"}
          </p>
        </header>

        {error && <div className="error-banner" role="alert">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="full-name" className="form-label">Full Name</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="full-name"
                  name="name"
                  placeholder="e.g. Jane Doe"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autocomplete="name"
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                placeholder="name@domain.com"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autocomplete="username"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <label htmlFor={isLogin ? "current-password" : "new-password"} className="form-label">
                Password
              </label>
              {isLogin && (
                <a href="#forgot" className="forgot-password-link" onClick={(e) => {
                  e.preventDefault();
                  alert("Password reset simulated.");
                }}>
                  Forgot password?
                </a>
              )}
            </div>
            
            <div className="input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id={isLogin ? "current-password" : "new-password"}
                name="password"
                placeholder={isLogin ? "Enter your password" : "Create a strong password"}
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autocomplete={isLogin ? "current-password" : "new-password"}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  /* Eye Off Icon */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  /* Eye Icon */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={isLoading}>
            {isLoading ? (
              <span className="spinner" />
            ) : isLogin ? (
              "Sign In"
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="divider">or</div>

        <button type="button" className="google-btn" onClick={handleGoogleLogin} disabled={isLoading}>
          {/* Google Icon */}
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.48 14.98 1 12 1 7.35 1 3.39 3.65 1.5 7.5l3.78 2.93c.89-2.67 3.39-4.39 6.72-4.39z"/>
            <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.35H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.73 2.89c2.18-2.01 3.7-4.99 3.7-8.63z"/>
            <path fill="#FBBC05" d="M5.28 14.57c-.24-.71-.38-1.47-.38-2.57s.14-1.86.38-2.57L1.5 6.5C.54 8.42 0 10.58 0 13s.54 4.58 1.5 6.5l3.78-2.93z"/>
            <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.73-2.89c-1.03.69-2.35 1.1-4.23 1.1-3.33 0-5.83-1.72-6.72-4.39L1.5 16.84C3.39 20.35 7.35 23 12 23z"/>
          </svg>
          Continue with Google
        </button>

        <p className="switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button 
            type="button" 
            className="switch-btn" 
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
