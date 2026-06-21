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

  const loginAs = (name, role) => {
    const newUser = { id: Date.now().toString(), name, role, status: role === "maker" ? "pending" : "active" };
    setUser(newUser);
    if (role === "seller") {
      setSellers(prev => [...prev.filter(s => s.name !== name), newUser]);
    } else if (role === "maker") {
      setMakers(prev => [...prev.filter(m => m.name !== name), newUser]);
    }
  };

  const logout = () => setUser(null);

  const addProduct = (product) => {
    setMarketplaceProducts(prev => [...prev, { ...product, id: Date.now().toString(), sellerId: user.id }]);
  };

  const placeOrder = (product) => {
    setOrders(prev => [...prev, { 
      id: Date.now().toString(), 
      product, 
      status: "pending", 
      buyerId: user?.id || "guest",
      makerId: null 
    }]);
  };

  const claimOrder = (orderId) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: "printing", makerId: user.id } : o));
  };

  const completeOrder = (orderId) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: "completed" } : o));
  };

  const approveMaker = (makerId) => {
    setMakers(prev => prev.map(m => m.id === makerId ? { ...m, status: "approved" } : m));
    // Also update the current user if they are the one being approved
    if (user?.id === makerId) {
      setUser(prev => ({ ...prev, status: "approved" }));
    }
  };

  return (
    <GlobalContext.Provider value={{
      user, loginAs, logout,
      sellers, makers, orders, marketplaceProducts,
      addProduct, placeOrder, claimOrder, completeOrder, approveMaker
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
