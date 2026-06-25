import React, { useState } from "react";
import { useGlobal } from "../context/GlobalState";
import { ShieldCheck, UserCheck, CheckCircle, Trash2, Ban, Banknote, ListOrdered, Box, Activity } from "lucide-react";

export default function AdminDashboard() {
  const { user, loginAs, makers, sellers, orders, marketplaceProducts, approveMaker, removeProduct, banUser, markPaid, placeOrder } = useGlobal();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Orders State
  const [orderProductName, setOrderProductName] = useState("");
  const [orderPrice, setOrderPrice] = useState("");
  const [orderSellerId, setOrderSellerId] = useState("");
  const [orderIsRush, setOrderIsRush] = useState(false);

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

  // Derived metrics
  const pendingMakers = makers.filter(m => m.status === "pending");
  const approvedMakers = makers.filter(m => m.status === "approved");
  const totalRevenue = orders.reduce((acc, order) => acc + (order.status === "completed" && order.splits?.platform ? order.splits.platform : 0), 0);
  const totalPayoutPending = [...makers, ...sellers].reduce((acc, u) => acc + (u.earnings || 0), 0);

  const renderTabs = () => (
    <div style={{ display: "flex", gap: 12, marginBottom: 32, borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 16 }}>
      {[
        { id: "overview", label: "Overview", icon: Activity },
        { id: "orders", label: "Orders Ledger", icon: ListOrdered },
        { id: "users", label: "Makers & Sellers", icon: UserCheck },
        { id: "catalog", label: "Product Catalog", icon: Box }
      ].map(t => (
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1 className="plB" style={{ color: "#fff", fontSize: 28 }}>Backend ERP</h1>
          <p style={{ color: "#888", fontSize: 14, marginTop: 4 }}>Platform Management & Automated Ledger</p>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ background: "rgba(91,196,255,0.1)", color: "#5BC4FF", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold", display: "flex", alignItems: "center", gap: 8 }}>
            💰 Total Platform Revenue: ₹{totalRevenue}
          </div>
          <div style={{ background: "rgba(255,255,255,0.05)", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold", display: "flex", alignItems: "center", gap: 8 }}>
            <ShieldCheck size={18} color="#4ade80" /> Logged in as Admin
          </div>
        </div>
      </div>

      {renderTabs()}

      {/* OVERVIEW TAB */}
      {activeTab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
              <UserCheck size={20} color="#FFB800" /> Pending Maker Approvals ({pendingMakers.length})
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
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>System Metrics</h2>
            <div style={{ display: "grid", gap: 16 }}>
              <div style={{ background: "#121212", padding: 20, borderRadius: 8 }}>
                <p style={{ color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>Total Orders Processed</p>
                <p className="plS" style={{ color: "#fff", fontSize: 32 }}>{orders.length}</p>
              </div>
              <div style={{ background: "#121212", padding: 20, borderRadius: 8 }}>
                <p style={{ color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>Pending Payouts (Owed to Users)</p>
                <p className="plS" style={{ color: "#ef4444", fontSize: 32 }}>₹{totalPayoutPending}</p>
              </div>
              <div style={{ background: "#121212", padding: 20, borderRadius: 8 }}>
                <p style={{ color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>Active Seller Products</p>
                <p className="plS" style={{ color: "#5BC4FF", fontSize: 32 }}>{marketplaceProducts.length}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ORDERS TAB */}
      {activeTab === "orders" && (
        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>Orders Ledger</h2>
          
          <div style={{ background: "#121212", padding: 20, borderRadius: 8, marginBottom: 24, border: "1px solid rgba(255,255,255,0.1)" }}>
            <h3 style={{ color: "#fff", marginBottom: 16 }}>Dispatch New Order</h3>
            <p style={{ color: "#888", fontSize: 12, marginBottom: 16 }}>Use this to dispatch an order to Makers after payment is verified via WhatsApp.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
              <input className="plInp" placeholder="Product Name" value={orderProductName} onChange={e => setOrderProductName(e.target.value)} style={{ flex: 1, minWidth: 200 }} />
              <input className="plInp" placeholder="Price (₹)" type="number" value={orderPrice} onChange={e => setOrderPrice(e.target.value)} style={{ width: 120 }} />
              <select className="plInp" value={orderSellerId} onChange={e => setOrderSellerId(e.target.value)} style={{ width: 200 }}>
                <option value="">Official PrintLab Product</option>
                {sellers.map(s => <option key={s.id} value={s.id}>{s.name} (Seller)</option>)}
              </select>
              <label style={{ display: "flex", alignItems: "center", gap: 8, color: "#fff", cursor: "pointer" }}>
                <input type="checkbox" checked={orderIsRush} onChange={e => setOrderIsRush(e.target.checked)} />
                🚀 Rush Order
              </label>
            </div>
            <button className="plBtn" style={{ background: "#5BC4FF", color: "#000" }} onClick={() => {
              if (orderProductName && orderPrice) {
                placeOrder({ name: orderProductName, price: orderPrice, sellerId: orderSellerId || null }, orderIsRush);
                setOrderProductName("");
                setOrderPrice("");
                setOrderSellerId("");
                setOrderIsRush(false);
                alert("Order Dispatched!");
              }
            }}>Dispatch to Makers</button>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", color: "#EDEDED", fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #333", textAlign: "left", color: "#888" }}>
                <th style={{ padding: "12px 8px" }}>ID</th>
                <th style={{ padding: "12px 8px" }}>Product</th>
                <th style={{ padding: "12px 8px" }}>Status</th>
                <th style={{ padding: "12px 8px" }}>Maker</th>
                <th style={{ padding: "12px 8px" }}>Platform Cut</th>
                <th style={{ padding: "12px 8px" }}>Maker Cut</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan="6" style={{ padding: 32, textAlign: "center", color: "#555" }}>No orders yet.</td></tr>
              ) : orders.map(o => (
                <tr key={o.id} style={{ borderBottom: "1px solid #222" }}>
                  <td style={{ padding: "12px 8px", color: "#888", fontSize: 12 }}>
                    {o.id}
                    {o.paymentId && <div style={{ color: "#5BC4FF", fontSize: 10, marginTop: 4 }}>Paid: {o.paymentId}</div>}
                  </td>
                  <td style={{ padding: "12px 8px" }}>{o.product?.name || o.product?.title} {o.isRush && "🚀"}</td>
                  <td style={{ padding: "12px 8px" }}>
                    <span style={{ 
                      background: o.status === "completed" ? "rgba(74,222,128,0.1)" : "rgba(255,184,0,0.1)", 
                      color: o.status === "completed" ? "#4ade80" : "#FFB800",
                      padding: "4px 8px", borderRadius: 4, fontSize: 12, fontWeight: "bold", textTransform: "uppercase" 
                    }}>{o.status}</span>
                  </td>
                  <td style={{ padding: "12px 8px" }}>{makers.find(m => m.id === o.makerId)?.name || "-"}</td>
                  <td style={{ padding: "12px 8px", color: "#4ade80" }}>₹{o.splits?.platform || 0}</td>
                  <td style={{ padding: "12px 8px", color: "#5BC4FF" }}>₹{o.splits?.maker || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* USERS TAB */}
      {activeTab === "users" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>Manage Makers</h2>
            {makers.map(u => (
              <div key={u.id} style={{ background: "#121212", padding: 16, borderRadius: 8, marginBottom: 12, borderLeft: u.status === "pending" ? "4px solid #FFB800" : "4px solid #4ade80" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <div>
                    <h3 style={{ color: "#fff", fontSize: 16 }}>{u.name}</h3>
                    <p style={{ color: "#888", fontSize: 12 }}>ID: {u.id} | Rating: ⭐ {u.rating}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ color: "#ef4444", fontWeight: "bold", fontSize: 14 }}>Owed: ₹{u.earnings || 0}</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="plBtn" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => markPaid(u.id, "maker")}>
                    <Banknote size={14} style={{ marginRight: 4 }} /> Mark Paid
                  </button>
                  <button className="plGhost" style={{ padding: "6px 12px", fontSize: 12, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => banUser(u.id, "maker")}>
                    <Ban size={14} style={{ marginRight: 4 }} /> Ban
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>Manage Sellers</h2>
            {sellers.map(u => {
              const isExpired = u.subscriptionEnd ? Date.now() > u.subscriptionEnd : false;
              const daysLeft = u.subscriptionEnd ? Math.ceil((u.subscriptionEnd - Date.now()) / (1000 * 60 * 60 * 24)) : 0;
              return (
              <div key={u.id} style={{ background: "#121212", padding: 16, borderRadius: 8, marginBottom: 12, borderLeft: "4px solid #5BC4FF" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <div>
                    <h3 style={{ color: "#fff", fontSize: 16 }}>{u.name}</h3>
                    <p style={{ color: "#888", fontSize: 12 }}>ID: {u.id}</p>
                    <p style={{ color: isExpired ? "#ef4444" : "#4ade80", fontSize: 12, marginTop: 4 }}>
                      Plan: {isExpired ? "Expired" : `${daysLeft} Days Left`}
                    </p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ color: "#ef4444", fontWeight: "bold", fontSize: 14 }}>Owed: ₹{u.earnings || 0}</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button className="plBtn" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => markPaid(u.id, "seller")}>
                    <Banknote size={14} style={{ marginRight: 4 }} /> Mark Paid
                  </button>
                  <button className="plGhost" style={{ padding: "6px 12px", fontSize: 12, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => banUser(u.id, "seller")}>
                    <Ban size={14} style={{ marginRight: 4 }} /> Ban
                  </button>
                  <button className="plGhost" style={{ padding: "6px 12px", fontSize: 12, color: "#4ade80", borderColor: "rgba(74,222,128,0.3)" }} onClick={() => renewSubscription(u.id)}>
                    <CheckCircle size={14} style={{ marginRight: 4 }} /> Renew 30 Days
                  </button>
                </div>
              </div>
            )})}
          </div>
        </div>
      )}

      {/* CATALOG TAB */}
      {activeTab === "catalog" && (
        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24 }}>Seller Marketplace Products</h2>
          {marketplaceProducts.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", padding: 32 }}>No custom products added by sellers yet.</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {marketplaceProducts.map(p => (
                <div key={p.id} style={{ background: "#121212", borderRadius: 8, overflow: "hidden", border: "1px solid #333" }}>
                  {p.image && <img src={p.image} alt={p.name} style={{ width: "100%", height: 140, objectFit: "cover" }} />}
                  <div style={{ padding: 16 }}>
                    <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4 }}>{p.name}</h3>
                    <p style={{ color: "#FF6B1A", fontWeight: "bold", fontSize: 14, marginBottom: 12 }}>₹{p.price}</p>
                    <button className="plGhost" style={{ width: "100%", justifyContent: "center", color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }} onClick={() => removeProduct(p.id)}>
                      <Trash2 size={16} style={{ marginRight: 8 }} /> Delete Product
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
