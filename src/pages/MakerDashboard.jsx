import React, { useState } from "react";
import { useGlobal } from "../context/GlobalState";
import { Printer, Settings, CheckCircle, Package } from "lucide-react";

export default function MakerDashboard() {
  const { user, loginAs, orders, claimOrder, completeOrder, makers, submitTestPrint } = useGlobal();
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [printerType, setPrinterType] = useState("FDM (PLA/PETG)");

  if (!user || user.role !== "maker") {
    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 500, margin: "0 auto" }}>
          <h2 className="plB" style={{ color: "#fff", marginBottom: 16 }}>Become a Print Partner (Maker)</h2>
          <p style={{ color: "#888", marginBottom: 24, fontSize: 14 }}>Join our network of 3D printer owners to print orders and earn money.</p>
          <input 
            className="plInp" 
            placeholder="Your Name / Studio Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            style={{ marginBottom: 16 }}
          />
          <input 
            className="plInp" 
            placeholder="4-Digit PIN" 
            type="password"
            maxLength={4}
            value={pin} 
            onChange={(e) => setPin(e.target.value)} 
            style={{ marginBottom: 16 }}
          />
          <select className="plInp" value={printerType} onChange={e => setPrinterType(e.target.value)} style={{ marginBottom: 16 }}>
            <option>FDM (PLA/PETG)</option>
            <option>Resin (SLA/DLP)</option>
            <option>Both FDM & Resin</option>
          </select>
          <button className="plBtn" style={{ width: "100%", justifyContent: "center", background: "#5BC4FF", color: "#000" }} onClick={() => {
            if(name.trim() && pin.trim().length === 4) loginAs(name, "maker", pin);
            else alert("Please enter your name and a 4-digit PIN.");
          }}>Join / Login as Maker</button>
        </div>
      </div>
    );
  }

  const activeUser = makers.find(m => m.id === user.id) || user;
  const isPending = activeUser.status === "pending";
  const availableOrders = isPending ? [] : orders.filter(o => o.status === "pending");
  const myJobs = orders.filter(o => o.makerId === user.id);
  const [testImg, setTestImg] = useState("");

  return (
    <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1 className="plB" style={{ color: "#fff", fontSize: 28 }}>Maker Dashboard</h1>
          <p style={{ color: "#5BC4FF", fontSize: 14, marginTop: 4 }}>Partner ID: {user.id}</p>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ background: "rgba(255,107,26,0.1)", color: "#FF6B1A", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Earnings: ₹{activeUser.earnings || 0}
          </div>
          <div style={{ background: "rgba(91,196,255,0.1)", color: "#5BC4FF", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Rating: ⭐ {activeUser.rating?.toFixed(1) || "5.0"}
          </div>
          <div style={{ background: "rgba(255,255,255,0.05)", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Active Maker: {activeUser.name} {isPending && "(Pending Approval)"}
          </div>
        </div>
      </div>

      {isPending && (
        <div style={{ background: "rgba(255,184,0,0.1)", border: "1px solid rgba(255,184,0,0.4)", color: "#FFB800", padding: "16px 24px", borderRadius: 12, marginBottom: 32 }}>
          <h3 className="plB" style={{ marginBottom: 8 }}>Your account is pending review</h3>
          <p style={{ fontSize: 14, marginBottom: 16 }}>An administrator needs to approve your printer profile before you can start claiming orders. Please submit a high-quality photo of a calibration print (like a 3D Benchy) to prove your print quality.</p>
          {activeUser.testPrintImage ? (
            <p style={{ color: "#4ade80", fontWeight: "bold" }}>✅ Test print submitted! Awaiting admin review.</p>
          ) : (
            <div style={{ display: "flex", gap: 12, maxWidth: 500 }}>
              <input className="plInp" placeholder="Enter image URL of your test print" value={testImg} onChange={e => setTestImg(e.target.value)} />
              <button className="plBtn" onClick={() => { if(testImg) submitTestPrint(testImg); }}>Submit Proof</button>
            </div>
          )}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, opacity: isPending ? 0.5 : 1, pointerEvents: isPending ? "none" : "auto" }}>
        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <Package size={20} color="#FF6B1A" /> Available Orders
          </h2>
          {availableOrders.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>No new orders right now. Check back later!</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {availableOrders.map(order => (
                <div key={order.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#121212", padding: 16, borderRadius: 8, border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div>
                    <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4 }}>{order.product.name}</h3>
                    <p style={{ color: "#888", fontSize: 12 }}>Order #{order.id.slice(-6)}</p>
                  </div>
                  <button className="plBtn" style={{ padding: "8px 16px", fontSize: 12 }} onClick={() => claimOrder(order.id)}>Claim Job</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <Printer size={20} color="#5BC4FF" /> My Active Jobs
          </h2>
          {myJobs.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>You haven't claimed any jobs yet.</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {myJobs.map(job => (
                <div key={job.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#121212", padding: 16, borderRadius: 8, border: "1px solid rgba(91,196,255,0.15)" }}>
                  <div>
                    <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4 }}>{job.product.name}</h3>
                    <p style={{ color: job.status === "completed" ? "#4ade80" : "#FFB800", fontSize: 12, fontWeight: "bold" }}>
                      Status: {job.status.toUpperCase()}
                    </p>
                  </div>
                  {job.status === "printing" && (
                    <button className="plOut" style={{ borderColor: "#4ade80", color: "#4ade80", padding: "8px 16px", fontSize: 12 }} onClick={() => completeOrder(job.id)}>
                      <CheckCircle size={14} /> Mark Done
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
