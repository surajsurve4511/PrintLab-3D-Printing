import React, { useState } from "react";
import { useGlobal } from "../context/GlobalState";
import { Printer, Settings, CheckCircle, Package, ShieldBan, AlertTriangle, DollarSign } from "lucide-react";

export default function MakerDashboard() {
  const { user, loginAs, logout, orders, claimOrder, markOrderPrinted, makers, submitTestPrint, rejectMaker, reportFailedPrint } = useGlobal();
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [printerType, setPrinterType] = useState("FDM (PLA/PETG)");
  const [loginError, setLoginError] = useState("");
  const [claimErrors, setClaimErrors] = useState({});

  // ── Login Screen ──
  if (!user || user.role !== "maker") {
    const handleLogin = async () => {
      setLoginError("");
      if (!name.trim() || pin.trim().length !== 4) {
        setLoginError("Please enter your name and a 4-digit PIN.");
        return;
      }
      const result = await loginAs(name, "maker", pin, printerType);
      if (!result.success) {
        setLoginError(result.error || "Login failed. Please try again.");
      }
    };

    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 500, margin: "0 auto" }}>
          <h2 className="plB" style={{ color: "#fff", marginBottom: 16 }}>Become a Print Partner (Maker)</h2>
          <p style={{ color: "#888", marginBottom: 24, fontSize: 14 }}>Join our network of 3D printer owners to print orders and earn money.</p>
          {loginError && (
            <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.4)", color: "#ef4444", padding: "10px 14px", borderRadius: 8, marginBottom: 16, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              <AlertTriangle size={16} /> {loginError}
            </div>
          )}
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
          <button
            className="plBtn"
            style={{ width: "100%", justifyContent: "center", background: "#5BC4FF", color: "#000" }}
            onClick={handleLogin}
          >
            Join / Login as Maker
          </button>
        </div>
      </div>
    );
  }

  // ── Derived state (user is always latest from makers array via GlobalState) ──
  const isBanned = user.status === "banned";
  const isPending = user.status === "pending" || user.status === "rejected";
  const isApproved = user.status === "approved";
  const availableOrders = isApproved ? orders.filter(o => o.status === "pending" && o.paymentVerified === true) : [];
  const myJobs = orders.filter(o => o.makerId === user.id);
  const completedJobs = myJobs.filter(j => j.status === "completed");
  const totalEarned = completedJobs.reduce((sum, j) => sum + (j.splits?.maker || 0), 0);

  const handleClaim = async (orderId) => {
    setClaimErrors(prev => ({ ...prev, [orderId]: null }));
    const result = claimOrder(orderId);
    if (!result.success) {
      setClaimErrors(prev => ({ ...prev, [orderId]: result.error || "Could not claim this order." }));
    }
  };

  // ── Banned Screen ──
  if (isBanned) {
    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <ShieldBan size={56} color="#ef4444" style={{ marginBottom: 16 }} />
          <h2 className="plB" style={{ color: "#ef4444", marginBottom: 12 }}>Account Banned</h2>
          <p style={{ color: "#888", fontSize: 14, marginBottom: 8 }}>
            Your maker account <strong style={{ color: "#fff" }}>{user.name}</strong> has been banned by an administrator.
          </p>
          <p style={{ color: "#555", fontSize: 13, marginBottom: 24 }}>
            All pending jobs have been cancelled. Contact the PrintLab admin team for more information or to appeal this decision.
          </p>
          <button className="plBtn" style={{ background: "rgba(255,255,255,0.08)", color: "#888" }} onClick={logout}>
            Log Out
          </button>
        </div>
      </div>
    );
  }

  // ── Rejected Screen ──
  if (user.status === "rejected") {
    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <AlertTriangle size={56} color="#FFB800" style={{ marginBottom: 16 }} />
          <h2 className="plB" style={{ color: "#FFB800", marginBottom: 12 }}>Account Needs Resubmission</h2>
          <p style={{ color: "#888", fontSize: 14, marginBottom: 8 }}>
            Your maker account <strong style={{ color: "#fff" }}>{user.name}</strong> has been rejected.
          </p>
          {user.rejectionReason && (
            <div style={{ background: "rgba(255,184,0,0.08)", border: "1px solid rgba(255,184,0,0.3)", color: "#FFB800", padding: "12px 16px", borderRadius: 8, marginBottom: 16, fontSize: 13, textAlign: "left" }}>
              <strong>Reason:</strong> {user.rejectionReason}
            </div>
          )}
          <p style={{ color: "#555", fontSize: 13, marginBottom: 24 }}>
            Please submit a new test print photo to get your account re-reviewed.
          </p>
          <RejectedTestPrintForm user={user} submitTestPrint={submitTestPrint} />
          <button className="plBtn" style={{ background: "rgba(255,255,255,0.08)", color: "#888", marginTop: 16 }} onClick={logout}>
            Log Out
          </button>
        </div>
      </div>
    );
  }

  // ── Main Dashboard ──
  return (
    <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 className="plB" style={{ color: "#fff", fontSize: 28 }}>Maker Dashboard</h1>
          <p style={{ color: "#5BC4FF", fontSize: 14, marginTop: 4 }}>Partner ID: {user.id}</p>
          <p style={{ color: "#888", fontSize: 12, marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
            <Printer size={13} color="#888" /> {user.printerType || "Not specified"}
          </p>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ background: "rgba(255,107,26,0.1)", color: "#FF6B1A", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Earnings: ₹{user.earnings || 0}
          </div>
          <div style={{ background: "rgba(91,196,255,0.1)", color: "#5BC4FF", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Rating: ⭐ {user.rating?.toFixed(1) || "5.0"}
          </div>
          <div style={{ background: "rgba(255,255,255,0.05)", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Active Maker: {user.name} {isPending && "(Pending Approval)"}
          </div>
        </div>
      </div>

      {/* Pending Approval Banner */}
      {isPending && (
        <PendingBanner user={user} submitTestPrint={submitTestPrint} />
      )}

      {/* Main Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, opacity: isPending ? 0.5 : 1, pointerEvents: isPending ? "none" : "auto" }}>
        {/* Available Orders */}
        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <Package size={20} color="#FF6B1A" /> Available Orders
          </h2>
          {availableOrders.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>No new orders right now. Check back later!</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {availableOrders.map(order => (
                <div key={order.id} style={{ background: "#121212", padding: 16, borderRadius: 8, border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4 }}>{order.product.name}</h3>
                      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                        <p style={{ color: "#888", fontSize: 12 }}>Order #{order.id.slice(-6)}</p>
                        <span style={{ color: "#4ade80", fontSize: 12, fontWeight: "bold" }}>₹{order.product.finalPrice}</span>
                        {order.isRush && (
                          <span style={{ background: "rgba(255,184,0,0.15)", color: "#FFB800", fontSize: 10, padding: "2px 8px", borderRadius: 4, fontWeight: "bold" }}>RUSH</span>
                        )}
                      </div>
                      {order.createdAt && (
                        <p style={{ color: "#555", fontSize: 11, marginTop: 4 }}>Placed: {new Date(order.createdAt).toLocaleDateString()}</p>
                      )}
                    </div>
                    <button className="plBtn" style={{ padding: "8px 16px", fontSize: 12, flexShrink: 0 }} onClick={() => handleClaim(order.id)}>Claim Job</button>
                  </div>
                  {claimErrors[order.id] && (
                    <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", padding: "8px 12px", borderRadius: 6, marginTop: 8, fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
                      <AlertTriangle size={13} /> {claimErrors[order.id]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* My Active Jobs */}
        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <Printer size={20} color="#5BC4FF" /> My Active Jobs
          </h2>
          {myJobs.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>You haven't claimed any jobs yet.</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {myJobs.map(job => (
                <div key={job.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#121212", padding: 16, borderRadius: 8, border: `1px solid ${job.status === "completed" ? "rgba(74,222,128,0.15)" : "rgba(91,196,255,0.15)"}` }}>
                  <div>
                    <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4 }}>{job.product.name}</h3>
                    <p style={{ color: job.status === "completed" ? "#4ade80" : job.status === "cancelled" ? "#ef4444" : job.status === "failed_print" ? "#ef4444" : "#FFB800", fontSize: 12, fontWeight: "bold" }}>
                      Status: {job.status.toUpperCase()}
                    </p>
                    {job.status === "completed" && job.splits?.maker != null && (
                      <p style={{ color: "#FF6B1A", fontSize: 12, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                        <DollarSign size={12} /> Your cut: ₹{job.splits.maker}
                      </p>
                    )}
                  </div>
                  {job.status === "printing" && (
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="plOut" style={{ borderColor: "#4ade80", color: "#4ade80", padding: "8px 16px", fontSize: 12 }} onClick={() => markOrderPrinted(job.id)}>
                        <CheckCircle size={14} /> Mark Printed
                      </button>
                      <button className="plOut" style={{ borderColor: "transparent", color: "#ef4444", padding: "8px 16px", fontSize: 12 }} onClick={() => reportFailedPrint(job.id)}>
                        ⚠️ Report Failure
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Earnings Summary */}
          {completedJobs.length > 0 && (
            <div style={{ marginTop: 20, padding: "12px 16px", background: "rgba(255,107,26,0.06)", borderRadius: 8, border: "1px solid rgba(255,107,26,0.15)" }}>
              <p style={{ color: "#FF6B1A", fontSize: 13, fontWeight: "bold", display: "flex", alignItems: "center", gap: 6 }}>
                <DollarSign size={14} /> Total earned from {completedJobs.length} completed job{completedJobs.length !== 1 ? "s" : ""}: ₹{totalEarned}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Pending Approval Banner (separated to allow its own state) ──
function PendingBanner({ user, submitTestPrint }) {
  const [testImg, setTestImg] = useState("");

  return (
    <div style={{ background: "rgba(255,184,0,0.1)", border: "1px solid rgba(255,184,0,0.4)", color: "#FFB800", padding: "16px 24px", borderRadius: 12, marginBottom: 32 }}>
      <h3 className="plB" style={{ marginBottom: 8 }}>Your account is pending review</h3>
      <p style={{ fontSize: 14, marginBottom: 16 }}>An administrator needs to approve your printer profile before you can start claiming orders. Please submit a high-quality photo of a calibration print (like a 3D Benchy) to prove your print quality.</p>
      {user.testPrintImage ? (
        <p style={{ color: "#4ade80", fontWeight: "bold" }}>✅ Test print submitted! Awaiting admin review.</p>
      ) : (
        <div style={{ display: "flex", gap: 12, maxWidth: 500 }}>
          <input className="plInp" placeholder="Enter image URL of your test print" value={testImg} onChange={e => setTestImg(e.target.value)} />
          <button className="plBtn" onClick={() => { if (testImg) submitTestPrint(testImg); }}>Submit Proof</button>
        </div>
      )}
    </div>
  );
}

// ── Rejected Test Print Re-submit Form ──
function RejectedTestPrintForm({ user, submitTestPrint }) {
  const [testImg, setTestImg] = useState("");

  return (
    <div style={{ display: "flex", gap: 12, maxWidth: 400, margin: "0 auto" }}>
      <input className="plInp" placeholder="Enter new test print image URL" value={testImg} onChange={e => setTestImg(e.target.value)} />
      <button className="plBtn" style={{ background: "#FFB800", color: "#000", flexShrink: 0 }} onClick={() => { if (testImg) { submitTestPrint(testImg); } }}>Re-Submit</button>
    </div>
  );
}
