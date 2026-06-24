import React, { useState } from "react";
import { useGlobal } from "../context/GlobalState";
import { ShieldCheck, UserCheck, CheckCircle } from "lucide-react";

export default function AdminDashboard() {
  const { user, loginAs, makers, orders, approveMaker } = useGlobal();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  if (!user || user.role !== "admin") {
    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 500, margin: "0 auto" }}>
          <h2 className="plB" style={{ color: "#fff", marginBottom: 16 }}>Admin Login</h2>
          <p style={{ color: "#888", marginBottom: 24, fontSize: 14 }}>Enter the admin password to access the platform management dashboard.</p>
          <input 
            type="password"
            className="plInp" 
            placeholder="Admin Password" 
            value={password} 
            onChange={(e) => { setPassword(e.target.value); setError(false); }} 
            style={{ marginBottom: 16, borderColor: error ? "#ef4444" : "rgba(255,107,26,0.22)" }}
          />
          {error && <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 16 }}>Incorrect password.</p>}
          <button className="plBtn" style={{ width: "100%", justifyContent: "center" }} onClick={() => {
            if (password === "printlab2024") {
              loginAs("Administrator", "admin");
            } else {
              setError(true);
            }
          }}>Login to Admin Dashboard</button>
        </div>
      </div>
    );
  }

  const pendingMakers = makers.filter(m => m.status === "pending");
  const approvedMakers = makers.filter(m => m.status === "approved");

  // Calculate platform revenue
  const totalRevenue = orders.reduce((acc, order) => {
    if (order.status === "completed" && order.splits?.platform) {
      return acc + order.splits.platform;
    }
    return acc;
  }, 0);

  return (
    <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1 className="plB" style={{ color: "#fff", fontSize: 28 }}>Admin Dashboard</h1>
          <p style={{ color: "#888", fontSize: 14, marginTop: 4 }}>Platform Management & Approvals</p>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ background: "rgba(91,196,255,0.1)", color: "#5BC4FF", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold", display: "flex", alignItems: "center", gap: 8 }}>
            💰 Total Revenue: ₹{totalRevenue}
          </div>
          <div style={{ background: "rgba(255,255,255,0.05)", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold", display: "flex", alignItems: "center", gap: 8 }}>
            <ShieldCheck size={18} color="#4ade80" /> Logged in as Admin
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <UserCheck size={20} color="#FFB800" /> Pending Maker Approvals
          </h2>
          {pendingMakers.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>No pending approvals.</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {pendingMakers.map(maker => (
                <div key={maker.id} style={{ display: "flex", flexDirection: "column", gap: 12, background: "#121212", padding: 16, borderRadius: 8, border: "1px solid rgba(255,184,0,0.2)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4 }}>{maker.name}</h3>
                      <p style={{ color: "#888", fontSize: 12 }}>ID: {maker.id}</p>
                    </div>
                    <button className="plBtn" style={{ padding: "8px 16px", fontSize: 12, background: "#4ade80", color: "#000" }} onClick={() => approveMaker(maker.id)}>
                      <CheckCircle size={14} /> Approve
                    </button>
                  </div>
                  {maker.testPrintImage ? (
                    <div>
                      <p style={{ fontSize: 12, color: "#aaa", marginBottom: 8 }}>Submitted Test Print Proof:</p>
                      <img src={maker.testPrintImage} alt="Test Print" style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8 }} />
                    </div>
                  ) : (
                    <p style={{ fontSize: 12, color: "#ef4444" }}>Waiting for maker to submit test print proof.</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <ShieldCheck size={20} color="#5BC4FF" /> Approved Makers
          </h2>
          {approvedMakers.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>No approved makers yet.</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {approvedMakers.map(maker => (
                <div key={maker.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#121212", padding: 16, borderRadius: 8, border: "1px solid rgba(91,196,255,0.15)" }}>
                  <div>
                    <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4 }}>{maker.name}</h3>
                    <p style={{ color: "#4ade80", fontSize: 12, fontWeight: "bold" }}>Active Partner</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
