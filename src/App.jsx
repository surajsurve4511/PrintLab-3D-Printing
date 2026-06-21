import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { GlobalProvider, useGlobal } from "./context/GlobalState";
import Home from "../printlab-pune.jsx";
import SellerDashboard from "./pages/SellerDashboard";
import MakerDashboard from "./pages/MakerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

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
        <Link to="/admin" className="plNL" style={{ color: "#555" }}>Admin</Link>
        {user ? (
          <button className="plGhost" onClick={logout}>Logout ({user.name})</button>
        ) : null}
      </div>
    </nav>
  );
};

export default function AppWrapper() {
  return (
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
            </Routes>
          </div>
        </div>
      </Router>
    </GlobalProvider>
  );
}
