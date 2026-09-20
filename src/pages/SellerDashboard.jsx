import React, { useState } from "react";
import { useGlobal } from "../context/GlobalState";
import { PlusCircle, Tag, CheckCircle, Pencil, Trash2, ShoppingBag, X, Save, LogOut, AlertTriangle, Ban } from "lucide-react";

export default function SellerDashboard() {
  const {
    user, loginAs, logout,
    marketplaceProducts, orders,
    addProduct, editProduct, deleteProduct,
    sellers, renewSubscription,
    MAX_SELLER_PRODUCTS,
  } = useGlobal();

  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [loginError, setLoginError] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editImage, setEditImage] = useState("");
  const [renewMsg, setRenewMsg] = useState("");

  // ====== LOGIN SCREEN ======
  if (!user || user.role !== "seller") {
    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 500, margin: "0 auto" }}>
          <h2 className="plB" style={{ color: "#fff", marginBottom: 16 }}>Become a Seller</h2>
          <p style={{ color: "#888", marginBottom: 24, fontSize: 14 }}>Create your Seller ID to list and sell 3D printed objects on PrintLab Pune.</p>
          {loginError && (
            <div style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              <AlertTriangle size={16} /> {loginError}
            </div>
          )}
          <input
            className="plInp"
            placeholder="Enter your Store / Seller Name"
            value={name}
            onChange={(e) => { setName(e.target.value); setLoginError(""); }}
            style={{ marginBottom: 16 }}
          />
          <input
            className="plInp"
            placeholder="4-Digit PIN"
            type="password"
            maxLength={4}
            value={pin}
            onChange={(e) => { setPin(e.target.value); setLoginError(""); }}
            style={{ marginBottom: 16 }}
          />
          <button className="plBtn" style={{ width: "100%", justifyContent: "center" }} onClick={async () => {
            if (!name.trim() || pin.trim().length !== 4) {
              setLoginError("Please enter your name and a 4-digit PIN.");
              return;
            }
            const result = await loginAs(name, "seller", pin);
            if (!result.success) {
              setLoginError(result.error);
            }
          }}>Create / Login Seller ID</button>
        </div>
      </div>
    );
  }

  // ====== BANNED STATE ======
  if (user.status === "banned") {
    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 540, margin: "0 auto", textAlign: "center" }}>
          <Ban size={48} color="#ef4444" style={{ marginBottom: 16 }} />
          <h2 className="plB" style={{ color: "#ef4444", marginBottom: 12 }}>Account Banned</h2>
          <p style={{ color: "#888", fontSize: 14, marginBottom: 8 }}>Your seller account has been banned by the platform administrator.</p>
          <p style={{ color: "#555", fontSize: 13, marginBottom: 24 }}>If you believe this is an error, please contact PrintLab Pune support.</p>
          <button className="plBtn" style={{ justifyContent: "center", background: "#333", color: "#aaa" }} onClick={logout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    );
  }

  // ====== DASHBOARD ======
  const myProducts = marketplaceProducts.filter(p => p.sellerId === user.id);
  const myOrders = orders.filter(o => o.product?.sellerId === user.id);
  const isExpired = user.subscriptionEnd ? Date.now() > user.subscriptionEnd : false;
  const daysLeft = user.subscriptionEnd ? Math.ceil((user.subscriptionEnd - Date.now()) / (1000 * 60 * 60 * 24)) : 0;

  const handleRenew = () => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY || "rzp_test_T5QwHW4MXbBHhB",
      amount: 499 * 100,
      currency: "INR",
      name: "PrintLab Pune",
      description: "Seller Subscription Renewal (30 Days)",
      image: "https://via.placeholder.com/150?text=PrintLab",
      handler: function (response) {
        renewSubscription(user.id, response.razorpay_payment_id, 499);
        setRenewMsg(`Payment Successful! ID: ${response.razorpay_payment_id}. Account unlocked for 30 days.`);
        setTimeout(() => setRenewMsg(""), 5000);
      },
      prefill: {
        name: user.name,
        contact: "9999999999",
      },
      theme: {
        color: "#5BC4FF",
      },
    };
    if (window.Razorpay) {
      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } else {
      setErrorMsg("Razorpay SDK not loaded. Please check your connection.");
      setTimeout(() => setErrorMsg(""), 4000);
    }
  };

  const handleAddProduct = () => {
    if (!productName || !price) {
      setErrorMsg("Please enter a product name and price.");
      setTimeout(() => setErrorMsg(""), 3000);
      return;
    }
    const result = addProduct({ name: productName, price, image: imageUrl || "https://via.placeholder.com/300?text=3D+Model" });
    if (result.success) {
      setProductName("");
      setPrice("");
      setImageUrl("");
      setSuccessMsg("Product listed successfully!");
      setErrorMsg("");
      setTimeout(() => setSuccessMsg(""), 3000);
    } else {
      setErrorMsg(result.error);
      setTimeout(() => setErrorMsg(""), 4000);
    }
  };

  const handleStartEdit = (product) => {
    setEditingId(product.id);
    setEditName(product.name);
    setEditPrice(String(product.price));
    setEditImage(product.image || "");
  };

  const handleSaveEdit = (productId) => {
    if (!editName || !editPrice) return;
    const result = editProduct(productId, { name: editName, price: editPrice, image: editImage });
    if (result.success) {
      setEditingId(null);
      setSuccessMsg("Product updated!");
      setTimeout(() => setSuccessMsg(""), 3000);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (productId, productNameStr) => {
    if (!window.confirm(`Delete "${productNameStr}"? This cannot be undone.`)) return;
    const result = deleteProduct(productId);
    if (result.success) {
      setSuccessMsg("Product deleted.");
      setTimeout(() => setSuccessMsg(""), 3000);
    } else {
      setErrorMsg(result.error);
      setTimeout(() => setErrorMsg(""), 4000);
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case "completed": return "#4ade80";
      case "cancelled": return "#ef4444";
      case "printing": return "#FFB800";
      case "shipped": return "#5BC4FF";
      case "delivered": return "#a78bfa";
      default: return "#888";
    }
  };

  const statusBg = (status) => {
    switch (status) {
      case "completed": return "rgba(74,222,128,0.1)";
      case "cancelled": return "rgba(239,68,68,0.1)";
      case "printing": return "rgba(255,184,0,0.1)";
      case "shipped": return "rgba(91,196,255,0.1)";
      case "delivered": return "rgba(167,139,250,0.1)";
      default: return "rgba(255,255,255,0.05)";
    }
  };

  return (
    <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 className="plB" style={{ color: "#fff", fontSize: 28 }}>Seller Dashboard</h1>
          <p style={{ color: "#FF6B1A", fontSize: 14, marginTop: 4 }}>Seller ID: {user.id}</p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ background: "rgba(255,107,26,0.1)", color: "#FF6B1A", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Earnings: ₹{user.earnings || 0}
          </div>
          <div style={{ background: isExpired ? "rgba(239,68,68,0.1)" : "rgba(74,222,128,0.1)", color: isExpired ? "#ef4444" : "#4ade80", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Plan: {isExpired ? "Expired" : `${daysLeft} Days Left`}
          </div>
          <div style={{ background: "rgba(91,196,255,0.1)", color: "#5BC4FF", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Active Store: {user.name}
          </div>
          <button className="plGhost" style={{ padding: "8px 12px", fontSize: 12, color: "#888" }} onClick={logout}>
            <LogOut size={14} style={{ marginRight: 4 }} /> Logout
          </button>
        </div>
      </div>

      {/* RENEW SUCCESS MESSAGE */}
      {renewMsg && (
        <div style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)", color: "#4ade80", padding: "12px 20px", borderRadius: 10, marginBottom: 24, fontSize: 14 }}>
          <CheckCircle size={16} style={{ verticalAlign: "middle", marginRight: 8 }} />{renewMsg}
        </div>
      )}

      {/* SUBSCRIPTION EXPIRED BANNER */}
      {isExpired && (
        <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.4)", color: "#ef4444", padding: "16px 24px", borderRadius: 12, marginBottom: 32 }}>
          <h3 className="plB" style={{ marginBottom: 8 }}>Subscription Expired</h3>
          <p style={{ fontSize: 14, marginBottom: 16 }}>Your seller subscription has expired. Please renew your plan (₹499/month) to continue listing and selling products on the PrintLab marketplace.</p>
          <button className="plBtn" onClick={handleRenew} style={{ display: "inline-flex", background: "#ef4444", color: "#000" }}>Renew Plan (₹499)</button>
        </div>
      )}

      {/* MAIN CONTENT */}
      {!isExpired && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {/* ADD NEW PRODUCT */}
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <PlusCircle size={20} color="#FF6B1A" /> Add New Product
            </h2>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 20 }}>{myProducts.length} / {MAX_SELLER_PRODUCTS} products listed</p>
            <div style={{ background: "rgba(255,184,0,0.1)", border: "1px solid rgba(255,184,0,0.3)", borderRadius: 8, padding: "10px 14px", marginBottom: 16, color: "#FFB800", fontSize: 12 }}>
              ℹ️ New products require admin approval before appearing on the marketplace.
            </div>

            {successMsg && <div style={{ background: "rgba(0,255,0,0.1)", color: "#4ade80", padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 13 }}><CheckCircle size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />{successMsg}</div>}
            {errorMsg && <div style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}><AlertTriangle size={14} />{errorMsg}</div>}

            <div style={{ display: "grid", gap: 16 }}>
              <input className="plInp" placeholder="Product Name (e.g., Articulated Dragon)" value={productName} onChange={e => setProductName(e.target.value)} />
              <input className="plInp" placeholder="Price (₹)" type="number" value={price} onChange={e => setPrice(e.target.value)} />
              <input className="plInp" placeholder="Image URL (Optional)" value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
              <button className="plBtn" style={{ justifyContent: "center" }} onClick={handleAddProduct}>List on Marketplace</button>
            </div>
          </div>

          {/* MY PRODUCTS */}
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
              <Tag size={20} color="#5BC4FF" /> My Products
            </h2>
            {myProducts.length === 0 ? (
              <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>You haven't listed any products yet.</p>
            ) : (
              <div style={{ display: "grid", gap: 12, maxHeight: 420, overflowY: "auto", paddingRight: 8 }}>
                {myProducts.map(p => (
                  <div key={p.id} style={{ background: "#121212", padding: 12, borderRadius: 8, border: "1px solid rgba(255,255,255,0.05)" }}>
                    {editingId === p.id ? (
                      /* INLINE EDIT MODE */
                      <div style={{ display: "grid", gap: 10 }}>
                        <input className="plInp" value={editName} onChange={e => setEditName(e.target.value)} placeholder="Product Name" style={{ fontSize: 14 }} />
                        <input className="plInp" value={editPrice} onChange={e => setEditPrice(e.target.value)} placeholder="Price (₹)" type="number" style={{ fontSize: 14 }} />
                        <input className="plInp" value={editImage} onChange={e => setEditImage(e.target.value)} placeholder="Image URL" style={{ fontSize: 14 }} />
                        <div style={{ display: "flex", gap: 8 }}>
                          <button className="plBtn" style={{ flex: 1, justifyContent: "center", padding: "6px 12px", fontSize: 12, background: "#4ade80", color: "#000" }} onClick={() => handleSaveEdit(p.id)}>
                            <Save size={14} style={{ marginRight: 4 }} /> Save
                          </button>
                          <button className="plGhost" style={{ flex: 1, justifyContent: "center", padding: "6px 12px", fontSize: 12, color: "#888" }} onClick={handleCancelEdit}>
                            <X size={14} style={{ marginRight: 4 }} /> Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* VIEW MODE */
                      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                        <img src={p.image} alt={p.name} style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h3 style={{ color: "#fff", fontSize: 15, marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</h3>
                          <span style={{
                            fontSize: 10,
                            padding: "2px 8px",
                            borderRadius: 4,
                            fontWeight: "bold",
                            display: "inline-block",
                            marginBottom: 4,
                            background: p.approvalStatus === "approved"
                              ? "rgba(74,222,128,0.15)"
                              : p.approvalStatus === "rejected"
                                ? "rgba(239,68,68,0.15)"
                                : "rgba(255,184,0,0.15)",
                            color: p.approvalStatus === "approved"
                              ? "#4ade80"
                              : p.approvalStatus === "rejected"
                                ? "#ef4444"
                                : "#FFB800",
                          }}>
                            {p.approvalStatus === "approved" ? "✓ Approved" : p.approvalStatus === "rejected" ? "✗ Rejected" : "⏳ Pending Review"}
                          </span>
                          {p.approvalStatus === "rejected" && p.rejectionReason && (
                            <p style={{ fontSize: 11, color: "#ef4444", margin: "2px 0 4px 0" }}>{p.rejectionReason}</p>
                          )}
                          <p style={{ color: "#5BC4FF", fontWeight: "bold", fontSize: 14 }}>₹{p.price}</p>
                        </div>
                        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                          <button
                            className="plGhost"
                            style={{ padding: "6px 8px", fontSize: 12, color: "#FFB800", borderColor: "rgba(255,184,0,0.3)" }}
                            onClick={() => handleStartEdit(p)}
                            title="Edit product"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            className="plGhost"
                            style={{ padding: "6px 8px", fontSize: 12, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }}
                            onClick={() => handleDelete(p.id, p.name)}
                            title="Delete product"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MY SALES SECTION */}
      <div className="plCard" style={{ marginTop: 32 }}>
        <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
          <ShoppingBag size={20} color="#FF6B1A" /> My Sales
        </h2>
        {myOrders.length === 0 ? (
          <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>No sales yet. Orders for your products will appear here.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", color: "#EDEDED", fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #333", textAlign: "left", color: "#888" }}>
                  <th style={{ padding: "12px 8px" }}>Order ID</th>
                  <th style={{ padding: "12px 8px" }}>Product</th>
                  <th style={{ padding: "12px 8px" }}>Status</th>
                  <th style={{ padding: "12px 8px" }}>Sale Price</th>
                  <th style={{ padding: "12px 8px" }}>Your Cut (10%)</th>
                </tr>
              </thead>
              <tbody>
                {myOrders.map(o => (
                  <tr key={o.id} style={{ borderBottom: "1px solid #222" }}>
                    <td style={{ padding: "12px 8px", color: "#888", fontSize: 12, fontFamily: "monospace" }}>{o.id}</td>
                    <td style={{ padding: "12px 8px" }}>
                      {o.product?.name || "—"}
                      {o.isRush && <span style={{ marginLeft: 6 }}>🚀</span>}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <span style={{
                        background: statusBg(o.status),
                        color: statusColor(o.status),
                        padding: "4px 10px",
                        borderRadius: 4,
                        fontSize: 12,
                        fontWeight: "bold",
                        textTransform: "uppercase",
                      }}>{o.status}</span>
                    </td>
                    <td style={{ padding: "12px 8px", color: "#fff" }}>₹{o.product?.finalPrice || 0}</td>
                    <td style={{ padding: "12px 8px", color: "#4ade80", fontWeight: "bold" }}>₹{o.splits?.seller || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 24, marginTop: 16, padding: "12px 8px", borderTop: "1px solid #333" }}>
              <span style={{ color: "#888", fontSize: 13 }}>Total Sales: <strong style={{ color: "#fff" }}>{myOrders.length}</strong></span>
              <span style={{ color: "#888", fontSize: 13 }}>Completed: <strong style={{ color: "#4ade80" }}>{myOrders.filter(o => o.status === "completed").length}</strong></span>
              <span style={{ color: "#888", fontSize: 13 }}>Total Earned: <strong style={{ color: "#FF6B1A" }}>₹{myOrders.filter(o => o.status === "completed").reduce((acc, o) => acc + (o.splits?.seller || 0), 0)}</strong></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
