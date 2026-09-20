import React, { useState, useRef } from "react";
import { useGlobal } from "../context/GlobalState";
import { ShieldCheck, UserCheck, CheckCircle, Trash2, Ban, Banknote, ListOrdered, Box, Activity, XCircle, Download, Upload, Star, ShieldOff, Database, Clock, RotateCcw, Undo2 } from "lucide-react";

export default function AdminDashboard() {
  const {
    user, loginAs, logout,
    makers, sellers, orders, marketplaceProducts, payouts, subscriptions,
    approveMaker, removeProduct, banUser, unbanUser, markPaid,
    placeOrder, cancelOrder, updateOrderStatus, verifyPayment, rateMaker,
    renewSubscription, exportData, importData,
    approveProduct, rejectProduct, unclaimOrder, rejectMaker, markRefunded, refunds,
  } = useGlobal();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  // Orders State
  const [orderProductName, setOrderProductName] = useState("");
  const [orderPrice, setOrderPrice] = useState("");
  const [orderSellerId, setOrderSellerId] = useState("");
  const [orderIsRush, setOrderIsRush] = useState(false);
  const [dispatchMsg, setDispatchMsg] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerAddress, setBuyerAddress] = useState("");

  // Import ref
  const importRef = useRef(null);

  const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || "printlab2024";

  if (!user || user.role !== "admin") {
    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 500, margin: "0 auto" }}>
          <h2 className="plB" style={{ color: "#fff", marginBottom: 16 }}>Admin Login</h2>
          <p style={{ color: "#888", marginBottom: 24, fontSize: 14, fontFamily: "'Outfit', sans-serif" }}>Enter the admin password to access the platform management dashboard.</p>
          <input
            type="password"
            className="plInp"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            style={{ marginBottom: 16, borderColor: error ? "#ef4444" : "rgba(255,107,26,0.22)" }}
          />
          {error && <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 16, fontFamily: "'Outfit', sans-serif" }}>{error}</p>}
          <button className="plBtn" style={{ width: "100%", justifyContent: "center" }} onClick={handleLogin}>Login to Admin Dashboard</button>
        </div>
      </div>
    );
  }

  async function handleLogin() {
    if (password === ADMIN_PASS) {
      await loginAs("Administrator", "admin");
      setError("");
    } else {
      setError("Incorrect password.");
    }
  }

  // Derived metrics
  const activeMakers = makers.filter(m => m.status !== "banned");
  const pendingMakers = makers.filter(m => m.status === "pending");
  const bannedMakers = makers.filter(m => m.status === "banned");
  const activeSellers = sellers.filter(s => s.status !== "banned");
  const bannedSellers = sellers.filter(s => s.status === "banned");
  const completedOrders = orders.filter(o => o.status === "completed");
  const pendingOrders = orders.filter(o => o.status === "pending");
  const totalRevenue = completedOrders.reduce((acc, o) => acc + (o.splits?.platform || 0), 0);
  const subscriptionRevenue = (subscriptions || []).reduce((acc, s) => acc + (s.amount || 0), 0);
  const totalPayoutPending = [...makers, ...sellers].reduce((acc, u) => acc + (u.earnings || 0), 0);
  const totalPaidOut = payouts.reduce((acc, p) => acc + (p.amount || 0), 0);

  const formatDate = (iso) => {
    if (!iso) return "-";
    try { return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
    catch { return "-"; }
  };

  const statusColor = (status) => {
    const map = { completed: "#4ade80", pending: "#FFB800", printing: "#5BC4FF", printed: "#FF6B1A", shipped: "#a78bfa", delivered: "#34d399", cancelled: "#ef4444", quality_check: "#c084fc", failed_print: "#f87171", returned: "#fb923c" };
    return map[status] || "#888";
  };

  const handleDispatch = () => {
    if (!orderProductName || !orderPrice) {
      setDispatchMsg("Please enter product name and price.");
      return;
    }
    const price = parseFloat(orderPrice);
    if (isNaN(price) || price <= 0) {
      setDispatchMsg("Price must be a positive number.");
      return;
    }
    const result = placeOrder(
      { name: orderProductName, title: orderProductName, price, sellerId: orderSellerId || null },
      orderIsRush,
      undefined,
      { name: buyerName, phone: buyerPhone, address: buyerAddress }
    );
    if (result?.success) {
      setOrderProductName("");
      setOrderPrice("");
      setOrderSellerId("");
      setOrderIsRush(false);
      setBuyerName("");
      setBuyerPhone("");
      setBuyerAddress("");
      setDispatchMsg(`Order ${result.orderId} dispatched successfully!`);
    } else {
      setDispatchMsg(`Failed: ${result?.error || "Unknown error"}`);
    }
    setTimeout(() => setDispatchMsg(""), 4000);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = importData(ev.target.result);
      if (result.success) {
        alert("Data restored successfully! Page will reload.");
        window.location.reload();
      } else {
        alert(`Import failed: ${result.error}`);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Activity },
    { id: "orders", label: "Orders Ledger", icon: ListOrdered },
    { id: "users", label: "Makers & Sellers", icon: UserCheck },
    { id: "catalog", label: "Product Catalog", icon: Box },
    { id: "payouts", label: "Payouts & Backup", icon: Database },
  ];

  const renderTabs = () => (
    <div style={{ display: "flex", gap: 12, marginBottom: 32, borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 16, flexWrap: "wrap" }}>
      {tabs.map(t => (
        <button
          key={t.id}
          className="plGhost"
          onClick={() => setActiveTab(t.id)}
          style={{
            background: activeTab === t.id ? "rgba(255,107,26,0.15)" : "transparent",
            color: activeTab === t.id ? "#FF6B1A" : "#888",
            border: activeTab === t.id ? "1px solid rgba(255,107,26,0.4)" : "1px solid transparent",
            display: "flex", alignItems: "center", gap: 8
          }}
        >
          <t.icon size={16} /> {t.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 className="plB" style={{ color: "#fff", fontSize: 28 }}>Backend ERP</h1>
          <p style={{ color: "#888", fontSize: 14, marginTop: 4, fontFamily: "'Outfit', sans-serif" }}>Platform Management & Automated Ledger</p>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ background: "rgba(91,196,255,0.1)", color: "#5BC4FF", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold", display: "flex", alignItems: "center", gap: 8, fontFamily: "'Outfit', sans-serif" }}>
            💰 Platform Revenue: ₹{(totalRevenue + subscriptionRevenue).toLocaleString("en-IN")}
          </div>
          <div style={{ background: "rgba(255,255,255,0.05)", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold", display: "flex", alignItems: "center", gap: 8, fontFamily: "'Outfit', sans-serif" }}>
            <ShieldCheck size={18} color="#4ade80" /> Admin
          </div>
          <button className="plGhost" onClick={logout} style={{ color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }}>Logout</button>
        </div>
      </div>

      {renderTabs()}

      {/* ===== OVERVIEW TAB ===== */}
      {activeTab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
              <UserCheck size={20} color="#FFB800" /> Pending Maker Approvals ({pendingMakers.length})
            </h2>
            {pendingMakers.length === 0 ? (
              <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32, fontFamily: "'Outfit', sans-serif" }}>No pending approvals.</p>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {pendingMakers.map(maker => (
                  <div key={maker.id} style={{ display: "flex", flexDirection: "column", gap: 12, background: "#121212", padding: 16, borderRadius: 8, border: "1px solid rgba(255,184,0,0.2)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4, fontFamily: "'Outfit', sans-serif" }}>{maker.name}</h3>
                        <p style={{ color: "#888", fontSize: 12, fontFamily: "'Outfit', sans-serif" }}>ID: {maker.id} {maker.printerType && `| Printer: ${maker.printerType}`}</p>
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button className="plBtn" style={{ padding: "8px 16px", fontSize: 12, background: "#4ade80", color: "#000" }} onClick={() => approveMaker(maker.id)}>
                          <CheckCircle size={14} /> Approve
                        </button>
                        <button className="plGhost" style={{ padding: "8px 16px", fontSize: 12, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => rejectMaker(maker.id)}>
                          <XCircle size={14} /> Reject
                        </button>
                      </div>
                    </div>
                    {maker.testPrintImage ? (
                      <div>
                        <p style={{ fontSize: 12, color: "#aaa", marginBottom: 8, fontFamily: "'Outfit', sans-serif" }}>Submitted Test Print Proof:</p>
                        <img src={maker.testPrintImage} alt="Test Print" style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8 }} />
                      </div>
                    ) : (
                      <p style={{ fontSize: 12, color: "#ef4444", fontFamily: "'Outfit', sans-serif" }}>Waiting for maker to submit test print proof.</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>System Metrics</h2>
            <div style={{ display: "grid", gap: 16 }}>
              {[
                { label: "Total Orders", value: orders.length, color: "#fff" },
                { label: "Pending Orders", value: pendingOrders.length, color: "#FFB800" },
                { label: "Completed Orders", value: completedOrders.length, color: "#4ade80" },
                { label: "Pending Payouts (Owed)", value: `₹${totalPayoutPending.toLocaleString("en-IN")}`, color: "#ef4444" },
                { label: "Total Paid Out", value: `₹${totalPaidOut.toLocaleString("en-IN")}`, color: "#5BC4FF" },
                { label: "Active Seller Products", value: marketplaceProducts.length, color: "#5BC4FF" },
              ].map(m => (
                <div key={m.label} style={{ background: "#121212", padding: 16, borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <p style={{ color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: 1, fontFamily: "'Outfit', sans-serif" }}>{m.label}</p>
                  <p className="plS" style={{ color: m.color, fontSize: 24, fontWeight: 800 }}>{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== ORDERS TAB ===== */}
      {activeTab === "orders" && (
        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>Orders Ledger</h2>

          {/* Dispatch New Order */}
          <div style={{ background: "#121212", padding: 20, borderRadius: 8, marginBottom: 24, border: "1px solid rgba(255,255,255,0.1)" }}>
            <h3 style={{ color: "#fff", marginBottom: 16, fontFamily: "'Outfit', sans-serif" }}>Dispatch New Order</h3>
            <p style={{ color: "#888", fontSize: 12, marginBottom: 16, fontFamily: "'Outfit', sans-serif" }}>Use this to dispatch an order to Makers after payment is verified via WhatsApp.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
              <input className="plInp" placeholder="Product Name" value={orderProductName} onChange={e => setOrderProductName(e.target.value)} style={{ flex: 1, minWidth: 200 }} />
              <input className="plInp" placeholder="Price (₹)" type="number" min="1" value={orderPrice} onChange={e => setOrderPrice(e.target.value)} style={{ width: 120 }} />
              <select className="plInp" value={orderSellerId} onChange={e => setOrderSellerId(e.target.value)} style={{ width: 200 }}>
                <option value="">Official PrintLab Product</option>
                {activeSellers.map(s => <option key={s.id} value={s.id}>{s.name} (Seller)</option>)}
              </select>
              <label style={{ display: "flex", alignItems: "center", gap: 8, color: "#fff", cursor: "pointer", fontFamily: "'Outfit', sans-serif" }}>
                <input type="checkbox" checked={orderIsRush} onChange={e => setOrderIsRush(e.target.checked)} />
                🚀 Rush
              </label>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
              <input className="plInp" placeholder="Buyer Name" value={buyerName} onChange={e => setBuyerName(e.target.value)} style={{ flex: 1, minWidth: 180 }} />
              <input className="plInp" placeholder="Buyer Phone" value={buyerPhone} onChange={e => setBuyerPhone(e.target.value)} style={{ width: 160 }} />
              <input className="plInp" placeholder="Buyer Address" value={buyerAddress} onChange={e => setBuyerAddress(e.target.value)} style={{ flex: 2, minWidth: 250 }} />
            </div>
            {dispatchMsg && (
              <p style={{ color: dispatchMsg.includes("success") ? "#4ade80" : "#ef4444", fontSize: 13, marginBottom: 12, fontFamily: "'Outfit', sans-serif" }}>{dispatchMsg}</p>
            )}
            <button className="plBtn" style={{ background: "#5BC4FF", color: "#000" }} onClick={handleDispatch}>Dispatch to Makers</button>
          </div>

          {/* Orders Table */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", color: "#EDEDED", fontSize: 14, fontFamily: "'Outfit', sans-serif" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #333", textAlign: "left", color: "#888" }}>
                  <th style={{ padding: "12px 8px" }}>ID</th>
                  <th style={{ padding: "12px 8px" }}>Product</th>
                  <th style={{ padding: "12px 8px" }}>Status</th>
                  <th style={{ padding: "12px 8px" }}>Maker</th>
                  <th style={{ padding: "12px 8px" }}>Buyer</th>
                  <th style={{ padding: "12px 8px" }}>Platform</th>
                  <th style={{ padding: "12px 8px" }}>Maker Cut</th>
                  <th style={{ padding: "12px 8px" }}>Seller Cut</th>
                  <th style={{ padding: "12px 8px" }}>Date</th>
                  <th style={{ padding: "12px 8px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr><td colSpan="10" style={{ padding: 32, textAlign: "center", color: "#555" }}>No orders yet.</td></tr>
                ) : [...orders].reverse().map(o => (
                  <tr key={o.id} style={{ borderBottom: "1px solid #222" }}>
                    <td style={{ padding: "12px 8px", color: "#888", fontSize: 11 }}>
                      {o.id}
                      {o.paymentId && <div style={{ color: "#5BC4FF", fontSize: 10, marginTop: 4 }}>💳 {o.paymentId.substring(0, 16)}</div>}
                      {o.paymentVerified && <div style={{ color: "#4ade80", fontSize: 10 }}>✅ Verified</div>}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      {o.product?.name} {o.isRush && "🚀"}
                      <div style={{ color: "#888", fontSize: 11 }}>₹{o.product?.finalPrice || o.product?.originalPrice || "-"}</div>
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <span style={{
                        background: `${statusColor(o.status)}18`,
                        color: statusColor(o.status),
                        padding: "4px 8px", borderRadius: 4, fontSize: 11, fontWeight: "bold", textTransform: "uppercase"
                      }}>{o.status}</span>
                    </td>
                    <td style={{ padding: "12px 8px", fontSize: 12 }}>{makers.find(m => m.id === o.makerId)?.name || "-"}</td>
                    <td style={{ padding: "12px 8px", fontSize: 11 }}>
                      {o.buyerInfo?.name || "-"}
                      {o.buyerInfo?.phone && <div style={{ color: "#888" }}>{o.buyerInfo.phone}</div>}
                      {o.buyerInfo?.address && <div style={{ color: "#5BC4FF", fontSize: 10, marginTop: 2 }} title={o.buyerInfo.address}>📍 {o.buyerInfo.address.length > 40 ? o.buyerInfo.address.substring(0, 40) + "…" : o.buyerInfo.address}</div>}
                    </td>
                    <td style={{ padding: "12px 8px", color: "#4ade80" }}>₹{o.splits?.platform || 0}</td>
                    <td style={{ padding: "12px 8px", color: "#5BC4FF" }}>₹{o.splits?.maker || 0}</td>
                    <td style={{ padding: "12px 8px", color: "#FFB800" }}>₹{o.splits?.seller || 0}</td>
                    <td style={{ padding: "12px 8px", fontSize: 11, color: "#888" }}>{formatDate(o.createdAt)}</td>
                    <td style={{ padding: "12px 8px" }}>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {!o.paymentVerified && o.paymentId && (
                          <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#4ade80", borderColor: "rgba(74,222,128,0.3)" }} onClick={() => verifyPayment(o.id)}>
                            Verify
                          </button>
                        )}
                        {o.status === "printing" && (
                          <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#FFB800", borderColor: "rgba(255,184,0,0.3)" }} onClick={() => unclaimOrder(o.id)}>
                            Unclaim
                          </button>
                        )}
                        {o.status === "printed" && (
                          <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#c084fc", borderColor: "rgba(192,132,252,0.3)" }} onClick={() => updateOrderStatus(o.id, "quality_check")}>
                            QC Check
                          </button>
                        )}
                        {o.status === "quality_check" && (
                          <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#a78bfa", borderColor: "rgba(167,139,250,0.3)" }} onClick={() => updateOrderStatus(o.id, "shipped")}>
                            Ship
                          </button>
                        )}
                        {o.status === "shipped" && (
                          <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#34d399", borderColor: "rgba(52,211,153,0.3)" }} onClick={() => updateOrderStatus(o.id, "delivered")}>
                            Deliver
                          </button>
                        )}
                        {o.status === "failed_print" && (
                          <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#FFB800", borderColor: "rgba(255,184,0,0.3)" }} onClick={() => updateOrderStatus(o.id, "pending")}>
                            <RotateCcw size={12} style={{ marginRight: 4 }} /> Re-queue
                          </button>
                        )}
                        {o.status === "delivered" && (
                          <>
                            <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#4ade80", borderColor: "rgba(74,222,128,0.3)" }} onClick={() => updateOrderStatus(o.id, "completed")}>
                              Complete
                            </button>
                            <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => updateOrderStatus(o.id, "returned")}>
                              <Undo2 size={12} style={{ marginRight: 4 }} /> Return
                            </button>
                          </>
                        )}
                        {o.status === "returned" && (
                          <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => cancelOrder(o.id, "Cancelled after return")}>
                            Cancel
                          </button>
                        )}
                        {o.status !== "completed" && o.status !== "cancelled" && o.status !== "delivered" && o.status !== "returned" && (
                          <button className="plGhost" style={{ padding: "4px 8px", fontSize: 10, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => cancelOrder(o.id, "Cancelled by admin")}>
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===== USERS TAB ===== */}
      {activeTab === "users" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {/* Makers */}
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>Manage Makers ({makers.length})</h2>
            {makers.length === 0 ? (
              <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32, fontFamily: "'Outfit', sans-serif" }}>No makers registered.</p>
            ) : makers.map(u => (
              <div key={u.id} style={{
                background: "#121212", padding: 16, borderRadius: 8, marginBottom: 12,
                borderLeft: u.status === "banned" ? "4px solid #ef4444" : u.status === "pending" ? "4px solid #FFB800" : "4px solid #4ade80",
                opacity: u.status === "banned" ? 0.6 : 1,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <h3 style={{ color: "#fff", fontSize: 16, fontFamily: "'Outfit', sans-serif" }}>
                      {u.name} {u.status === "banned" && <span style={{ color: "#ef4444", fontSize: 12 }}>(BANNED)</span>}
                    </h3>
                    <p style={{ color: "#888", fontSize: 12, fontFamily: "'Outfit', sans-serif" }}>
                      ID: {u.id} | Status: {u.status} {u.printerType && `| ${u.printerType}`}
                    </p>
                    <p style={{ color: "#888", fontSize: 11, fontFamily: "'Outfit', sans-serif" }}>Joined: {formatDate(u.createdAt)}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ color: "#ef4444", fontWeight: "bold", fontSize: 14, fontFamily: "'Outfit', sans-serif" }}>Owed: ₹{u.earnings || 0}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                      <Star size={12} color="#FFB800" fill="#FFB800" />
                      <RatingInput value={u.rating} onChange={(val) => rateMaker(u.id, val)} />
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {u.status === "pending" && (
                    <button className="plBtn" style={{ padding: "6px 12px", fontSize: 12, background: "#4ade80", color: "#000" }} onClick={() => approveMaker(u.id)}>
                      <CheckCircle size={14} /> Approve
                    </button>
                  )}
                  {u.earnings > 0 && (
                    <button className="plBtn" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => markPaid(u.id, "maker")}>
                      <Banknote size={14} style={{ marginRight: 4 }} /> Mark Paid ₹{u.earnings}
                    </button>
                  )}
                  {u.status !== "banned" ? (
                    <button className="plGhost" style={{ padding: "6px 12px", fontSize: 12, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => { if (window.confirm(`Ban ${u.name}?`)) banUser(u.id, "maker"); }}>
                      <Ban size={14} style={{ marginRight: 4 }} /> Ban
                    </button>
                  ) : (
                    <button className="plGhost" style={{ padding: "6px 12px", fontSize: 12, color: "#4ade80", borderColor: "rgba(74,222,128,0.3)" }} onClick={() => unbanUser(u.id, "maker")}>
                      <ShieldOff size={14} style={{ marginRight: 4 }} /> Unban
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Sellers */}
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>Manage Sellers ({sellers.length})</h2>
            {sellers.length === 0 ? (
              <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32, fontFamily: "'Outfit', sans-serif" }}>No sellers registered.</p>
            ) : sellers.map(u => {
              const isExpired = u.subscriptionEnd ? Date.now() > u.subscriptionEnd : false;
              const daysLeft = u.subscriptionEnd ? Math.ceil((u.subscriptionEnd - Date.now()) / (1000 * 60 * 60 * 24)) : 0;
              return (
                <div key={u.id} style={{
                  background: "#121212", padding: 16, borderRadius: 8, marginBottom: 12,
                  borderLeft: u.status === "banned" ? "4px solid #ef4444" : "4px solid #5BC4FF",
                  opacity: u.status === "banned" ? 0.6 : 1,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                    <div>
                      <h3 style={{ color: "#fff", fontSize: 16, fontFamily: "'Outfit', sans-serif" }}>
                        {u.name} {u.status === "banned" && <span style={{ color: "#ef4444", fontSize: 12 }}>(BANNED)</span>}
                      </h3>
                      <p style={{ color: "#888", fontSize: 12, fontFamily: "'Outfit', sans-serif" }}>ID: {u.id}</p>
                      {u.status !== "banned" && (
                        <p style={{ color: isExpired ? "#ef4444" : "#4ade80", fontSize: 12, marginTop: 4, fontFamily: "'Outfit', sans-serif" }}>
                          Plan: {isExpired ? "Expired" : `${daysLeft} Days Left`}
                        </p>
                      )}
                      <p style={{ color: "#888", fontSize: 11, fontFamily: "'Outfit', sans-serif" }}>Joined: {formatDate(u.createdAt)}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ color: "#ef4444", fontWeight: "bold", fontSize: 14, fontFamily: "'Outfit', sans-serif" }}>Owed: ₹{u.earnings || 0}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {u.earnings > 0 && (
                      <button className="plBtn" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => markPaid(u.id, "seller")}>
                        <Banknote size={14} style={{ marginRight: 4 }} /> Mark Paid ₹{u.earnings}
                      </button>
                    )}
                    {u.status !== "banned" ? (
                      <>
                        <button className="plGhost" style={{ padding: "6px 12px", fontSize: 12, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => { if (window.confirm(`Ban ${u.name}?`)) banUser(u.id, "seller"); }}>
                          <Ban size={14} style={{ marginRight: 4 }} /> Ban
                        </button>
                        <button className="plGhost" style={{ padding: "6px 12px", fontSize: 12, color: "#4ade80", borderColor: "rgba(74,222,128,0.3)" }} onClick={() => renewSubscription(u.id)}>
                          <CheckCircle size={14} style={{ marginRight: 4 }} /> Renew +30 Days
                        </button>
                      </>
                    ) : (
                      <button className="plGhost" style={{ padding: "6px 12px", fontSize: 12, color: "#4ade80", borderColor: "rgba(74,222,128,0.3)" }} onClick={() => unbanUser(u.id, "seller")}>
                        <ShieldOff size={14} style={{ marginRight: 4 }} /> Unban
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===== CATALOG TAB ===== */}
      {activeTab === "catalog" && (
        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>Seller Marketplace Products ({marketplaceProducts.length})</h2>
          {marketplaceProducts.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", padding: 32, fontFamily: "'Outfit', sans-serif" }}>No custom products added by sellers yet.</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {marketplaceProducts.map(p => (
                <div key={p.id} style={{ background: "#121212", borderRadius: 8, overflow: "hidden", border: "1px solid #333" }}>
                  {p.image && <img src={p.image} alt={p.name} style={{ width: "100%", height: 140, objectFit: "cover" }} />}
                  <div style={{ padding: 16 }}>
                    <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4, fontFamily: "'Outfit', sans-serif" }}>{p.name}</h3>
                    <p style={{ color: "#FF6B1A", fontWeight: "bold", fontSize: 14, marginBottom: 4, fontFamily: "'Outfit', sans-serif" }}>₹{p.price}</p>
                    <p style={{ color: "#888", fontSize: 11, marginBottom: 8, fontFamily: "'Outfit', sans-serif" }}>
                      Seller: {p.sellerName || sellers.find(s => s.id === p.sellerId)?.name || "Unknown"} | Added: {formatDate(p.createdAt)}
                    </p>
                    <div style={{ marginBottom: 12 }}>
                      <span style={{
                        background: p.approvalStatus === "approved" ? "rgba(74,222,128,0.15)" : p.approvalStatus === "rejected" ? "rgba(239,68,68,0.15)" : "rgba(255,184,0,0.15)",
                        color: p.approvalStatus === "approved" ? "#4ade80" : p.approvalStatus === "rejected" ? "#ef4444" : "#FFB800",
                        padding: "4px 10px", borderRadius: 4, fontSize: 11, fontWeight: "bold", textTransform: "uppercase"
                      }}>{p.approvalStatus || "pending_review"}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {p.approvalStatus !== "approved" && (
                        <button className="plBtn" style={{ flex: 1, justifyContent: "center", padding: "6px 12px", fontSize: 12, background: "#4ade80", color: "#000" }} onClick={() => approveProduct(p.id)}>
                          <CheckCircle size={14} style={{ marginRight: 4 }} /> Approve
                        </button>
                      )}
                      {p.approvalStatus !== "rejected" && (
                        <button className="plGhost" style={{ flex: 1, justifyContent: "center", padding: "6px 12px", fontSize: 12, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => rejectProduct(p.id)}>
                          <XCircle size={14} style={{ marginRight: 4 }} /> Reject
                        </button>
                      )}
                      <button className="plGhost" style={{ flex: 1, justifyContent: "center", padding: "6px 12px", fontSize: 12, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => { if (window.confirm(`Delete "${p.name}"?`)) removeProduct(p.id); }}>
                        <Trash2 size={14} style={{ marginRight: 4 }} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===== PAYOUTS & BACKUP TAB ===== */}
      {activeTab === "payouts" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {/* Pending Refunds */}
          <div className="plCard" style={{ gridColumn: "1 / -1" }}>
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
              <Undo2 size={20} color="#ef4444" /> Pending Refunds ({(refunds || []).filter(r => r.status === "pending").length})
            </h2>
            {(!refunds || refunds.length === 0) ? (
              <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32, fontFamily: "'Outfit', sans-serif" }}>No refunds recorded.</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", color: "#EDEDED", fontSize: 14, fontFamily: "'Outfit', sans-serif" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid #333", textAlign: "left", color: "#888" }}>
                      <th style={{ padding: "12px 8px" }}>Order ID</th>
                      <th style={{ padding: "12px 8px" }}>Amount</th>
                      <th style={{ padding: "12px 8px" }}>Payment ID</th>
                      <th style={{ padding: "12px 8px" }}>Status</th>
                      <th style={{ padding: "12px 8px" }}>Created</th>
                      <th style={{ padding: "12px 8px" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...refunds].reverse().map(r => (
                      <tr key={r.id} style={{ borderBottom: "1px solid #222" }}>
                        <td style={{ padding: "12px 8px", fontSize: 11, color: "#888" }}>{r.orderId || r.id}</td>
                        <td style={{ padding: "12px 8px", color: "#ef4444", fontWeight: "bold" }}>₹{(r.amount || 0).toLocaleString("en-IN")}</td>
                        <td style={{ padding: "12px 8px", fontSize: 11, color: "#5BC4FF" }}>{r.paymentId || "-"}</td>
                        <td style={{ padding: "12px 8px" }}>
                          <span style={{
                            background: r.status === "refunded" ? "rgba(74,222,128,0.15)" : "rgba(255,184,0,0.15)",
                            color: r.status === "refunded" ? "#4ade80" : "#FFB800",
                            padding: "4px 8px", borderRadius: 4, fontSize: 11, fontWeight: "bold", textTransform: "uppercase"
                          }}>{r.status}</span>
                        </td>
                        <td style={{ padding: "12px 8px", fontSize: 11, color: "#888" }}>{formatDate(r.createdAt)}</td>
                        <td style={{ padding: "12px 8px" }}>
                          {r.status === "pending" && (
                            <button className="plBtn" style={{ padding: "4px 10px", fontSize: 11, background: "#4ade80", color: "#000" }} onClick={() => markRefunded(r.id)}>
                              <CheckCircle size={12} style={{ marginRight: 4 }} /> Mark Refunded
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Payout History */}
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
              <Banknote size={20} color="#4ade80" /> Payout History ({payouts.length})
            </h2>
            {payouts.length === 0 ? (
              <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32, fontFamily: "'Outfit', sans-serif" }}>No payouts recorded yet. Use "Mark Paid" on the Makers & Sellers tab.</p>
            ) : (
              <div style={{ maxHeight: 500, overflowY: "auto" }}>
                {[...payouts].reverse().map(p => {
                  const userName = p.role === "maker"
                    ? makers.find(m => m.id === p.userId)?.name
                    : sellers.find(s => s.id === p.userId)?.name;
                  return (
                    <div key={p.id} style={{ background: "#121212", padding: 14, borderRadius: 8, marginBottom: 8, border: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <p style={{ color: "#fff", fontSize: 14, fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
                          {userName || `User ${p.userId.substring(0, 8)}`}
                          <span style={{ color: "#888", fontSize: 11, marginLeft: 8, textTransform: "uppercase" }}>({p.role})</span>
                        </p>
                        <p style={{ color: "#888", fontSize: 11, fontFamily: "'Outfit', sans-serif" }}>
                          <Clock size={10} style={{ marginRight: 4 }} />{formatDate(p.paidAt)} | Method: {p.method}
                        </p>
                      </div>
                      <p style={{ color: "#4ade80", fontWeight: "bold", fontSize: 16, fontFamily: "'Barlow Condensed', sans-serif" }}>₹{p.amount.toLocaleString("en-IN")}</p>
                    </div>
                  );
                })}
                <div style={{ background: "rgba(74,222,128,0.08)", padding: 14, borderRadius: 8, marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <p style={{ color: "#4ade80", fontSize: 13, fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}>Total Paid Out</p>
                  <p style={{ color: "#4ade80", fontSize: 22, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}>₹{totalPaidOut.toLocaleString("en-IN")}</p>
                </div>
              </div>
            )}
          </div>

          {/* Data Backup */}
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
              <Database size={20} color="#5BC4FF" /> Data Backup
            </h2>
            <p style={{ color: "#888", fontSize: 14, lineHeight: 1.7, marginBottom: 24, fontFamily: "'Outfit', sans-serif" }}>
              All data is stored in your browser's localStorage. <strong style={{ color: "#ef4444" }}>If you clear browser data, everything is lost.</strong> Export regularly to keep backups.
            </p>
            <div style={{ display: "grid", gap: 16 }}>
              <div style={{ background: "#121212", padding: 20, borderRadius: 8, border: "1px solid rgba(91,196,255,0.2)" }}>
                <h3 style={{ color: "#5BC4FF", fontSize: 14, marginBottom: 8, fontFamily: "'Outfit', sans-serif" }}>📤 Export Data</h3>
                <p style={{ color: "#888", fontSize: 12, marginBottom: 16, fontFamily: "'Outfit', sans-serif" }}>Downloads a JSON file with all orders, users, products, and payouts.</p>
                <button className="plBtn" style={{ width: "100%", justifyContent: "center", background: "#5BC4FF", color: "#000" }} onClick={exportData}>
                  <Download size={16} /> Export Backup (.json)
                </button>
              </div>
              <div style={{ background: "#121212", padding: 20, borderRadius: 8, border: "1px solid rgba(255,184,0,0.2)" }}>
                <h3 style={{ color: "#FFB800", fontSize: 14, marginBottom: 8, fontFamily: "'Outfit', sans-serif" }}>📥 Import Data</h3>
                <p style={{ color: "#888", fontSize: 12, marginBottom: 16, fontFamily: "'Outfit', sans-serif" }}>Restore from a previous backup. This will <strong style={{ color: "#ef4444" }}>replace</strong> all current data.</p>
                <input ref={importRef} type="file" accept=".json" onChange={handleImport} style={{ display: "none" }} />
                <button className="plGhost" style={{ width: "100%", justifyContent: "center", color: "#FFB800", borderColor: "rgba(255,184,0,0.3)" }} onClick={() => {
                  if (window.confirm("This will REPLACE all current data with the backup. Are you sure?")) {
                    importRef.current?.click();
                  }
                }}>
                  <Upload size={16} /> Import from Backup
                </button>
              </div>
              <div style={{ background: "#121212", padding: 16, borderRadius: 8 }}>
                <p style={{ color: "#888", fontSize: 12, fontFamily: "'Outfit', sans-serif" }}>
                  📊 Current data: {orders.length} orders · {makers.length} makers · {sellers.length} sellers · {marketplaceProducts.length} products · {payouts.length} payouts
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Small inline rating editor component
function RatingInput({ value, onChange }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(value?.toFixed(1) || "5.0");

  if (editing) {
    return (
      <input
        type="number"
        min="0" max="5" step="0.1"
        value={val}
        onChange={e => setVal(e.target.value)}
        onBlur={() => { onChange(parseFloat(val) || 5); setEditing(false); }}
        onKeyDown={e => { if (e.key === "Enter") { onChange(parseFloat(val) || 5); setEditing(false); } }}
        style={{ width: 55, background: "#1a1a1a", border: "1px solid #FF6B1A", color: "#FFB800", padding: "2px 6px", borderRadius: 4, fontSize: 12, fontFamily: "'Outfit', sans-serif", textAlign: "center" }}
        autoFocus
      />
    );
  }

  return (
    <span
      onClick={() => setEditing(true)}
      style={{ color: "#FFB800", fontSize: 13, cursor: "pointer", fontFamily: "'Outfit', sans-serif", fontWeight: 700, borderBottom: "1px dashed #FFB800" }}
      title="Click to edit rating"
    >
      {(value || 5).toFixed(1)}
    </span>
  );
}
