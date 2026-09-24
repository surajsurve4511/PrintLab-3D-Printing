import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const GlobalContext = createContext();

export const useGlobal = () => useContext(GlobalContext);

const storage = {
  get: (key) => {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  },
  set: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
};

// Simple hash for PINs (not cryptographic, but much better than plain text)
const hashPin = async (pin) => {
  const encoder = new TextEncoder();
  const salt = import.meta.env.VITE_PIN_SALT || "";
  const data = encoder.encode(pin + salt);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
};

// Generate unique order ID
const generateOrderId = () => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 7);
  return `ORD-${timestamp}-${random}`.toUpperCase();
};

// Generate unique user ID
const generateUserId = () => {
  return Date.now().toString(36) + "-" + Math.random().toString(36).substring(2, 7);
};

// Max products per seller
const MAX_SELLER_PRODUCTS = 20;

const DEFAULT_OFFICIAL_PRODUCTS = [
  { t:1, e:"🤳", title:"AI Photo-to-Figure", desc:"Send clear photos and we help turn your look into a stylized 3D collectible.", price:"₹800–₹2,000", tag:"Trending Now" },
  { t:1, e:"⚔️", title:"Anime-Inspired Figures", desc:"Original anime-style characters, fan-safe inspired poses, and collectible desk figures.", price:"₹600–₹3,000", tag:"Trending Now" },
  { t:1, e:"🐾", title:"Custom Pet Statues", desc:"A personalized pet keepsake from your photos, designed for gifting and memory shelves.", price:"₹1,200–₹3,500", tag:"High Emotion" },
  { t:1, e:"😂", title:"Viral Meme Figures", desc:"Fast mini collectibles inspired by current internet moments, made while the trend is fresh.", price:"₹400–₹1,500", tag:"Trend Fast" },
  { t:2, e:"🏏", title:"Cricket Trophies", desc:"Custom trophies, team awards, player miniatures, and tournament keepsakes across Pune.", price:"₹500–₹3,500", tag:"Local Demand" },
  { t:2, e:"🪔", title:"Festival & Religious Items", desc:"PLA festive decor, small idols, temple miniatures, and seasonal home pieces.", price:"₹300–₹2,500", tag:"Seasonal" },
  { t:2, e:"💍", title:"Wedding Keepsakes", desc:"Custom couple figurines, cake toppers, invitation holders, and table gifts.", price:"₹1,500–₹6,000", tag:"Premium" },
  { t:2, e:"🎮", title:"Gaming Merch & Props", desc:"Original gaming-themed desk props, controller stands, nameplates, and setup accessories.", price:"₹600–₹2,500", tag:"Gen-Z Pick" },
  { t:2, e:"📸", title:"Creator Props & Standees", desc:"Custom 3D props for Instagram and YouTube content creators in Pune.", price:"₹800–₹4,000", tag:"Creator Collab" },
  { t:3, e:"🏢", title:"Corporate Gifting", desc:"Branded trophies, logo pieces, achievement awards for IT companies in Pune.", price:"₹500–₹10,000", tag:"B2B" },
  { t:3, e:"🍄", title:"Trending Home Décor", desc:"Mushroom lamps, geometric planters, aesthetic shelf organizers — always current.", price:"₹300–₹2,000", tag:"Home Décor" },
  { t:3, e:"🔬", title:"Education & STEM Models", desc:"Anatomy models, historical replicas, science project components for colleges.", price:"₹400–₹3,000", tag:"Education" },
  { t:4, e:"🍳", title:"Kitchen Organizers", desc:"Modular spice racks, utensil holders, sink caddies, bag clips, and lid organizers — custom colors and sizes.", price:"₹69–₹499", tag:"Kitchen" },
  { t:4, e:"🚿", title:"Bathroom Accessories", desc:"Draining soap dishes, toothbrush holders, razor stands, and shower caddies in moisture-resistant PETG.", price:"₹49–₹499", tag:"Bathroom" },
  { t:4, e:"🏠", title:"Home Organization", desc:"Cable clips, drawer dividers, shelf brackets, wall hooks, remote caddies — custom-fit to your space.", price:"₹49–₹399", tag:"Home" },
  { t:4, e:"📱", title:"Mounts & Stands", desc:"Phone stands, laptop stands, headphone stands, speaker wall mounts — designed for your exact devices.", price:"₹79–₹499", tag:"Functional" },
  { t:4, e:"🧩", title:"Gridfinity Modular Storage", desc:"Open-source modular storage system — custom baseplates and snap-in bins that perfectly fit YOUR drawers.", price:"₹69–₹599", tag:"Modular" },
  { t:4, e:"🔧", title:"Replacement Parts", desc:"Broken knob, clip, handle, or bracket? Send us a photo and we'll design and print an exact replacement.", price:"₹29–₹199", tag:"Fix It" },
  { t:4, e:"📦", title:"Bundle Packs", desc:"Kitchen Starter Kit, Bathroom Basics, Desk Setup — curated sets at bundled prices, ready to ship.", price:"₹249–₹999", tag:"Best Value" },
];

