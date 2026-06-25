import React, { createContext, useContext, useState, useEffect } from "react";

const GlobalContext = createContext();

export const useGlobal = () => useContext(GlobalContext);

const storage = {
  get: (key) => JSON.parse(localStorage.getItem(key)),
  set: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
};

export const GlobalProvider = ({ children }) => {
  const [user, setUser] = useState(storage.get("pl_user") || null); // { id, role, name }
  const [sellers, setSellers] = useState(storage.get("pl_sellers") || []);
  const [makers, setMakers] = useState(storage.get("pl_makers") || []);
  const [orders, setOrders] = useState(storage.get("pl_orders") || []);
  const [marketplaceProducts, setMarketplaceProducts] = useState(storage.get("pl_marketplace") || []);

  useEffect(() => {
    storage.set("pl_user", user);
    storage.set("pl_sellers", sellers);
    storage.set("pl_makers", makers);
    storage.set("pl_orders", orders);
    storage.set("pl_marketplace", marketplaceProducts);
  }, [user, sellers, makers, orders, marketplaceProducts]);

  const loginAs = (name, role, pin) => {
    let existing = null;
    if (role === "seller") existing = sellers.find(s => s.name === name);
    if (role === "maker") existing = makers.find(m => m.name === name);

    if (existing) {
      if (existing.pin !== pin) {
        alert("Incorrect PIN.");
        return;
      }
      setUser(existing);
      return;
    }

    const newUser = { 
      id: Date.now().toString(), 
      name, 
      role, 
      pin,
      status: role === "maker" ? "pending" : "active",
      testPrintImage: null,
      rating: 5.0,
      earnings: 0,
      subscriptionEnd: role === "seller" ? Date.now() + 30 * 24 * 60 * 60 * 1000 : null
    };
    setUser(newUser);
    if (role === "seller") setSellers(prev => [...prev, newUser]);
    if (role === "maker") setMakers(prev => [...prev, newUser]);
  };

  const logout = () => setUser(null);

  const addProduct = (product) => {
    setMarketplaceProducts(prev => [...prev, { ...product, id: Date.now().toString(), sellerId: user.id }]);
  };

  const placeOrder = (product, isRush, paymentId = null) => {
    if (!product) return;
    const basePrice = parseInt(product.price.toString().replace(/[^0-9]/g, "")) || 1000;
    const finalPrice = isRush ? basePrice * 1.5 : basePrice;
    
    let platformCut = finalPrice * 0.50;
    let makerCut = finalPrice * 0.40;
    let sellerCut = finalPrice * 0.10;

    if (!product.sellerId || product.sellerId === "printlab") {
      platformCut = finalPrice * 0.60;
      sellerCut = 0;
    }

    const newOrder = {
      id: "ORD" + Math.floor(Math.random() * 1000000),
      product: { ...product, price: finalPrice },
      isRush,
      status: "pending",
      buyerId: user?.id || "guest",
      makerId: null,
      paymentId,
      splits: { platform: platformCut, maker: makerCut, seller: sellerCut }
    };

    setOrders(prev => [...prev, newOrder]);
  };

  const claimOrder = (orderId) => {
    setOrders(prev => prev.map(o => o.id === orderId && o.status === "pending" ? { ...o, status: "printing", makerId: user.id } : o));
  };

  const completeOrder = (orderId) => {
    setOrders(prev => {
      const order = prev.find(o => o.id === orderId);
      if (order && order.makerId && order.status !== "completed") {
        // Add earnings to maker
        setMakers(makersPrev => makersPrev.map(m => m.id === order.makerId ? { ...m, earnings: (m.earnings || 0) + order.splits.maker } : m));
        // Add earnings to seller if it's a seller product
        if (order.product.sellerId) {
          setSellers(sellersPrev => sellersPrev.map(s => s.id === order.product.sellerId ? { ...s, earnings: (s.earnings || 0) + order.splits.seller } : s));
        }
        return prev.map(o => o.id === orderId ? { ...o, status: "completed" } : o);
      }
      return prev;
    });
  };

  const approveMaker = (makerId) => {
    setMakers(prev => prev.map(m => m.id === makerId ? { ...m, status: "approved" } : m));
    if (user?.id === makerId) setUser(prev => ({ ...prev, status: "approved" }));
  };

  const submitTestPrint = (imageUrl) => {
    setMakers(prev => prev.map(m => m.id === user.id ? { ...m, testPrintImage: imageUrl } : m));
    setUser(prev => ({ ...prev, testPrintImage: imageUrl }));
  };

  // ADMIN ACTIONS
  const removeProduct = (productId) => {
    setMarketplaceProducts(prev => prev.filter(p => p.id !== productId));
  };

  const renewSubscription = (sellerId) => {
    setSellers(prev => prev.map(s => s.id === sellerId ? { ...s, subscriptionEnd: Date.now() + 30 * 24 * 60 * 60 * 1000 } : s));
  };

  const banUser = (userId, role) => {
    if (role === "maker") setMakers(prev => prev.filter(m => m.id !== userId));
    if (role === "seller") setSellers(prev => prev.filter(s => s.id !== userId));
  };

  const markPaid = (userId, role) => {
    if (role === "maker") setMakers(prev => prev.map(m => m.id === userId ? { ...m, earnings: 0 } : m));
    if (role === "seller") setSellers(prev => prev.map(s => s.id === userId ? { ...s, earnings: 0 } : s));
  };

  return (
    <GlobalContext.Provider value={{
      user, loginAs, logout,
      sellers, makers, orders, marketplaceProducts,
      addProduct, placeOrder, claimOrder, completeOrder, approveMaker, submitTestPrint,
      removeProduct, banUser, markPaid, renewSubscription
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
