import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { GlobalProvider, useGlobal } from "./context/GlobalState";
import Home from "../printlab-pune.jsx";
import SellerDashboard from "./pages/SellerDashboard";
import MakerDashboard from "./pages/MakerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// Error Boundary to prevent white-screen crashes
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("PrintLab Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "100vh", background: "#0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
          <div style={{ background: "#141414", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 16, padding: "48px 40px", maxWidth: 500, textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
            <h2 style={{ color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: 22, marginBottom: 12 }}>Something went wrong</h2>
            <p style={{ color: "#888", fontFamily: "'Outfit', sans-serif", fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
              An unexpected error occurred. Try refreshing the page.
            </p>
            <button
              onClick={() => { this.setState({ hasError: false, error: null }); window.location.href = "/"; }}
              style={{ background: "#FF6B1A", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 8, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer" }}
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// 404 Page
const NotFound = () => (
  <div style={{ minHeight: "calc(100vh - 68px)", background: "#0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 80, marginBottom: 16, fontFamily: "'Barlow Condensed', sans-serif", color: "#FF6B1A", fontWeight: 800 }}>404</div>
      <h2 style={{ color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: 22, marginBottom: 12 }}>Page Not Found</h2>
      <p style={{ color: "#888", fontFamily: "'Outfit', sans-serif", fontSize: 14, marginBottom: 24 }}>
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        style={{ background: "#FF6B1A", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 8, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, textDecoration: "none", display: "inline-block" }}
      >
        Back to Home
      </Link>
    </div>
  </div>
);

const Navigation = () => {
  const { user, logout } = useGlobal();

  return (
    <nav className="plNav" style={{ position: "fixed", top: 0, width: "100%", zIndex: 1000, background: "rgba(10,10,10,0.84)", backdropFilter: "blur(18px)", borderBottom: "1px solid rgba(255,107,26,0.12)", padding: "0 6%", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 32, height: 32, background: "#FF6B1A", borderRadius: 8, display: "grid", placeItems: "center" }}>
          <b style={{ color: "#000", fontFamily: "'Outfit', sans-serif", fontSize: 18 }}>P</b>
        </div>
        <span className="plD" style={{ color: "#fff", fontSize: 16 }}>PRINTLAB PUNE</span>
      </Link>
      <div className="plNavLinks" style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Link to="/" className="plNL">Marketplace</Link>
        <Link to="/seller" className="plNL">Sell on PrintLab</Link>
        <Link to="/maker" className="plNL">Print for Us</Link>
        {/* Admin link only visible to admin users */}
        {user?.role === "admin" && (
          <Link to="/admin" className="plNL" style={{ color: "#FF6B1A" }}>Admin</Link>
        )}
        {user ? (
          <button className="plGhost" onClick={logout}>Logout ({user.name})</button>
        ) : null}
      </div>
    </nav>
  );
};

export default function AppWrapper() {
  return (
    <ErrorBoundary>
      <GlobalProvider>
        <Router>
          <div style={{ background: "#0A0A0A", minHeight: "100vh" }}>
            <Navigation />
            <div style={{ paddingTop: 68 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/seller" element={<SellerDashboard />} />
                <Route path="/maker" element={<MakerDashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
        </Router>
      </GlobalProvider>
    </ErrorBoundary>
  );
}