const DEFAULT_APP_SETTINGS = {
  whatsapp: "+91 9999999999",
  heroLabel: "LIVE TREND DROP STUDIO · PUNE",
  heroTitle: "PRINT\nTHE\nTREND.",
  heroCopy: "Custom 3D prints on demand — from anime figures and AI selfie statues to kitchen organizers, bathroom accessories, and modular storage. Trending collectibles or everyday essentials, if you can describe it, we can print it.",
  quoteNote: "Tell us the idea, size, deadline, and reference style. Personalised designs need extra modelling and finishing time, so premium custom work is quoted separately.",
};

export const GlobalProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(storage.get("pl_auth") || null); // { id, role }
  const [sellers, setSellers] = useState(storage.get("pl_sellers") || []);
  const [makers, setMakers] = useState(storage.get("pl_makers") || []);
  const [orders, setOrders] = useState(storage.get("pl_orders") || []);
  const [marketplaceProducts, setMarketplaceProducts] = useState(storage.get("pl_marketplace") || []);
  const [payouts, setPayouts] = useState(storage.get("pl_payouts") || []);
  const [refunds, setRefunds] = useState(storage.get("pl_refunds") || []);
  const [subscriptions, setSubscriptions] = useState(storage.get("pl_subscriptions") || []);
  const [officialProducts, setOfficialProducts] = useState(storage.get("pl_products_v1") || DEFAULT_OFFICIAL_PRODUCTS);
  const [galleryPrints, setGalleryPrints] = useState(storage.get("pl_v1") || []);
  const [appSettings, setAppSettings] = useState(storage.get("pl_settings_v1") || DEFAULT_APP_SETTINGS);

  // Cross-tab synchronization
  useEffect(() => {
    const handleStorageChange = (e) => {
      switch (e.key) {
        case "pl_auth": setAuthUser(JSON.parse(e.newValue)); break;
        case "pl_sellers": setSellers(JSON.parse(e.newValue)); break;
        case "pl_makers": setMakers(JSON.parse(e.newValue)); break;
        case "pl_orders": setOrders(JSON.parse(e.newValue)); break;
        case "pl_marketplace": setMarketplaceProducts(JSON.parse(e.newValue)); break;
        case "pl_payouts": setPayouts(JSON.parse(e.newValue)); break;
        case "pl_refunds": setRefunds(JSON.parse(e.newValue)); break;
        case "pl_subscriptions": setSubscriptions(JSON.parse(e.newValue)); break;
        case "pl_products_v1": setOfficialProducts(e.newValue ? JSON.parse(e.newValue) : DEFAULT_OFFICIAL_PRODUCTS); break;
        case "pl_v1": setGalleryPrints(e.newValue ? JSON.parse(e.newValue) : []); break;
        case "pl_settings_v1": setAppSettings(e.newValue ? JSON.parse(e.newValue) : DEFAULT_APP_SETTINGS); break;
        default: break;
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Persist to localStorage on changes
  useEffect(() => {
    storage.set("pl_auth", authUser);
    storage.set("pl_sellers", sellers);
    storage.set("pl_makers", makers);
    storage.set("pl_orders", orders);
    storage.set("pl_marketplace", marketplaceProducts);
    storage.set("pl_payouts", payouts);
    storage.set("pl_refunds", refunds);
    storage.set("pl_subscriptions", subscriptions);
    storage.set("pl_products_v1", officialProducts);
    storage.set("pl_v1", galleryPrints);
    storage.set("pl_settings_v1", appSettings);
  }, [authUser, sellers, makers, orders, marketplaceProducts, payouts, refunds, subscriptions, officialProducts, galleryPrints, appSettings]);

  // Derive the full user profile from the arrays (single source of truth)
  const user = (() => {
    if (!authUser) return null;
    if (authUser.role === "admin") return { ...authUser, name: "Administrator" };
    if (authUser.role === "seller") {
      const found = sellers.find(s => s.id === authUser.id);
      return found ? { ...found } : null;
    }
    if (authUser.role === "maker") {
      const found = makers.find(m => m.id === authUser.id);
      return found ? { ...found } : null;
    }
    return authUser;
  })();

  // If user was deleted/banned and no longer in arrays, auto-logout
  useEffect(() => {
    if (authUser && (authUser.role === "seller" || authUser.role === "maker") && !user) {
      setAuthUser(null);
    }
  }, [authUser, user]);

  // ====== AUTH ======

  const loginAs = async (name, role, pin, printerType = null) => {
    if (role === "admin") {
      setAuthUser({ id: "admin", role: "admin", name: "Administrator" });
      return { success: true };
    }

    let existing = null;
    if (role === "seller") existing = sellers.find(s => s.name === name);
    if (role === "maker") existing = makers.find(m => m.name === name);

    const pinHash = await hashPin(pin);

    if (existing) {
      // Check if banned
      if (existing.status === "banned") {
        return { success: false, error: "This account has been banned. Contact admin." };
      }
      if (existing.pinHash !== pinHash) {
        return { success: false, error: "Incorrect PIN." };
      }
      setAuthUser({ id: existing.id, role });
      return { success: true };
    }

    // Create new user
    const newUser = {
      id: generateUserId(),
      name,
      role,
      pinHash,
      status: role === "maker" ? "pending" : "active",
      testPrintImage: null,
      rating: 5.0,
      earnings: 0,
      createdAt: new Date().toISOString(),
      ...(role === "seller" ? { subscriptionEnd: Date.now() + 30 * 24 * 60 * 60 * 1000 } : {}),
      ...(role === "maker" && printerType ? { printerType } : {}),
    };

    if (role === "seller") setSellers(prev => [...prev, newUser]);
    if (role === "maker") setMakers(prev => [...prev, newUser]);
    setAuthUser({ id: newUser.id, role });
    return { success: true };
  };

  const logout = () => setAuthUser(null);

  // ====== PRODUCTS ======

  const addProduct = (product) => {
    if (!user || user.role !== "seller") return { success: false, error: "Must be a seller." };

    // Check subscription
    if (user.subscriptionEnd && Date.now() > user.subscriptionEnd) {
      return { success: false, error: "Your subscription has expired. Please renew to list products." };
    }

    // Check product limit
    const myProductCount = marketplaceProducts.filter(p => p.sellerId === user.id).length;
    if (myProductCount >= MAX_SELLER_PRODUCTS) {
      return { success: false, error: `You can list a maximum of ${MAX_SELLER_PRODUCTS} products. Delete existing products to add new ones.` };
    }

    // Validate price is numeric and positive
    const numericPrice = parseFloat(product.price);
    if (isNaN(numericPrice) || numericPrice <= 0) {
      return { success: false, error: "Price must be a positive number." };
    }

    const newProduct = {
      ...product,
      id: generateUserId(),
      sellerId: user.id,
      sellerName: user.name,
      price: numericPrice,
      approvalStatus: "pending_review", // Requires admin approval before going live
      createdAt: new Date().toISOString(),
    };

    setMarketplaceProducts(prev => [...prev, newProduct]);
    return { success: true };
  };

  const editProduct = (productId, updates) => {
    if (!user) return { success: false, error: "Not logged in." };
    let errorMsg = null;

    setMarketplaceProducts(prev => prev.map(p => {
      if (p.id !== productId) return p;
      // Only the product owner or admin can edit
      if (p.sellerId !== user.id && user.role !== "admin") return p;
      // Validate price if being updated
      if (updates.price !== undefined) {
        const numericPrice = parseFloat(updates.price);
        if (isNaN(numericPrice) || numericPrice <= 0) {
          errorMsg = "Price must be a positive number.";
          return p;
        }
        updates.price = numericPrice;
      }
      // If a seller (not admin) edits, reset approval status to prevent bait-and-switch
      const resetApproval = user.role !== "admin" ? { approvalStatus: "pending_review" } : {};
      return { ...p, ...updates, ...resetApproval, updatedAt: new Date().toISOString() };
    }));
    
    if (errorMsg) return { success: false, error: errorMsg };
    return { success: true };
  };

  const deleteProduct = (productId) => {
    if (!user) return { success: false, error: "Not logged in." };
    const product = marketplaceProducts.find(p => p.id === productId);
    if (!product) return { success: false, error: "Product not found." };
    if (product.sellerId !== user.id && user.role !== "admin") {
      return { success: false, error: "You can only delete your own products." };
    }
    setMarketplaceProducts(prev => prev.filter(p => p.id !== productId));
    return { success: true };
  };

  // ====== ORDERS ======

  const validateOrder = (product) => {
    if (!product) return { success: false, error: "No product specified." };
    if (!product.sellerId || product.sellerId === "printlab") return { success: true };
    
    const seller = sellers.find(s => s.id === product.sellerId);
    if (!seller) return { success: false, error: "Seller not found." };
    if (seller.status === "banned") return { success: false, error: "This product is currently unavailable." };
    if (seller.subscriptionEnd && Date.now() > seller.subscriptionEnd) {
      return { success: false, error: "This seller's subscription has expired. Product unavailable." };
    }
    return { success: true };
  };

  const placeOrder = (product, isRush = false, paymentId = null, buyerInfo = null) => {
    const val = validateOrder(product);
    if (!val.success) return val;

    // ANTI-SPOOFING: If this is a marketplace product, enforce the real price from our database
    let trustedProduct = { ...product };
    if (product.id && product.sellerId && product.sellerId !== "printlab") {
      const dbProduct = marketplaceProducts.find(p => p.id === product.id);
      if (dbProduct) {
        // Enforce database price and approval status — ignore client-provided price
        if (dbProduct.approvalStatus !== "approved") {
          return { success: false, error: "This product is not yet approved for sale." };
        }
        trustedProduct.price = dbProduct.price;
        trustedProduct.name = dbProduct.name;
        trustedProduct.image = dbProduct.image;
      }
    }

    // Parse price: handle both numeric values and string ranges
    let basePrice;
    if (typeof trustedProduct.price === "number") {
      basePrice = trustedProduct.price;
    } else {
      // Extract first number from price string like "₹800–₹2,000"
      const priceStr = trustedProduct.price?.toString() || "1000";
      const match = priceStr.match(/[\d,]+/);
      basePrice = match ? parseInt(match[0].replace(/,/g, ""), 10) : 1000;
    }

    if (isNaN(basePrice) || basePrice <= 0) basePrice = 1000;

    const finalPrice = isRush ? Math.round(basePrice * 1.5) : basePrice;

    // Revenue splits — use Math.floor for maker/seller, platform gets the remainder
    // This guarantees total payouts never exceed finalPrice (fixes rounding bug)
    let makerCut, sellerCut, platformCut;
    if (!trustedProduct.sellerId || trustedProduct.sellerId === "printlab") {
      // Official PrintLab product — no seller cut
      makerCut = Math.floor(finalPrice * 0.40);
      sellerCut = 0;
      platformCut = finalPrice - makerCut;
    } else {
      makerCut = Math.floor(finalPrice * 0.40);
      sellerCut = Math.floor(finalPrice * 0.10);
      platformCut = finalPrice - makerCut - sellerCut;
    }

    const newOrder = {
      id: generateOrderId(),
      product: {
        id: trustedProduct.id || null,
        name: trustedProduct.title || trustedProduct.name,
        originalPrice: basePrice,
        finalPrice,
        sellerId: trustedProduct.sellerId || null,
        image: trustedProduct.image || null,
      },
      isRush,
      status: "pending", // pending → printing → printed → quality_check → shipped → delivered → completed | cancelled | failed_print | returned
      buyerId: user?.id || "guest",
      buyerInfo: buyerInfo || {
        name: user?.name || "Guest",
        phone: null,
        address: null,
      },
      makerId: null,
      paymentId,
      // Auto-verify if admin dispatches OR if a valid Razorpay paymentId is provided
      paymentVerified: (user?.role === "admin" || !!paymentId) ? true : false,
      splits: { platform: platformCut, maker: makerCut, seller: sellerCut },
      createdAt: new Date().toISOString(),
      claimedAt: null,
      completedAt: null,
      cancelledAt: null,
      cancelReason: null,
    };

    setOrders(prev => [...prev, newOrder]);
    return { success: true, orderId: newOrder.id };
  };

  const MAX_CONCURRENT_PRINTS = 3;

  const claimOrder = (orderId) => {
    if (!user || user.role !== "maker") return { success: false, error: "Must be a maker." };

    // Check maker is approved
    const maker = makers.find(m => m.id === user.id);
    if (!maker || maker.status !== "approved") {
      return { success: false, error: "Your account must be approved before claiming orders." };
    }

    // Anti-hoarding: limit concurrent active prints per maker
    const activeJobs = orders.filter(o => o.makerId === user.id && (o.status === "printing" || o.status === "printed"));
    if (activeJobs.length >= MAX_CONCURRENT_PRINTS) {
      return { success: false, error: `You can only have ${MAX_CONCURRENT_PRINTS} active print jobs at a time. Complete or report existing jobs first.` };
    }

    let claimed = false;
    setOrders(prev => prev.map(o => {
      if (o.id === orderId && o.status === "pending") {
        claimed = true;
        return { ...o, status: "printing", makerId: user.id, claimedAt: new Date().toISOString() };
      }
      return o;
    }));
    return { success: claimed, error: claimed ? null : "Order is no longer available." };
  };

  const markOrderPrinted = (orderId) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId && o.status === "printing" && o.makerId === user?.id) {
        return { ...o, status: "printed" };
      }
      return o;
    }));
  };

  const cancelOrder = (orderId, reason = "") => {
    setOrders(prev => {
      const order = prev.find(o => o.id === orderId);
      if (!order || order.status === "completed" || order.status === "cancelled") return prev;

      // If this was a paid order, create a refund record
      if (order.paymentVerified) {
        const refundRecord = {
          id: generateUserId(),
          orderId: order.id,
          amount: order.product?.finalPrice || 0,
          paymentId: order.paymentId,
          status: "pending", // pending → refunded
          createdAt: new Date().toISOString(),
          refundedAt: null,
        };
        setRefunds(r => [...r, refundRecord]);
      }

      return prev.map(o => {
        if (o.id === orderId && o.status !== "completed" && o.status !== "cancelled") {
          return {
            ...o,
            status: "cancelled",
            cancelledAt: new Date().toISOString(),
            cancelReason: reason || "Cancelled by admin",
          };
        }
        return o;
      });
    });
  };

  const updateOrderStatus = (orderId, newStatus) => {
    const validTransitions = {
      pending: ["printing", "cancelled"],
      printing: ["printed", "failed_print", "cancelled"],
      failed_print: ["pending", "cancelled"],
      printed: ["quality_check", "cancelled"],
      quality_check: ["shipped", "printed", "cancelled"],
      shipped: ["delivered", "cancelled"],
      delivered: ["completed", "returned"],
      returned: ["cancelled"],
    };

    setOrders(prev => {
      const orderIndex = prev.findIndex(o => o.id === orderId);
      if (orderIndex === -1) return prev;
      const order = prev[orderIndex];
      
      if (!validTransitions[order.status]?.includes(newStatus)) return prev;
      
      // If moving to completed, handle payouts
      if (newStatus === "completed" && order.status !== "completed") {
        if (order.makerId) {
          setMakers(makersPrev => makersPrev.map(m =>
            m.id === order.makerId ? { ...m, earnings: (m.earnings || 0) + (order.splits?.maker || 0) } : m
          ));
        }
        if (order.product.sellerId && order.product.sellerId !== "printlab") {
          // Seller expiry check: only pay seller if their subscription was active
          const seller = sellers.find(s => s.id === order.product.sellerId);
          const sellerActive = seller && (!seller.subscriptionEnd || seller.subscriptionEnd > Date.now()) && seller.status !== "banned";
          if (sellerActive) {
            setSellers(sellersPrev => sellersPrev.map(s =>
              s.id === order.product.sellerId ? { ...s, earnings: (s.earnings || 0) + (order.splits?.seller || 0) } : s
            ));
          }
          // If seller expired/banned, their cut stays with the platform (no extra action needed)
        }
      }

      // If re-queuing a failed print, clear maker assignment
      const clearMaker = (newStatus === "pending" && order.status === "failed_print");

      const updatedOrders = [...prev];
      updatedOrders[orderIndex] = {
        ...order,
        status: newStatus,
        ...(clearMaker ? { makerId: null, claimedAt: null } : {}),
        ...(newStatus === "completed" ? { completedAt: new Date().toISOString() } : {}),
        ...(newStatus === "cancelled" ? { cancelledAt: new Date().toISOString() } : {}),
        ...(newStatus === "failed_print" ? { failedAt: new Date().toISOString() } : {}),
        ...(newStatus === "returned" ? { returnedAt: new Date().toISOString() } : {}),
      };
      return updatedOrders;
    });
  };

  const verifyPayment = (orderId) => {
    setOrders(prev => prev.map(o =>
      o.id === orderId ? { ...o, paymentVerified: true } : o
    ));
  };

  // ====== MAKER MANAGEMENT ======

  const approveMaker = (makerId) => {
    setMakers(prev => prev.map(m =>
      m.id === makerId ? { ...m, status: "approved" } : m
    ));
  };

  const rejectMaker = (makerId, reason = "") => {
    setMakers(prev => prev.map(m =>
      m.id === makerId && m.status === "pending"
        ? { ...m, status: "rejected", rejectionReason: reason || "Test print quality insufficient. Please re-submit.", testPrintImage: null }
        : m
    ));
  };

  const submitTestPrint = (imageUrl) => {
    if (!user || user.role !== "maker") return;
    setMakers(prev => prev.map(m =>
      m.id === user.id ? { ...m, testPrintImage: imageUrl, status: "pending", rejectionReason: null } : m
    ));
  };

  const rateMaker = (makerId, newRating) => {
    const clamped = Math.max(0, Math.min(5, parseFloat(newRating) || 0));
    setMakers(prev => prev.map(m =>
      m.id === makerId ? { ...m, rating: Math.round(clamped * 10) / 10 } : m
    ));
  };

  // ====== ORDER MANAGEMENT (ADMIN) ======

  const unclaimOrder = (orderId) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId && (o.status === "printing" || o.status === "failed_print")) {
        return { ...o, status: "pending", makerId: null, claimedAt: null };
      }
      return o;
    }));
  };

  const reportFailedPrint = (orderId, reason = "") => {
    if (!user || user.role !== "maker") return { success: false, error: "Must be a maker." };
    let updated = false;
    setOrders(prev => prev.map(o => {
      if (o.id === orderId && o.status === "printing" && o.makerId === user.id) {
        updated = true;
        return { ...o, status: "failed_print", failReason: reason || "Print failure reported by maker", failedAt: new Date().toISOString() };
      }
      return o;
    }));
    return { success: updated, error: updated ? null : "Order not found or not in printing status." };
  };

  // ====== ADMIN ACTIONS ======

  const removeProduct = (productId) => {
    setMarketplaceProducts(prev => prev.filter(p => p.id !== productId));
  };

  const approveProduct = (productId) => {
    setMarketplaceProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, approvalStatus: "approved" } : p
    ));
  };

  const rejectProduct = (productId, reason = "") => {
    setMarketplaceProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, approvalStatus: "rejected", rejectionReason: reason || "Product does not meet listing guidelines." } : p
    ));
  };

  const renewSubscription = (sellerId, paymentId = null, amount = 499) => {
    setSellers(prev => prev.map(s => {
      if (s.id !== sellerId) return s;
      // Extend from current end date (not from now) so they don't lose remaining days
      const currentEnd = s.subscriptionEnd || Date.now();
      const extendFrom = Math.max(Date.now(), currentEnd);
      return { ...s, subscriptionEnd: extendFrom + 30 * 24 * 60 * 60 * 1000 };
    }));

    // Record subscription payment in audit ledger
    const subRecord = {
      id: generateUserId(),
      sellerId,
      sellerName: sellers.find(s => s.id === sellerId)?.name || "Unknown",
      amount,
      paymentId: paymentId || "admin_manual",
      duration: "30_days",
      paidAt: new Date().toISOString(),
    };
    setSubscriptions(prev => [...prev, subRecord]);
  };

  const banUser = (userId, role) => {
    if (role === "maker") {
      setMakers(prev => prev.map(m =>
        m.id === userId ? { ...m, status: "banned" } : m
      ));
      // Re-assign any pending/printing orders from this maker back to the pool (don't cancel them)
      setOrders(prev => prev.map(o =>
        o.makerId === userId && (o.status === "pending" || o.status === "printing" || o.status === "failed_print")
          ? { ...o, status: "pending", makerId: null, claimedAt: null, reassignedAt: new Date().toISOString(), reassignReason: "Original maker banned" }
          : o
      ));
    }
    if (role === "seller") {
      setSellers(prev => prev.map(s =>
        s.id === userId ? { ...s, status: "banned" } : s
      ));
    }
    // If the banned user is currently logged in, log them out
    if (authUser?.id === userId) setAuthUser(null);
  };

  const unbanUser = (userId, role) => {
    if (role === "maker") {
      setMakers(prev => prev.map(m =>
        m.id === userId && m.status === "banned" ? { ...m, status: "approved" } : m
      ));
    }
    if (role === "seller") {
      setSellers(prev => prev.map(s =>
        s.id === userId && s.status === "banned" ? { ...s, status: "active" } : s
      ));
    }
  };

  const markPaid = (userId, role, method = "bank_transfer") => {
    // Read the paidAmount SYNCHRONOUSLY from current state before calling setters
    // This fixes the bug where paidAmount was always 0 due to async state setter scoping
    let paidAmount = 0;
    if (role === "maker") {
      const targetMaker = makers.find(m => m.id === userId);
      paidAmount = targetMaker?.earnings || 0;
    }
    if (role === "seller") {
      const targetSeller = sellers.find(s => s.id === userId);
      paidAmount = targetSeller?.earnings || 0;
    }

    // Now zero out the earnings
    if (role === "maker") {
      setMakers(prev => prev.map(m =>
        m.id === userId ? { ...m, earnings: 0 } : m
      ));
    }
    if (role === "seller") {
      setSellers(prev => prev.map(s =>
        s.id === userId ? { ...s, earnings: 0 } : s
      ));
    }

    // Record payout in audit trail — paidAmount is now reliably set
    if (paidAmount > 0) {
      const payoutRecord = {
        id: generateUserId(),
        userId,
        role,
        amount: paidAmount,
        method,
        paidAt: new Date().toISOString(),
        paidBy: "admin",
      };
      setPayouts(prev => [...prev, payoutRecord]);
    }
  };

  const markRefunded = (refundId) => {
    setRefunds(prev => prev.map(r =>
      r.id === refundId ? { ...r, status: "refunded", refundedAt: new Date().toISOString() } : r
    ));
  };

  // ====== DATA MANAGEMENT ======

  const exportData = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      version: "1.2",
      sellers,
      makers,
      orders,
      marketplaceProducts,
      payouts,
      refunds,
      subscriptions,
      officialProducts,
      galleryPrints,
      appSettings,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `printlab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (jsonString) => {
    try {
      const data = JSON.parse(jsonString);
      if (!data.version) return { success: false, error: "Invalid backup file." };
      if (data.sellers) setSellers(data.sellers);
      if (data.makers) setMakers(data.makers);
      if (data.orders) setOrders(data.orders);
      if (data.marketplaceProducts) setMarketplaceProducts(data.marketplaceProducts);
      if (data.payouts) setPayouts(data.payouts);
      if (data.refunds) setRefunds(data.refunds);
      if (data.subscriptions) setSubscriptions(data.subscriptions);
      if (data.officialProducts) setOfficialProducts(data.officialProducts);
      if (data.galleryPrints) setGalleryPrints(data.galleryPrints);
      if (data.appSettings) setAppSettings(data.appSettings);
      return { success: true };
    } catch (e) {
      return { success: false, error: "Failed to parse backup file: " + e.message };
    }
  };

  return (
    <GlobalContext.Provider value={{
      user, loginAs, logout,
      sellers, makers, orders, marketplaceProducts, payouts, refunds, subscriptions,
      addProduct, editProduct, deleteProduct, approveProduct, rejectProduct,
      validateOrder, placeOrder, claimOrder, markOrderPrinted, cancelOrder, updateOrderStatus, verifyPayment,
      unclaimOrder, reportFailedPrint,
      approveMaker, rejectMaker, submitTestPrint, rateMaker,
      removeProduct, banUser, unbanUser, markPaid, markRefunded, renewSubscription,
      exportData, importData,
      officialProducts, setOfficialProducts,
      galleryPrints, setGalleryPrints,
      appSettings, setAppSettings,
      MAX_SELLER_PRODUCTS, MAX_CONCURRENT_PRINTS,
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
