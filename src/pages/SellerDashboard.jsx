import React, { useState } from "react";
import { useGlobal } from "../context/GlobalState";
import { PlusCircle, Tag, CheckCircle } from "lucide-react";

export default function SellerDashboard() {
  const { user, loginAs, marketplaceProducts, addProduct, sellers, renewSubscription } = useGlobal();
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  if (!user || user.role !== "seller") {
    return (
      <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
        <div className="plCard" style={{ maxWidth: 500, margin: "0 auto" }}>
          <h2 className="plB" style={{ color: "#fff", marginBottom: 16 }}>Become a Seller</h2>
          <p style={{ color: "#888", marginBottom: 24, fontSize: 14 }}>Create your Seller ID to list and sell 3D printed objects on PrintLab Pune.</p>
          <input 
            className="plInp" 
            placeholder="Enter your Store / Seller Name" 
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
          <button className="plBtn" style={{ width: "100%", justifyContent: "center" }} onClick={() => {
            if(name.trim() && pin.trim().length === 4) loginAs(name, "seller", pin);
            else alert("Please enter your name and a 4-digit PIN.");
          }}>Create / Login Seller ID</button>
        </div>
      </div>
    );
  }

  const activeUser = sellers.find(s => s.id === user.id) || user;
  const myProducts = marketplaceProducts.filter(p => p.sellerId === user.id);
  const isExpired = activeUser.subscriptionEnd ? Date.now() > activeUser.subscriptionEnd : false;
  const daysLeft = activeUser.subscriptionEnd ? Math.ceil((activeUser.subscriptionEnd - Date.now()) / (1000 * 60 * 60 * 24)) : 0;

  const handleRenew = () => {
    const options = {
      key: "rzp_test_T5QwHW4MXbBHhB",
      amount: 499 * 100, // ₹499 in paise
      currency: "INR",
      name: "PrintLab Pune",
      description: "Seller Subscription Renewal (30 Days)",
      image: "https://via.placeholder.com/150?text=PrintLab",
      handler: function (response) {
        renewSubscription(user.id);
        alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}. Your account has been unlocked for 30 days.`);
      },
      prefill: {
        name: activeUser.name,
        contact: "9999999999"
      },
      theme: {
        color: "#5BC4FF"
      }
    };
    if (window.Razorpay) {
      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } else {
      alert("Razorpay SDK not loaded. Please check your connection.");
    }
  };

  const handleAddProduct = () => {
    if(!productName || !price) return;
    addProduct({ name: productName, price, image: imageUrl || "https://via.placeholder.com/300?text=3D+Model" });
    setProductName("");
    setPrice("");
    setImageUrl("");
    setSuccessMsg("Product listed successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <div className="plShell" style={{ padding: "80px 0", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1 className="plB" style={{ color: "#fff", fontSize: 28 }}>Seller Dashboard</h1>
          <p style={{ color: "#FF6B1A", fontSize: 14, marginTop: 4 }}>Seller ID: {user.id}</p>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ background: "rgba(255,107,26,0.1)", color: "#FF6B1A", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Earnings: ₹{activeUser.earnings || 0}
          </div>
          <div style={{ background: isExpired ? "rgba(239,68,68,0.1)" : "rgba(74,222,128,0.1)", color: isExpired ? "#ef4444" : "#4ade80", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Plan: {isExpired ? "Expired" : `${daysLeft} Days Left`}
          </div>
          <div style={{ background: "rgba(91,196,255,0.1)", color: "#5BC4FF", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: "bold" }}>
            Active Store: {activeUser.name}
          </div>
        </div>
      </div>

      {isExpired && (
        <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.4)", color: "#ef4444", padding: "16px 24px", borderRadius: 12, marginBottom: 32 }}>
          <h3 className="plB" style={{ marginBottom: 8 }}>Subscription Expired</h3>
          <p style={{ fontSize: 14, marginBottom: 16 }}>Your seller subscription has expired. Please renew your plan (₹499/month) to continue listing and selling products on the PrintLab marketplace.</p>
          <button className="plBtn" onClick={handleRenew} style={{ display: "inline-flex", background: "#ef4444", color: "#000" }}>Renew Plan (₹499)</button>
        </div>
      )}

      {!isExpired && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <div className="plCard">
            <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <PlusCircle size={20} color="#FF6B1A" /> Add New Product
          </h2>
          {successMsg && <div style={{ background: "rgba(0,255,0,0.1)", color: "#4ade80", padding: 12, borderRadius: 8, marginBottom: 16 }}>{successMsg}</div>}
          <div style={{ display: "grid", gap: 16 }}>
            <input className="plInp" placeholder="Product Name (e.g., Articulated Dragon)" value={productName} onChange={e => setProductName(e.target.value)} />
            <input className="plInp" placeholder="Price (₹)" type="number" value={price} onChange={e => setPrice(e.target.value)} />
            <input className="plInp" placeholder="Image URL (Optional)" value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
            <button className="plBtn" style={{ justifyContent: "center" }} onClick={handleAddProduct}>List on Marketplace</button>
          </div>
        </div>

        <div className="plCard">
          <h2 className="plB" style={{ color: "#fff", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <Tag size={20} color="#5BC4FF" /> My Products
          </h2>
          {myProducts.length === 0 ? (
            <p style={{ color: "#555", fontStyle: "italic", textAlign: "center", padding: 32 }}>You haven't listed any products yet.</p>
          ) : (
            <div style={{ display: "grid", gap: 12, maxHeight: 300, overflowY: "auto", paddingRight: 8 }}>
              {myProducts.map(p => (
                <div key={p.id} style={{ display: "flex", gap: 16, background: "#121212", padding: 12, borderRadius: 8, border: "1px solid rgba(255,255,255,0.05)" }}>
                  <img src={p.image} alt={p.name} style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 6 }} />
                  <div>
                    <h3 style={{ color: "#fff", fontSize: 16, marginBottom: 4 }}>{p.name}</h3>
                    <p style={{ color: "#5BC4FF", fontWeight: "bold" }}>₹{p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )}
  </div>
);
}
