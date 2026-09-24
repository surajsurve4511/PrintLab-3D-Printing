import { useState, useEffect, useRef, Fragment } from "react";
import { Link } from "react-router-dom";
import { useGlobal } from "./src/context/GlobalState";
import heroImage from "./src/assets/printlab-hero.png";
import categoryImage from "./src/assets/category-showcase.png";
import kitchenImg from "./src/assets/kitchen-organizer.png";
import bathroomImg from "./src/assets/bathroom-accessory.png";
import homeImg from "./src/assets/home-organization.png";
import mountsImg from "./src/assets/mounts-stands.png";
import gridfinityImg from "./src/assets/gridfinity-storage.png";
import replacementImg from "./src/assets/replacement-parts.png";
import bundleImg from "./src/assets/bundle-packs.png";

const WA = "919766966511";
const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || "printlab2024";
const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY || "rzp_test_T5QwHW4MXbBHhB";
const CATS = ["AI Photo Figures","Anime & Manga","Pet Statues","Meme Figures","Cricket / Sports","Festival & Religious","Wedding Keepsakes","Gaming Merch","Creator Props","Corporate Gifting","Home Décor","Education & STEM","Kitchen Organization","Bathroom Accessories","Home Organization","Functional Items","Modular Storage","Replacement Parts"];

const DEFAULT_PRODUCTS = [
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

const STEPS = [
  { n:"01", title:"Tell Us What You Want", body:"Message us on WhatsApp. Share a reference photo, describe your idea, or pick from our trending catalog." },
  { n:"02", title:"We Design & Approve", body:"Our AI tools generate your 3D model. We send you a preview for approval before a single layer is printed." },
  { n:"03", title:"Print, Finish & Deliver", body:"Your piece is precision-printed, hand-finished, and delivered to you in Pune or shipped anywhere in India." },
];

const PRICING = [
  { label:"Small Detailed Figures", price:"₹600–₹1,200", note:"< 10 cm, compact display prints", c:"#FF6B1A" },
  { label:"AI Custom Figures", price:"₹800–₹2,000", note:"Photo → 3D model → Print", c:"#FF6B1A" },
  { label:"Pet Portraits", price:"₹1,500–₹3,500", note:"Lifelike from your photo", c:"#FFB800" },
  { label:"Wedding Keepsakes", price:"₹2,000–₹6,000", note:"Toppers & couple figures", c:"#FFB800" },
  { label:"Corporate Bulk", price:"₹400–₹1,500 /pc", note:"Min. 5 units, branded gifts", c:"#5BC4FF" },
  { label:"Large FDM Décor", price:"₹800–₹3,000", note:"Trophies, standees, props", c:"#5BC4FF" },
  { label:"Kitchen & Bath Items", price:"₹49–₹499", note:"Organizers, holders, racks", c:"#8CFFB8" },
  { label:"Bundle Packs", price:"₹249–₹999", note:"Curated sets, best value", c:"#8CFFB8" },
  { label:"Replacement Parts", price:"₹29–₹199", note:"Send photo → we fix it", c:"#8CFFB8" },
];

const TREND_STRIP = ["AI selfie figures", "Anime drops", "Pet statues", "IPL trophies", "Meme minis", "Wedding toppers", "Desk props", "Eco PLA idols", "Kitchen organizers", "Bathroom accessories", "Gridfinity storage", "Replacement parts"];
const TECH_SIGNALS = ["AI-assisted modeling", "CoreXY + FDM routing", "Preview before print", "Pune pickup / India shipping"];
const PRODUCT_SIGNALS = ["AI model route", "Fine detail", "Photo reference", "Trend sprint", "Bulk ready", "PLA option", "Event-ready", "Desk setup", "Creator branding", "Corporate finish", "Functional decor", "STEM accurate", "Custom-fit", "PETG durable", "Modular system", "Device-specific", "Open-source", "Photo-to-part", "Bundle deal"];
const BUYER_PATHS = [
  { title:"I want a gift", desc:"Best for birthdays, couples, pets, friends, and surprise keepsakes.", picks:"AI figures, pet statues, wedding keepsakes" },
  { title:"I saw a trend", desc:"Send the reel, meme, character style, or reference. We will tell you what is printable.", picks:"Meme minis, anime-inspired figures, creator props" },
  { title:"I need bulk", desc:"For tournaments, offices, events, colleges, and creator merchandise.", picks:"Trophies, corporate gifts, standees" },
  { title:"I have a custom idea", desc:"Describe size, use case, deadline, color, and quantity. Premium work gets a custom quote.", picks:"Functional parts, decor, STEM models" },
  { title:"I need home essentials", desc:"Kitchen organizers, bathroom accessories, storage solutions — custom-fit to your space and color preferences.", picks:"Kitchen organizers, bathroom accessories, Gridfinity storage" },
  { title:"Something broke at home", desc:"Send a photo of the broken part — knob, clip, handle, bracket. We design and print an exact replacement.", picks:"Replacement parts, functional items" },
];
const TREND_RADAR = [
  { label:"Reels to Reality", hook:"Send us a reel/reference. We shortlist what can become a print.", c:"#FF6B1A" },
  { label:"Gift Drop", hook:"Personalized figures, pet keepsakes, couple minis, and desk pieces.", c:"#FFB800" },
  { label:"Campus + Creator", hook:"Props, nameplates, logos, content-table pieces, and merch trials.", c:"#5BC4FF" },
  { label:"Bulk Moments", hook:"Trophies, awards, festive gifts, team tokens, and event souvenirs.", c:"#8CFFB8" },
];
const OFFER_PACKS = [
  { name:"Starter Gift", price:"From ₹799", desc:"Small custom piece for birthdays, desks, friends, or first-time orders.", best:"Fast decision" },
  { name:"Creator Kit", price:"Quote-based", desc:"Logo prop, desk object, miniature standee, or background piece for content.", best:"Content-ready" },
  { name:"Event Pack", price:"Bulk quote", desc:"Trophies, table gifts, name tags, awards, or tournament mementos.", best:"B2B friendly" },
  { name:"Kitchen Starter Kit", price:"₹299", desc:"Sponge holder + bag clips (6) + modular spice rack — everything to start organizing your kitchen.", best:"Most Popular" },
  { name:"Bathroom Basics", price:"₹249", desc:"Draining soap dish + toothbrush holder + razor stand in matching colors.", best:"Quick Setup" },
  { name:"Desk Setup", price:"₹399", desc:"Phone stand + headphone stand + cable clips (8) + pen organizer for the perfect workspace.", best:"WFH Essential" },
];
const SHOP_MODES = [
  { id:"all", label:"All Prints", titles:[] },
  { id:"trend", label:"Trending", titles:["AI Photo-to-Figure","Anime-Inspired Figures","Viral Meme Figures","Gaming Merch & Props"] },
  { id:"gift", label:"Gift Ready", titles:["AI Photo-to-Figure","Custom Pet Statues","Wedding Keepsakes","Trending Home Décor"] },
  { id:"bulk", label:"Bulk / Event", titles:["Cricket Trophies","Festival & Religious Items","Corporate Gifting","Creator Props & Standees"] },
  { id:"study", label:"Home / STEM", titles:["Trending Home Décor","Education & STEM Models","Gaming Merch & Props","Festival & Religious Items"] },
  { id:"kitchen", label:"Kitchen & Bath", titles:["Kitchen Organizers","Bathroom Accessories","Bundle Packs"] },
  { id:"home", label:"Home Essentials", titles:["Home Organization","Mounts & Stands","Gridfinity Modular Storage","Replacement Parts"] },
];
const ORDER_HINTS = ["Pick a product", "Send size + reference", "Approve preview", "Print + deliver"];
const FAQS = [
  ["What should I send?", "Photos, reference links, size, quantity, deadline, and where you plan to use the print."],
  ["Do I approve before printing?", "Yes. For custom work, we share a preview or direction before committing printer time."],
  ["Why do custom designs cost more?", "They need modelling, cleanup, slicing, test fit, finishing, and sometimes failed-print allowance."],
  ["Can simple ideas be fast-tracked?", "Yes. Simple, small, low-risk prints can move faster. Complex pieces need proper quoting."],
  ["Are kitchen prints food-safe?", "Our kitchen items are organizers and holders, not direct food-contact surfaces. For items near food, we use PETG with food-grade coatings."],
  ["Can you make exact-fit items for my drawers?", "Yes! Send us measurements and photos. We design custom organizers that fit your specific drawers, shelves, and cabinets."],
  ["Do you supply to retail stores?", "Absolutely. We offer wholesale pricing for retail partners. Contact us on WhatsApp for bulk and retail partnership pricing."],
];
const DEFAULT_SETTINGS = {
  whatsapp: WA,
  heroLabel: "LIVE TREND DROP STUDIO · PUNE",
  heroTitle: "PRINT\nTHE\nTREND.",
  heroCopy: "Custom 3D prints on demand — from anime figures and AI selfie statues to kitchen organizers, bathroom accessories, and modular storage. Trending collectibles or everyday essentials, if you can describe it, we can print it.",
  quoteNote: "Tell us the idea, size, deadline, and reference style. Personalised designs need extra modelling and finishing time, so premium custom work is quoted separately.",
};

// storage moved to GlobalState

export default function Home() {
  const { user, logout, marketplaceProducts, placeOrder, validateOrder, sellers, orders, officialProducts, setOfficialProducts, galleryPrints, setGalleryPrints, appSettings, setAppSettings } = useGlobal();
  const [screen, setScreen] = useState("site");
  const [rushOrder, setRushOrder] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwErr, setPwErr] = useState(false);

  const [form, setForm] = useState({ name:"", cat:CATS[0], desc:"", img:"" });
  const [quote, setQuote] = useState({ name:"", phone:"", category:CATS[0], size:"", deadline:"", idea:"" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState(null);
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerAddress, setBuyerAddress] = useState("");
  const [buyerPincode, setBuyerPincode] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [trackOrderId, setTrackOrderId] = useState("");
  const taps = useRef(0); const tapT = useRef(null); const fileRef = useRef(null);

  // Parse price from a string like "₹800–₹2,000" → extract first number
  const parsePrice = (priceInput) => {
    if (typeof priceInput === "number") return priceInput;
    const str = priceInput?.toString() || "1000";
    const match = str.match(/[\d,]+/);
    return match ? parseInt(match[0].replace(/,/g, ""), 10) : 1000;
  };

  const handleCheckout = (p) => {
    const val = validateOrder(p);
    if (!val.success) {
      alert(`Cannot proceed: ${val.error}`);
      return;
    }
    setCheckoutProduct(p);
  };

  const confirmCheckout = () => {
    if (!buyerName.trim() || !buyerPhone.trim() || !buyerAddress.trim()) {
      alert("Please fill in your name, phone number, and delivery address.");
      return;
    }
    const p = checkoutProduct;
    const basePrice = parsePrice(p.price);
    const finalPrice = rushOrder ? Math.round(basePrice * 1.5) : basePrice;
    const buyerInfo = { name: buyerName, phone: buyerPhone, address: buyerAddress + (buyerPincode ? `, PIN: ${buyerPincode}` : "") };

    const options = {
      key: RAZORPAY_KEY,
      amount: finalPrice * 100,
      currency: "INR",
      name: "PrintLab Pune",
      description: p.title || p.name,
      handler: function (response) {
        const result = placeOrder(p, rushOrder, response.razorpay_payment_id, buyerInfo);
        if (result?.success) {
          setOrderSuccess({ orderId: result.orderId, paymentId: response.razorpay_payment_id });
          setCheckoutProduct(null);
          setBuyerName(""); setBuyerPhone(""); setBuyerAddress(""); setBuyerPincode("");
        } else {
          alert(`Payment received but order creation failed: ${result?.error || "Unknown error"}. Contact us on WhatsApp with payment ID: ${response.razorpay_payment_id}`);
        }
      },
      prefill: {
        name: buyerName,
        contact: buyerPhone
      },
      theme: {
        color: "#FF6B1A"
      }
    };
    
    if (window.Razorpay) {
      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } else {
      alert("Razorpay SDK not loaded. Please check your connection.");
    }
  };

  const [shopModeState, setShopMode] = useState("all");
  const save = async (arr) => { setGalleryPrints(arr); };
  const saveProducts = async (arr) => { setOfficialProducts(arr); };
  const saveSettings = async (obj) => { setAppSettings({ ...appSettings, ...obj }); };

  const addPrint = async () => {
    if (!form.name || !form.img) return;
    setSaving(true);
    await save([...galleryPrints, { id: Date.now().toString(), name:form.name, cat:form.cat, desc:form.desc, img:form.img, at: new Date().toISOString() }]);
    setForm({ name:"", cat:CATS[0], desc:"", img:"" });
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 3000);
  };

  const handleFile = (e) => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 2097152) { alert("Max 2MB. Try a smaller image or paste a URL."); return; }
    const r = new FileReader(); r.onload = ev => setForm(p => ({ ...p, img: ev.target.result })); r.readAsDataURL(f);
  };

  const logoTap = () => { taps.current++; clearTimeout(tapT.current); tapT.current = setTimeout(() => { taps.current = 0; }, 1800); if (taps.current >= 5) { taps.current = 0; setScreen("admin"); } };
  const login = () => { if (pw === ADMIN_PASS) { setAuthed(true); setPwErr(false); } else { setPwErr(true); } };
  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
  const waNumber = (appSettings.whatsapp || WA).replace(/\D/g, "");
  const waLink = `https://wa.me/${waNumber}?text=Hi%20PrintLab%20Pune!%20I'd%20like%20to%20order%20a%20custom%203D%20print.`;
  const waLinkFor = (product, isRush) => {
    const baseP = parsePrice(product.price);
    const finalP = isRush ? Math.round(baseP * 1.5) : baseP;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi PrintLab Pune! I want to order: ${product.title}.\nBudget range seen on site: ₹${finalP} ${isRush ? "(RUSH ORDER)" : ""}\nSize:\nQuantity:\nColour/style:\nDeadline:\nReference photo/link:`)}`;
  };
  const waText = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  const quoteLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi PrintLab Pune! I want a custom 3D print.\nName: ${quote.name || "-"}\nPhone: ${quote.phone || "-"}\nCategory: ${quote.category}\nSize: ${quote.size || "-"}\nDeadline: ${quote.deadline || "-"}\nIdea/reference: ${quote.idea || "-"}`)}`;
  const imgPos = (i) => `${(i % 4) * 33.333}% ${Math.floor(i / 4) * 50}%`;
  const tier4Images = { 12: kitchenImg, 13: bathroomImg, 14: homeImg, 15: mountsImg, 16: gridfinityImg, 17: replacementImg, 18: bundleImg };
  const getTier4Image = (index) => tier4Images[index] || "";
  
  const validMarketplaceProducts = (marketplaceProducts || []).filter(mp => {
    const seller = sellers.find(s => s.id === mp.sellerId);
    if (!seller) return false;
    if (seller.status === "banned") return false;
    if (seller.subscriptionEnd && Date.now() > seller.subscriptionEnd) return false;
    if (mp.approvalStatus && mp.approvalStatus !== "approved") return false;
    return true;
  });
  const officialWithImages = (officialProducts || []).map((p, idx) => ({
    ...p,
    image: p.image || getTier4Image(idx)
  }));
  const allProducts = [...officialWithImages, ...validMarketplaceProducts.map(mp => ({ t:1, e:"🛒", title: mp.name, desc: "Marketplace Item", price: "₹" + mp.price, tag: "Seller Product", image: mp.image, sellerId: mp.sellerId, id: mp.id }))];
  const cats = Array.from(new Set(allProducts.map(p => p.tag)));
  const visibleProducts = shopModeState === "all" ? allProducts : allProducts.filter(p => p.tag === shopModeState);

  const tierMeta = {
    1: { label:"🔥 Tier 1 — Hot Right Now", pc:"#FF6B1A", bg:"rgba(255,107,26,.1)", bd:"rgba(255,107,26,.22)" },
    2: { label:"📈 Tier 2 — Strong Demand", pc:"#FFB800", bg:"rgba(255,184,0,.1)", bd:"rgba(255,184,0,.22)" },
    3: { label:"💼 Tier 3 — B2B & Steady", pc:"#5BC4FF", bg:"rgba(91,196,255,.1)", bd:"rgba(91,196,255,.22)" },
    4: { label:"🏡 Everyday Essentials", pc:"#8CFFB8", bg:"rgba(140,255,184,.1)", bd:"rgba(140,255,184,.22)" },
  };

  const ERR_IMG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23141414' width='200' height='200'/%3E%3Ctext y='50%25' x='50%25' text-anchor='middle' dy='.3em' fill='%23444' font-family='sans-serif' font-size='12'%3ENo image%3C/text%3E%3C/svg%3E`;

  /* -------- WEBSITE -------- */
  if (screen === "site") return (
    <div className="plGrid" style={{ background:"#0A0A0A", minHeight:"100vh" }}>

      {/* HERO */}
      <section className="plHero">
        <div className="plHeroIn">
          <div className="plHeroCopy">
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,107,26,.1)", border:"1px solid rgba(255,107,26,.28)", borderRadius:100, padding:"7px 16px", marginBottom:26 }}>
              <span className="plDot" />
              <span className="plB" style={{ fontSize:12, color:"#FFB08A", letterSpacing:1, fontWeight:700 }}>{appSettings.heroLabel}</span>
            </div>
            <h1 className="plD" style={{ fontSize:"clamp(42px,7vw,92px)", color:"#EDEDED", lineHeight:0.9, letterSpacing:-2, marginBottom:16 }}>
              {appSettings.heroTitle.split('\n').map((line, i) => (
                <Fragment key={i}>{line}<br/></Fragment>
              ))}
            </h1>
            <p className="plB" style={{ fontSize:"clamp(14px,2vw,16px)", color:"#777", lineHeight:1.8, marginBottom:32, maxWidth:520 }}>
              {appSettings.heroCopy}
            </p>
            <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
              <a className="plBtn" href={waLink} target="_blank" style={{ fontSize:15, padding:"14px 28px" }}>💬 Start Your Order</a>
              <button className="plOut" onClick={() => scroll("products")} style={{ fontSize:15, padding:"14px 28px" }}>Shop Trending Prints</button>
            </div>
            <div className="plHeroStats">
              {[["2","Printers"],["40+","Products"],["19","Categories"],["Pune","Based"]].map(([n,l]) => (
                <div key={l} className="plHeroStat"><div className="plS" style={{ fontSize:33, color:"#FF6B1A", lineHeight:1, fontWeight:800 }}>{n}</div><div className="plB" style={{ fontSize:12, color:"#8A8A8A", marginTop:5 }}>{l}</div></div>
              ))}
            </div>
          </div>
          <div className="plOrderPanel">
            <div className="plD" style={{ fontSize:11, color:"#FF6B1A", letterSpacing:2, marginBottom:14 }}>FAST ORDER</div>
            <div className="plB" style={{ fontSize:22, color:"#EDEDED", fontWeight:700, marginBottom:8 }}>What are you printing?</div>
            <p className="plB" style={{ color:"#888", fontSize:13, lineHeight:1.7, marginBottom:18 }}>Pick a trending category and send the order brief straight to WhatsApp.</p>
            <div style={{ display:"grid", gap:9 }}>
              {officialProducts.slice(0,4).map(p => (
                <a key={p.title} href={waLinkFor(p)} target="_blank" className="plGhost" style={{ justifyContent:"space-between" }}>
                  <span>{p.e} {p.title}</span>
                  <span style={{ color:"#FF6B1A" }}>{p.price}</span>
                </a>
              ))}
            </div>
            <button className="plOut" onClick={() => scroll("products")} style={{ width:"100%", justifyContent:"center", marginTop:14, padding:"12px 16px" }}>Browse all categories</button>
          </div>
        </div>
        <div className="plTrendTape" aria-hidden="true">
          <div className="plTrendTapeInner">
            {[...TREND_STRIP, ...TREND_STRIP].map((t, i) => <span className="plTrendItem" key={`${t}-${i}`}><b>Now Printing</b> / {t}</span>)}
          </div>
        </div>
      </section>

      <div className="plTechBand">
        <div className="plTechBandIn">
          {TECH_SIGNALS.map((x) => (
            <div key={x} className="plTechChip">
              <i />
              <span className="plB" style={{ color:"#D8D8D8", fontSize:13, fontWeight:700 }}>{x}</span>
            </div>
          ))}
        </div>
      </div>

      {/* TREND RADAR */}
      <section className="plSection">
        <div className="plShell">
          <div className="plRadarGrid">
            <div className="plRadarMain">
              <span className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4 }}>PUNE TREND RADAR</span>
              <h2 className="plD" style={{ fontSize:"clamp(30px,4.5vw,56px)", color:"#EDEDED", marginTop:14, marginBottom:18, lineHeight:1.08 }}>See It Online. <span style={{ color:"#FF6B1A" }}>Print It First.</span></h2>
              <p className="plB" style={{ color:"#888", fontSize:16, lineHeight:1.85, maxWidth:640, marginBottom:26 }}>Pune moves fast: college fests, creator reels, anime drops, cricket tournaments, weddings, and office events. PrintLab turns references into objects people can gift, show, and share.</p>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                <a className="plBtn" href={waText("Hi PrintLab Pune! I saw a trend and want to know if it can be 3D printed. Reference: ")} target="_blank">Send Trend Reference</a>
                <button className="plOut" onClick={() => scroll("products")}>Browse Categories</button>
              </div>
            </div>
            <div className="plRadarList">
              {TREND_RADAR.map((item) => (
                <div key={item.label} className="plRadarItem">
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                    <span style={{ width:9, height:9, borderRadius:99, background:item.c, boxShadow:`0 0 18px ${item.c}` }} />
                    <div className="plB" style={{ color:"#EDEDED", fontSize:16, fontWeight:800 }}>{item.label}</div>
                  </div>
                  <p className="plB" style={{ color:"#777", fontSize:13, lineHeight:1.75 }}>{item.hook}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRINTERS */}
      <section className="plSection">
        <div className="plShell">
        <span className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4 }}>OUR MACHINES</span>
        <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:44 }}>Two Printers. <span style={{ color:"#FF6B1A" }}>One Studio.</span></h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:24 }}>
          {[
            { name:"CENTAURI CARBON BY ELEGOO", sub:"Enclosed CoreXY FDM Printer", ic:"💎", col:"#FF6B1A", bg:"#1C1006", border:"rgba(255,107,26,.3)", shadow:"rgba(255,107,26,.07)", desc:"High-speed enclosed FDM output for polished prototypes, strong functional parts, display figures, and premium custom pieces.", tags:["Fast Prints","Functional Parts","Figures","Premium Finish"] },
            { name:"NEPTUNE BY ELEGOO", sub:"FDM Printer", ic:"🔧", col:"#5BC4FF", bg:"#06101C", border:"rgba(91,196,255,.25)", shadow:null, desc:"Reliable FDM production for larger builds, décor pieces, trophies, standees, and practical parts designed for everyday use.", tags:["Trophies","Home Décor","Prototypes","Large Models"] },
          ].map(p => (
            <div key={p.name} style={{ background:`linear-gradient(145deg,#141414,${p.bg})`, border:`1px solid ${p.border}`, borderRadius:16, padding:"36px 32px", ...(p.shadow ? { boxShadow:`0 0 40px ${p.shadow}` } : {}) }}>
              <div style={{ fontSize:44, marginBottom:18 }}>{p.ic}</div>
              <div className="plD" style={{ fontSize:10, color:p.col, letterSpacing:3, marginBottom:10 }}>{p.name}</div>
              <div className="plB" style={{ fontSize:22, fontWeight:700, color:"#EDEDED", marginBottom:14 }}>{p.sub}</div>
              <p className="plB" style={{ fontSize:14, color:"#777", lineHeight:1.9, marginBottom:24 }}>{p.desc}</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {p.tags.map(t => <span key={t} className="plB" style={{ background:`${p.col}12`, color:p.col, border:`1px solid ${p.col}28`, padding:"4px 12px", borderRadius:100, fontSize:12 }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="plSection">
        <div className="plShell">
        <div className="plSectionHead">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", width: "100%", flexWrap: "wrap", gap: 16 }}>
            <div>
              <span className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4 }}>SHOP THE TREND</span>
              <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:10 }}>Ready to Order.</h2>
              <p className="plB" style={{ color:"#777", fontSize:15, maxWidth:620, lineHeight:1.7 }}>Filter by shopping mood, then tap any product to open WhatsApp with a ready order brief.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
              <a className="plBtn" href={waLink} target="_blank">💬 Custom Request</a>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,107,26,0.1)", padding: "10px 16px", borderRadius: 8, border: "1px solid rgba(255,107,26,0.2)" }}>
                <input 
                  type="checkbox" 
                  id="rushMode" 
                  checked={rushOrder} 
                  onChange={(e) => setRushOrder(e.target.checked)} 
                  style={{ width: 18, height: 18, accentColor: "#FF6B1A", cursor: "pointer" }}
                />
                <label htmlFor="rushMode" className="plB" style={{ color: "#FF6B1A", fontSize: 14, cursor: "pointer", fontWeight: "bold" }}>
                  🚀 Rush Order (24h) +50%
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="plFilterRail" aria-label="Shop filters">
          <button className={shopModeState === "all" ? "plBtn" : "plGhost"} onClick={() => setShopMode("all")}>All</button>
          {cats.map(c => (
            <button key={c} className={shopModeState === c ? "plBtn" : "plGhost"} onClick={() => setShopMode(c)}>{c}</button>
          ))}
        </div>
        <div className="plOrderHint">
          {ORDER_HINTS.map((hint, i) => <div key={hint}><b>{String(i + 1).padStart(2,"0")}</b>{hint}</div>)}
        </div>
        <div className="plProductGrid">
          {visibleProducts.map((p, i) => (
            <div key={p.title || p.id} className="plCard">
              <div className="plProductImage" style={p.image ? { backgroundImage: `url(${p.image})`, backgroundSize: "cover", backgroundPosition: "center" } : { backgroundPosition: imgPos(i) }} />
              <div style={{ display:"flex", justifyContent:"space-between", gap:12, alignItems:"flex-start", marginBottom:14 }}>
                <span className="plB" style={{ background:"rgba(255,107,26,0.1)", color:"#FF6B1A", border:"1px solid rgba(255,107,26,0.2)", padding:"4px 10px", borderRadius:100, fontSize:11, whiteSpace:"nowrap" }}>{p.tag}</span>
              </div>
              <div className="plB" style={{ fontWeight:800, fontSize:17, color:"#EDEDED", marginBottom:8 }}>{p.title}</div>
              <p className="plB" style={{ fontSize:13, color:"#777", lineHeight:1.8, marginBottom:18 }}>{p.desc}</p>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:2 }}>
                <span className="plB" style={{ color:"#555", fontSize:11, textTransform:"uppercase", letterSpacing:1 }}>Starting range</span>
                <span className="plS" style={{ fontSize:19, color:"#FF6B1A", fontWeight:800 }}>{p.price}</span>
              </div>
              <div className="plProductActions">
                <button className="plBtn" onClick={() => handleCheckout(p)} style={{ flex:1, justifyContent:"center", padding:"11px 13px" }}>{rushOrder ? "🚀 Rush Order" : "Order"}</button>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* BUYER PATHS */}
      <section className="plSection">
        <div className="plShell">
          <div className="plSectionHead">
            <div>
              <span className="plD" style={{ fontSize:10, color:"#5BC4FF", letterSpacing:4 }}>NOT SURE WHAT TO PRINT?</span>
              <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:10 }}>Start With <span style={{ color:"#5BC4FF" }}>Your Reason.</span></h2>
              <p className="plB" style={{ color:"#777", fontSize:15, maxWidth:650, lineHeight:1.7 }}>Most buyers do not know the print category. They know the occasion, trend, or problem. Pick the closest route and message with context.</p>
            </div>
            <button className="plOut" onClick={() => scroll("custom")}>Send a Brief</button>
          </div>
          <div className="plPathGrid">
            {BUYER_PATHS.map((path) => (
              <div key={path.title} className="plPath">
                <div className="plB" style={{ color:"#EDEDED", fontSize:18, fontWeight:800, marginBottom:10 }}>{path.title}</div>
                <p className="plB" style={{ color:"#777", fontSize:13, lineHeight:1.75, marginBottom:18 }}>{path.desc}</p>
                <div className="plSpecRow" style={{ marginTop:"auto", marginBottom:16 }}>
                  {path.picks.split(", ").map(x => <span key={x} className="plSpec">{x}</span>)}
                </div>
                <a className="plGhost" href={waText(`Hi PrintLab Pune! ${path.title}. I want help choosing a 3D print. My use case is: `)} target="_blank" style={{ justifyContent:"center" }}>Ask for suggestions</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFER PACKS */}
      <section className="plSection">
        <div className="plShell">
          <div className="plSectionHead">
            <div>
              <span className="plD" style={{ fontSize:10, color:"#FFB800", letterSpacing:4 }}>READY-TO-BUY PACKS</span>
              <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:10 }}>Make The First Order <span style={{ color:"#FFB800" }}>Easy.</span></h2>
              <p className="plB" style={{ color:"#777", fontSize:15, maxWidth:660, lineHeight:1.7 }}>Custom printing can feel confusing. These packs give buyers a simple starting point while still keeping premium custom work quote-based.</p>
            </div>
            <a className="plBtn" href={waText("Hi PrintLab Pune! I want help choosing the right order pack.")} target="_blank">Pick My Pack</a>
          </div>
          <div className="plOfferGrid">
            {OFFER_PACKS.map((pack) => (
              <div key={pack.name} className="plOffer">
                <span className="plSpec" style={{ width:"fit-content", marginBottom:18 }}>{pack.best}</span>
                <div className="plB" style={{ color:"#EDEDED", fontSize:22, fontWeight:800, marginBottom:8 }}>{pack.name}</div>
                <div className="plS" style={{ color:"#FF6B1A", fontSize:32, fontWeight:800, marginBottom:12 }}>{pack.price}</div>
                <p className="plB" style={{ color:"#777", fontSize:14, lineHeight:1.8, marginBottom:22 }}>{pack.desc}</p>
                <a className="plGhost" href={waText(`Hi PrintLab Pune! I am interested in the ${pack.name} pack. My idea is: `)} target="_blank" style={{ marginTop:"auto", justifyContent:"center" }}>Ask for this pack</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="process" className="plSection">
        <div className="plShell">
        <span className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4 }}>PROCESS</span>
        <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:48 }}>How It <span style={{ color:"#FF6B1A" }}>Works.</span></h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:24 }}>
          {STEPS.map(s => (
            <div key={s.n} style={{ background:"#141414", border:"1px solid rgba(255,107,26,.1)", borderRadius:14, padding:"32px", position:"relative", overflow:"hidden" }}>
              <div className="plS" style={{ position:"absolute", top:8, right:18, fontSize:90, color:"rgba(255,107,26,.05)", lineHeight:1, fontWeight:800, userSelect:"none" }}>{s.n}</div>
              <div className="plS" style={{ fontSize:13, color:"#FF6B1A", fontWeight:700, letterSpacing:2, marginBottom:18 }}>{s.n}</div>
              <div className="plB" style={{ fontSize:18, fontWeight:700, color:"#EDEDED", marginBottom:12 }}>{s.title}</div>
              <p className="plB" style={{ fontSize:14, color:"#777", lineHeight:1.9 }}>{s.body}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* CUSTOM REQUEST */}
      <section id="custom" className="plSection">
        <div className="plShell">
          <div className="plQuoteGrid">
            <div>
              <span className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4 }}>CUSTOM PRINTS</span>
              <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:16 }}>Got a Weird Idea? <span style={{ color:"#FF6B1A" }}>Send It.</span></h2>
              <p className="plB" style={{ color:"#888", fontSize:15, lineHeight:1.8, marginBottom:22 }}>{appSettings.quoteNote}</p>
              <div style={{ display:"grid", gap:12 }}>
                {["Reference photo or sketch helps", "Size and deadline decide the quote", "We confirm feasibility before printing"].map(x => (
                  <div key={x} className="plGhost" style={{ justifyContent:"flex-start", cursor:"default" }}>✓ {x}</div>
                ))}
              </div>
            </div>
            <div className="plQuoteBox">
              <div style={{ display:"grid", gridTemplateColumns:"repeat(2,minmax(0,1fr))", gap:12, marginBottom:12 }}>
                <input className="plInp" placeholder="Your name" value={quote.name} onChange={e => setQuote(q => ({ ...q, name:e.target.value }))} />
                <input className="plInp" placeholder="Phone optional" value={quote.phone} onChange={e => setQuote(q => ({ ...q, phone:e.target.value }))} />
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,minmax(0,1fr))", gap:12, marginBottom:12 }}>
                <select className="plInp" value={quote.category} onChange={e => setQuote(q => ({ ...q, category:e.target.value }))}>{CATS.map(c => <option key={c} value={c}>{c}</option>)}</select>
                <input className="plInp" placeholder="Size e.g. 10 cm" value={quote.size} onChange={e => setQuote(q => ({ ...q, size:e.target.value }))} />
                <input className="plInp" placeholder="Deadline" value={quote.deadline} onChange={e => setQuote(q => ({ ...q, deadline:e.target.value }))} />
              </div>
              <textarea className="plInp" placeholder="Describe your idea. Mention reference style, quantity, color, and use case." value={quote.idea} onChange={e => setQuote(q => ({ ...q, idea:e.target.value }))} style={{ minHeight:110, resize:"vertical", marginBottom:14 }} />
              <a className="plBtn" href={quoteLink} target="_blank" style={{ width:"100%", justifyContent:"center" }}>💬 Send Custom Request</a>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="plSection">
        <div className="plShell">
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:48, flexWrap:"wrap", gap:16 }}>
          <div>
            <span className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4 }}>GALLERY</span>
            <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12 }}>Fresh <span style={{ color:"#FF6B1A" }}>Prints.</span></h2>
          </div>
          <a className="plBtn" href={waLink} target="_blank">Order Yours →</a>
        </div>
        {galleryPrints.length === 0 ? (
          <div style={{ textAlign:"center", padding:"80px 20px", border:"1px dashed rgba(255,107,26,.14)", borderRadius:16 }}>
            <div style={{ fontSize:52, marginBottom:16 }}>🖨</div>
            <div className="plB" style={{ fontSize:18, color:"#555", marginBottom:8 }}>Gallery warming up</div>
            <div className="plB" style={{ fontSize:14, color:"#3A3A3A" }}>First prints are on their way — check back soon.</div>
          </div>
        ) : (
          <div className="plGalleryGrid">
            {galleryPrints.map(p => (
              <div key={p.id} className="plCard" style={{ padding:10 }}>
                <div style={{ position:"relative", background:"#1A1A1A", borderRadius:10, aspectRatio:"1/1", overflow:"hidden", marginBottom:14 }}>
                  <img src={p.img} style={{ width:"100%", height:"100%", objectFit:"cover", filter:"contrast(1.1) saturate(1.1)" }} />
                  <div style={{ position:"absolute", top:10, left:10, background:"rgba(0,0,0,0.8)", padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:700, color:"#EDEDED", backdropFilter:"blur(4px)" }}>{p.cat}</div>
                </div>
                <div style={{ padding:"0 6px 6px" }}>
                  <div className="plB" style={{ fontSize:16, fontWeight:700, color:"#EDEDED", marginBottom:6 }}>{p.name}</div>
                  <div className="plB" style={{ fontSize:13, color:"#666", lineHeight:1.6, marginBottom:14 }}>{p.desc}</div>
                  <a className="plBtn" href={waText(`Hi PrintLab! I want to order this from your gallery: ${p.name}`)} target="_blank" style={{ width:"100%", justifyContent:"center" }}>Order This</a>
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="plSection">
        <div className="plShell">
        <span className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4 }}>PRICING</span>
        <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:10 }}>Transparent <span style={{ color:"#FF6B1A" }}>Pricing.</span></h2>
        <p className="plB" style={{ color:"#555", marginBottom:48, fontSize:15 }}>Custom work. Fair prices. No surprises.</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))", gap:20 }}>
          {PRICING.map(item => (
            <div key={item.label} style={{ background:"#141414", border:"1px solid rgba(255,107,26,.08)", borderRadius:12, padding:"24px 22px", transition:"border-color .3s,background .3s" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,107,26,.25)"; e.currentTarget.style.background = "#191919"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,107,26,.08)"; e.currentTarget.style.background = "#141414"; }}>
              <div className="plB" style={{ fontSize:13, color:"#666", marginBottom:8 }}>{item.label}</div>
              <div className="plS" style={{ fontSize:26, color:item.c, fontWeight:800, marginBottom:6 }}>{item.price}</div>
              <div className="plB" style={{ fontSize:12, color:"#444" }}>{item.note}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop:28, background:"rgba(255,107,26,.04)", border:"1px solid rgba(255,107,26,.1)", borderRadius:12, padding:"18px 22px", display:"flex", alignItems:"center", gap:14 }}>
          <span style={{ fontSize:22, flexShrink:0 }}>💡</span>
          <p className="plB" style={{ fontSize:14, color:"#777", lineHeight:1.8 }}><strong style={{ color:"#EDEDED" }}>Not sure about pricing?</strong> Send your idea with size, deadline, and reference photos. Simple prints stay affordable; personalised designs cost more because they need extra modelling and finishing.</p>
        </div>
        </div>
      </section>

      {/* TRUST / FAQ */}
      <section className="plSection">
        <div className="plShell">
          <div className="plSectionHead">
            <div>
              <span className="plD" style={{ fontSize:10, color:"#FFB800", letterSpacing:4 }}>BUY WITH CLARITY</span>
              <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:10 }}>No Guesswork. <span style={{ color:"#FFB800" }}>Clear Next Steps.</span></h2>
              <p className="plB" style={{ color:"#777", fontSize:15, maxWidth:640, lineHeight:1.7 }}>Custom 3D printing depends on size, detail, material, finish, and urgency. We keep the process clear before taking the job ahead.</p>
            </div>
            <a className="plBtn" href={waText("Hi PrintLab Pune! I want to understand pricing and feasibility for a 3D print.")} target="_blank">Ask Feasibility</a>
          </div>
          <div className="plFAQGrid">
            {FAQS.map(([q,a]) => (
              <div key={q} className="plFAQ">
                <div className="plB" style={{ color:"#EDEDED", fontSize:16, fontWeight:800, marginBottom:8 }}>{q}</div>
                <p className="plB" style={{ color:"#777", fontSize:13, lineHeight:1.8 }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RETAIL PARTNERS */}
      <section className="plSection">
        <div className="plShell">
          <div style={{ background:"linear-gradient(145deg,#0E1A0E,#0E0E0E)", border:"1px solid rgba(140,255,184,.2)", borderRadius:20, padding:"56px 48px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:"50%", right:"0", transform:"translateY(-50%)", width:300, height:200, background:"radial-gradient(ellipse,rgba(140,255,184,.08) 0%,transparent 70%)", pointerEvents:"none" }} />
            <div style={{ position:"relative", display:"grid", gridTemplateColumns:"1.2fr .8fr", gap:40, alignItems:"center" }}>
              <div>
                <span className="plD" style={{ fontSize:10, color:"#8CFFB8", letterSpacing:4 }}>FOR RETAIL STORES</span>
                <h2 className="plD" style={{ fontSize:"clamp(26px,3.5vw,44px)", color:"#EDEDED", marginTop:12, marginBottom:16 }}>Stock <span style={{ color:"#8CFFB8" }}>3D Printed</span> Home Essentials</h2>
                <p className="plB" style={{ color:"#777", fontSize:15, lineHeight:1.85, marginBottom:24 }}>We supply kitchen organizers, bathroom accessories, storage solutions, and home essentials at wholesale prices. Custom colors, your store branding, and regular restocking — all handled.</p>
                <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                  <a className="plBtn" href={waText("Hi PrintLab Pune! I run a retail store and I'm interested in stocking your 3D printed household items. Let's discuss wholesale pricing.")} target="_blank" style={{ background:"#8CFFB8", color:"#0A0A0A" }}>🏪 Retail Partnership</a>
                  <a className="plOut" href={waText("Hi PrintLab Pune! I want to know more about wholesale/bulk pricing for household items.")} target="_blank" style={{ color:"#8CFFB8", borderColor:"#8CFFB8" }}>Wholesale Inquiry</a>
                </div>
              </div>
              <div style={{ display:"grid", gap:12 }}>
                {[{n:"20+",l:"Products Ready",c:"#8CFFB8"},{n:"10+",l:"Color Options",c:"#FFB800"},{n:"Bulk",l:"Pricing Available",c:"#5BC4FF"},{n:"Pune",l:"Same-Day Restock",c:"#FF6B1A"}].map(s => (
                  <div key={s.l} style={{ background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.06)", borderRadius:10, padding:"12px 16px", display:"flex", alignItems:"center", gap:14 }}>
                    <div className="plS" style={{ fontSize:26, color:s.c, fontWeight:800, minWidth:55 }}>{s.n}</div>
                    <div className="plB" style={{ fontSize:13, color:"#999" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOM DESIGN SERVICE */}
      <section className="plSection">
        <div className="plShell">
          <div className="plSectionHead">
            <div>
              <span className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4 }}>DESIGN SERVICE</span>
              <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:10 }}>You Describe It. <span style={{ color:"#FF6B1A" }}>We Create It.</span></h2>
              <p className="plB" style={{ color:"#777", fontSize:15, maxWidth:650, lineHeight:1.7 }}>Our team uses professional CAD software and AI-powered tools to turn your idea into a printable reality. No design experience needed on your end.</p>
            </div>
            <a className="plBtn" href={waText("Hi PrintLab Pune! I have a custom design idea. Here's what I need: ")} target="_blank">📐 Describe Your Idea</a>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:20 }}>
            {[
              { ic:"🎨", title:"CAD Design", desc:"Professional designers create precise 3D models from your measurements and descriptions using Fusion 360, Blender, and TinkerCAD.", col:"#FF6B1A" },
              { ic:"🤖", title:"AI-Powered Generation", desc:"We use Meshy AI, Tripo AI, and Luma to generate 3D models from photos and descriptions — fast and affordable.", col:"#5BC4FF" },
              { ic:"📸", title:"Photo-to-Part", desc:"Send a photo of what you need — a broken part, a reference item, or a sketch. We reverse-engineer it into a printable model.", col:"#FFB800" },
              { ic:"✏️", title:"Customer Collaboration", desc:"Describe your idea in plain words. We iterate on the design together until it's exactly what you envisioned.", col:"#8CFFB8" },
            ].map(s => (
              <div key={s.title} style={{ background:"linear-gradient(180deg,#181818,#101010)", border:"1px solid rgba(255,255,255,.08)", borderRadius:14, padding:"32px", position:"relative", overflow:"hidden" }}>
                <div style={{ fontSize:40, marginBottom:16 }}>{s.ic}</div>
                <div className="plB" style={{ fontSize:18, fontWeight:700, color:"#EDEDED", marginBottom:10 }}>{s.title}</div>
                <p className="plB" style={{ fontSize:13, color:"#777", lineHeight:1.85 }}>{s.desc}</p>
                <div style={{ width:40, height:3, background:s.col, borderRadius:2, marginTop:18, opacity:.6 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BIG CTA */}
      <section style={{ padding:"0 0 80px" }}>
        <div className="plShell">
        <div style={{ background:"linear-gradient(135deg,#1C1006,#0E0E0E,#06101C)", border:"1px solid rgba(255,107,26,.2)", borderRadius:20, padding:"64px 48px", textAlign:"center", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:500, height:250, background:"radial-gradient(ellipse,rgba(255,107,26,.1) 0%,transparent 70%)", pointerEvents:"none" }} />
          <div style={{ position:"relative" }}>
            <div style={{ fontSize:52, marginBottom:20 }}>🖨</div>
            <h2 className="plD" style={{ fontSize:"clamp(26px,4vw,52px)", color:"#EDEDED", marginBottom:16 }}>READY TO <span style={{ color:"#FF6B1A" }}>PRINT?</span></h2>
            <p className="plB" style={{ color:"#777", fontSize:16, lineHeight:1.85, maxWidth:500, margin:"0 auto 36px" }}>Drop us a message. Tell us what you want. We'll have it designed, printed, and in your hands before you know it.</p>
            <a className="plBtn" href={waLink} target="_blank" style={{ fontSize:16, padding:"16px 40px" }}>💬 Message us on WhatsApp</a>
          </div>
        </div>
        </div>
      </section>

      <div className="plBottomBar">
        <a className="plBtn" href={waLink} target="_blank">💬 Order</a>
        <button className="plGhost" onClick={() => scroll("custom")}>Custom</button>
      </div>

      {/* ORDER TRACKING */}
      <section id="tracking" className="plSection">
        <div className="plShell">
          <span className="plD" style={{ fontSize:10, color:"#5BC4FF", letterSpacing:4 }}>ORDER STATUS</span>
          <h2 className="plD" style={{ fontSize:"clamp(28px,4vw,48px)", color:"#EDEDED", marginTop:12, marginBottom:10 }}>Track Your <span style={{ color:"#5BC4FF" }}>Order.</span></h2>
          <p className="plB" style={{ color:"#777", fontSize:15, maxWidth:620, lineHeight:1.7, marginBottom:28 }}>Enter your Order ID to check the current status of your order.</p>
          <div style={{ display:"flex", gap:12, maxWidth:500, marginBottom:28 }}>
            <input className="plInp" placeholder="Enter Order ID e.g. PL-1234567890" value={trackOrderId} onChange={e => setTrackOrderId(e.target.value)} style={{ flex:1 }} />
            <button className="plBtn" onClick={() => { if (!trackOrderId.trim()) { alert("Please enter an Order ID."); } }} style={{ padding:"12px 24px", whiteSpace:"nowrap" }}>🔍 Track</button>
          </div>
          {trackOrderId.trim() && (() => {
            const found = (orders || []).find(o => o.orderId === trackOrderId.trim() || o.id === trackOrderId.trim());
            if (!found) return (
              <div style={{ background:"#141414", border:"1px solid rgba(255,60,60,.2)", borderRadius:12, padding:"24px 28px", maxWidth:500 }}>
                <div className="plB" style={{ fontSize:16, color:"#FF5050", marginBottom:6 }}>❌ Order Not Found</div>
                <p className="plB" style={{ fontSize:13, color:"#777", lineHeight:1.7 }}>No order found with ID "{trackOrderId.trim()}". Please check the ID and try again.</p>
              </div>
            );
            const statusColors = { pending:"#FFB800", confirmed:"#5BC4FF", printing:"#FF6B1A", printed:"#8CFFB8", shipped:"#5BC4FF", delivered:"#4DC878", cancelled:"#FF5050" };
            const sc = statusColors[found.status] || "#888";
            return (
              <div style={{ background:"#141414", border:`1px solid ${sc}33`, borderRadius:16, padding:"28px 32px", maxWidth:560 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18, flexWrap:"wrap", gap:12 }}>
                  <div>
                    <div className="plB" style={{ fontSize:11, color:"#555", textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>Order ID</div>
                    <div className="plS" style={{ fontSize:22, color:"#EDEDED", fontWeight:800 }}>{found.orderId || found.id}</div>
                  </div>
                  <div style={{ background:`${sc}18`, border:`1px solid ${sc}40`, borderRadius:100, padding:"6px 18px" }}>
                    <span className="plB" style={{ fontSize:13, color:sc, fontWeight:700, textTransform:"uppercase" }}>{found.status || "pending"}</span>
                  </div>
                </div>
                <div style={{ display:"grid", gap:12 }}>
                  {(found.product?.name || found.productName) && <div style={{ display:"flex", gap:8 }}><span className="plB" style={{ fontSize:13, color:"#555", minWidth:100 }}>Product:</span><span className="plB" style={{ fontSize:13, color:"#EDEDED" }}>{found.product?.name || found.productName}</span></div>}
                  {found.buyerInfo?.name && <div style={{ display:"flex", gap:8 }}><span className="plB" style={{ fontSize:13, color:"#555", minWidth:100 }}>Name:</span><span className="plB" style={{ fontSize:13, color:"#EDEDED" }}>{found.buyerInfo.name}</span></div>}
                  {found.buyerInfo?.phone && <div style={{ display:"flex", gap:8 }}><span className="plB" style={{ fontSize:13, color:"#555", minWidth:100 }}>Phone:</span><span className="plB" style={{ fontSize:13, color:"#EDEDED" }}>{found.buyerInfo.phone}</span></div>}
                  {found.buyerInfo?.address && <div style={{ display:"flex", gap:8 }}><span className="plB" style={{ fontSize:13, color:"#555", minWidth:100 }}>Address:</span><span className="plB" style={{ fontSize:13, color:"#EDEDED" }}>{found.buyerInfo.address}</span></div>}
                  {found.createdAt && <div style={{ display:"flex", gap:8 }}><span className="plB" style={{ fontSize:13, color:"#555", minWidth:100 }}>Ordered:</span><span className="plB" style={{ fontSize:13, color:"#EDEDED" }}>{new Date(found.createdAt).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit" })}</span></div>}
                  {found.updatedAt && <div style={{ display:"flex", gap:8 }}><span className="plB" style={{ fontSize:13, color:"#555", minWidth:100 }}>Updated:</span><span className="plB" style={{ fontSize:13, color:"#EDEDED" }}>{new Date(found.updatedAt).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit" })}</span></div>}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop:"1px solid rgba(255,255,255,.04)", padding:"36px 6%", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
        <div>
          <div className="plD" style={{ fontSize:12, color:"#444", letterSpacing:3 }}>PRINTLAB PUNE</div>
          <div className="plB" style={{ fontSize:12, color:"#2E2E2E", marginTop:5 }}>ELEGOO Centauri Carbon + Neptune | Built with vision 🔥</div>
        </div>
        <div style={{ display:"flex", gap:24, alignItems:"center" }}>
          <span className="plB" style={{ fontSize:12, color:"#2E2E2E" }}>Pune, Maharashtra</span>
          <button onClick={() => setScreen("admin")} style={{ background:"none", border:"none", color:"#222", fontSize:11, cursor:"pointer", fontFamily:"'Outfit',sans-serif", letterSpacing:1 }}>ADMIN</button>
        </div>
      </footer>

      {/* CHECKOUT MODAL */}
      {checkoutProduct && (
        <div style={{ position:"fixed", top:0, left:0, right:0, bottom:0, background:"rgba(0,0,0,0.85)", zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }} onClick={() => setCheckoutProduct(null)}>
          <div style={{ background:"#141414", border:"1px solid rgba(255,107,26,.25)", borderRadius:20, padding:"36px 32px", maxWidth:480, width:"100%", position:"relative" }} onClick={e => e.stopPropagation()}>
            <div className="plD" style={{ fontSize:10, color:"#FF6B1A", letterSpacing:4, marginBottom:10 }}>CHECKOUT</div>
            <h3 className="plB" style={{ fontSize:22, color:"#EDEDED", fontWeight:800, marginBottom:6 }}>Complete Your Order</h3>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background:"rgba(255,107,26,.06)", border:"1px solid rgba(255,107,26,.12)", borderRadius:10, padding:"12px 16px", marginBottom:22, marginTop:16 }}>
              <span className="plB" style={{ fontSize:15, color:"#EDEDED" }}>{checkoutProduct.title || checkoutProduct.name}</span>
              <span className="plS" style={{ fontSize:18, color:"#FF6B1A", fontWeight:800 }}>{rushOrder ? `₹${Math.round(parsePrice(checkoutProduct.price) * 1.5)}` : checkoutProduct.price}</span>
            </div>
            {rushOrder && <div className="plB" style={{ fontSize:12, color:"#FFB800", marginBottom:16 }}>🚀 Rush Order — 50% surcharge applied</div>}
            <div style={{ display:"grid", gap:12, marginBottom:22 }}>
              <input className="plInp" placeholder="Your Name *" value={buyerName} onChange={e => setBuyerName(e.target.value)} />
              <input className="plInp" placeholder="Phone Number *" value={buyerPhone} onChange={e => setBuyerPhone(e.target.value)} type="tel" />
              <textarea className="plInp" placeholder="Delivery Address *" value={buyerAddress} onChange={e => setBuyerAddress(e.target.value)} style={{ minHeight:70, resize:"vertical" }} />
              <input className="plInp" placeholder="Pincode (optional)" value={buyerPincode} onChange={e => setBuyerPincode(e.target.value)} />
            </div>
            <div style={{ display:"flex", gap:12 }}>
              <button className="plBtn" onClick={confirmCheckout} style={{ flex:1, justifyContent:"center", padding:"13px 20px" }}>💳 Confirm & Pay</button>
              <button className="plGhost" onClick={() => setCheckoutProduct(null)} style={{ padding:"13px 20px" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ORDER SUCCESS MODAL */}
      {orderSuccess && (
        <div style={{ position:"fixed", top:0, left:0, right:0, bottom:0, background:"rgba(0,0,0,0.85)", zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }} onClick={() => setOrderSuccess(null)}>
          <div style={{ background:"#141414", border:"1px solid rgba(80,220,120,.3)", borderRadius:20, padding:"44px 36px", maxWidth:440, width:"100%", textAlign:"center" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize:64, marginBottom:16 }}>✅</div>
            <h3 className="plB" style={{ fontSize:24, color:"#4DC878", fontWeight:800, marginBottom:12 }}>Order Placed Successfully!</h3>
            <div style={{ background:"rgba(80,220,120,.08)", border:"1px solid rgba(80,220,120,.2)", borderRadius:12, padding:"16px 20px", marginBottom:18 }}>
              <div className="plB" style={{ fontSize:11, color:"#777", textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>Your Order ID</div>
              <div className="plS" style={{ fontSize:26, color:"#4DC878", fontWeight:800, letterSpacing:1 }}>{orderSuccess.orderId}</div>
            </div>
            <p className="plB" style={{ fontSize:14, color:"#888", lineHeight:1.8, marginBottom:8 }}>Save this Order ID. You can track your order status below.</p>
            <p className="plB" style={{ fontSize:12, color:"#555", marginBottom:24 }}>Payment ID: {orderSuccess.paymentId}</p>
            <button className="plBtn" onClick={() => { setOrderSuccess(null); scroll("tracking"); }} style={{ width:"100%", justifyContent:"center", padding:14 }}>Done — Track My Order</button>
          </div>
        </div>
      )}
    </div>
  );

  /* -------- ADMIN -------- */
  return (
    <div style={{ background:"#0A0A0A", minHeight:"100vh" }}>
      <nav style={{ background:"#0E0E0E", borderBottom:"1px solid rgba(255,107,26,.12)", padding:"0 32px", height:60, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:30, height:30, background:"#FF6B1A", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 }}>🔒</div>
          <span className="plD" style={{ fontSize:12, color:"#FF6B1A", letterSpacing:3 }}>PRINTLAB ADMIN</span>
        </div>
        <button className="plOut" onClick={() => { setScreen("site"); setAuthed(false); setPw(""); }} style={{ padding:"8px 16px", fontSize:12 }}>← Back to Site</button>
      </nav>

      {!authed ? (
        <div style={{ minHeight:"calc(100vh - 60px)", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
          <div style={{ background:"#141414", border:"1px solid rgba(255,107,26,.15)", borderRadius:16, padding:"48px 40px", width:"100%", maxWidth:380, textAlign:"center" }}>
            <div style={{ fontSize:48, marginBottom:16 }}>🔐</div>
            <div className="plD" style={{ fontSize:14, color:"#EDEDED", letterSpacing:2, marginBottom:8 }}>ADMIN ACCESS</div>
            <p className="plB" style={{ fontSize:13, color:"#555", marginBottom:32 }}>Enter your admin password to continue</p>
            <input type="password" className="plInp" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} style={{ marginBottom:14, textAlign:"center" }} />
            {pwErr && <p className="plB" style={{ fontSize:12, color:"#FF4444", marginBottom:12 }}>Incorrect password. Try again.</p>}
            <button className="plBtn" onClick={login} style={{ width:"100%", justifyContent:"center", padding:13 }}>Unlock Panel</button>
            <p className="plB" style={{ fontSize:11, color:"#333", marginTop:24, lineHeight:2 }}>Contact the administrator for access credentials.</p>
          </div>
        </div>
      ) : (
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"40px 24px" }}>
          <div style={{ display:"flex", gap:16, marginBottom:40, flexWrap:"wrap" }}>
            {[{ ic:"🖼", v:galleryPrints.length, l:"Gallery Prints" },{ ic:"🛒", v:officialProducts.length, l:"Products" },{ ic:"📦", v:CATS.length, l:"Categories" }].map(s => (
              <div key={s.l} style={{ background:"#141414", border:"1px solid rgba(255,107,26,.1)", borderRadius:12, padding:"20px 28px", flex:"1 1 130px" }}>
                <div style={{ fontSize:22, marginBottom:8 }}>{s.ic}</div>
                <div className="plS" style={{ fontSize:34, color:"#FF6B1A", fontWeight:800 }}>{s.v}</div>
                <div className="plB" style={{ fontSize:12, color:"#555", marginTop:4 }}>{s.l}</div>
              </div>
            ))}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"minmax(0,.8fr) minmax(0,1.2fr)", gap:24, marginBottom:34 }}>
            <div style={{ background:"#141414", border:"1px solid rgba(255,107,26,.12)", borderRadius:16, padding:"26px" }}>
              <div className="plD" style={{ fontSize:12, color:"#EDEDED", letterSpacing:2, marginBottom:22 }}>WEBSITE SETTINGS</div>
              <div style={{ display:"grid", gap:14 }}>
                <input className="plInp" placeholder="WhatsApp number with country code" value={appSettings.whatsapp} onChange={e => saveSettings({ whatsapp:e.target.value })} />
                <input className="plInp" placeholder="Hero label" value={appSettings.heroLabel} onChange={e => saveSettings({ heroLabel:e.target.value })} />
                <textarea className="plInp" placeholder="Hero title, use line breaks" value={appSettings.heroTitle} onChange={e => saveSettings({ heroTitle:e.target.value })} style={{ minHeight:82, resize:"vertical" }} />
                <textarea className="plInp" placeholder="Hero copy" value={appSettings.heroCopy} onChange={e => saveSettings({ heroCopy:e.target.value })} style={{ minHeight:96, resize:"vertical" }} />
                <textarea className="plInp" placeholder="Custom request note" value={appSettings.quoteNote} onChange={e => saveSettings({ quoteNote:e.target.value })} style={{ minHeight:82, resize:"vertical" }} />
              </div>
            </div>
            <div style={{ background:"#141414", border:"1px solid rgba(255,107,26,.12)", borderRadius:16, padding:"26px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:12, marginBottom:22 }}>
                <div className="plD" style={{ fontSize:12, color:"#EDEDED", letterSpacing:2 }}>PRODUCT CATALOG</div>
                <button className="plGhost" onClick={() => saveProducts(DEFAULT_PRODUCTS)} style={{ padding:"8px 12px", fontSize:12 }}>Reset Copy</button>
              </div>
              <div style={{ display:"grid", gap:12, maxHeight:520, overflow:"auto", paddingRight:6 }}>
                {officialProducts.map((p, i) => (
                  <div key={`${p.title}-${i}`} style={{ background:"#101010", border:"1px solid rgba(255,255,255,.07)", borderRadius:12, padding:14 }}>
                    <div style={{ display:"grid", gridTemplateColumns:"54px 1fr 110px 130px", gap:10, marginBottom:10 }}>
                      <input className="plInp" value={p.e} onChange={e => saveProducts(officialProducts.map((x, idx) => idx === i ? { ...x, e:e.target.value } : x))} />
                      <input className="plInp" value={p.title} onChange={e => saveProducts(officialProducts.map((x, idx) => idx === i ? { ...x, title:e.target.value } : x))} />
                      <select className="plInp" value={p.t} onChange={e => saveProducts(officialProducts.map((x, idx) => idx === i ? { ...x, t:Number(e.target.value) } : x))}>
                        <option value={1}>Tier 1</option><option value={2}>Tier 2</option><option value={3}>Tier 3</option><option value={4}>Tier 4</option>
                      </select>
                      <input className="plInp" value={p.price} onChange={e => saveProducts(officialProducts.map((x, idx) => idx === i ? { ...x, price:e.target.value } : x))} />
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 150px", gap:10 }}>
                      <textarea className="plInp" value={p.desc} onChange={e => saveProducts(officialProducts.map((x, idx) => idx === i ? { ...x, desc:e.target.value } : x))} style={{ resize:"vertical", minHeight:62 }} />
                      <input className="plInp" value={p.tag} onChange={e => saveProducts(officialProducts.map((x, idx) => idx === i ? { ...x, tag:e.target.value } : x))} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"minmax(0,1fr) minmax(0,1.6fr)", gap:28, alignItems:"start" }}>
            {/* FORM */}
            <div style={{ background:"#141414", border:"1px solid rgba(255,107,26,.12)", borderRadius:16, padding:"30px" }}>
              <div className="plD" style={{ fontSize:12, color:"#EDEDED", letterSpacing:2, marginBottom:28 }}>ADD NEW PRINT</div>
              <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
                {[["Print Name *","plInp","text","e.g. Gojo Satoru Figure","name"],["Description","plInp","text","Short note (optional)","desc"]].map(([lbl,cls,type,ph,field]) => (
                  <div key={field}>
                    <label className="plB" style={{ display:"block", fontSize:11, color:"#666", letterSpacing:1, fontWeight:700, textTransform:"uppercase", marginBottom:8 }}>{lbl}</label>
                    {field === "desc"
                      ? <textarea className={cls} placeholder={ph} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]:e.target.value }))} style={{ resize:"vertical", minHeight:70 }} />
                      : <input className={cls} type={type} placeholder={ph} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]:e.target.value }))} />
                    }
                  </div>
                ))}
                <div>
                  <label className="plB" style={{ display:"block", fontSize:11, color:"#666", letterSpacing:1, fontWeight:700, textTransform:"uppercase", marginBottom:8 }}>Category *</label>
                  <select className="plInp" value={form.cat} onChange={e => setForm(f => ({ ...f, cat:e.target.value }))}>{CATS.map(c => <option key={c} value={c}>{c}</option>)}</select>
                </div>
                <div>
                  <label className="plB" style={{ display:"block", fontSize:11, color:"#666", letterSpacing:1, fontWeight:700, textTransform:"uppercase", marginBottom:8 }}>Image *</label>
                  <div onClick={() => fileRef.current?.click()} style={{ border:"2px dashed rgba(255,107,26,.2)", borderRadius:10, padding:20, textAlign:"center", cursor:"pointer", marginBottom:10, transition:"border-color .2s", background:form.img?.startsWith("data:") ? "rgba(255,107,26,.04)" : "transparent" }} onMouseEnter={e => e.currentTarget.style.borderColor = "#FF6B1A"} onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,107,26,.2)"}>
                    {form.img?.startsWith("data:") ? (
                      <div><img src={form.img} alt="preview" style={{ width:70, height:70, objectFit:"cover", borderRadius:8, marginBottom:6 }} /><div className="plB" style={{ fontSize:11, color:"#555" }}>Click to change</div></div>
                    ) : (
                      <><div style={{ fontSize:26, marginBottom:6 }}>📁</div><div className="plB" style={{ fontSize:13, color:"#777" }}>Click to upload image</div><div className="plB" style={{ fontSize:11, color:"#444", marginTop:4 }}>JPG, PNG, WebP · Max 2MB</div></>
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }} onChange={handleFile} />
                  <div style={{ display:"flex", alignItems:"center", gap:10, margin:"10px 0" }}>
                    <div style={{ flex:1, height:1, background:"rgba(255,255,255,.05)" }} />
                    <span className="plB" style={{ fontSize:11, color:"#3A3A3A" }}>OR PASTE URL</span>
                    <div style={{ flex:1, height:1, background:"rgba(255,255,255,.05)" }} />
                  </div>
                  <input className="plInp" placeholder="https://example.com/image.jpg" value={!form.img?.startsWith("data:") ? (form.img || "") : ""} onChange={e => setForm(f => ({ ...f, img:e.target.value }))} />
                </div>
                {saved && <div style={{ background:"rgba(80,220,120,.07)", border:"1px solid rgba(80,220,120,.2)", borderRadius:8, padding:"11px 14px", color:"#4DC878", fontSize:13, fontFamily:"'Outfit',sans-serif", display:"flex", alignItems:"center", gap:8 }}>✅ Print added to gallery!</div>}
                <button className="plBtn" onClick={addPrint} disabled={!form.name || !form.img || saving} style={{ justifyContent:"center", padding:13 }}>{saving ? "⏳ Saving..." : "✚ Add to Gallery"}</button>
              </div>
            </div>

            {/* GALLERY GRID */}
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                <div className="plD" style={{ fontSize:12, color:"#EDEDED", letterSpacing:2 }}>GALLERY ({galleryPrints.length})</div>
                {galleryPrints.length > 0 && (
                  <button onClick={() => { if (confirmClear) { save([]); setConfirmClear(false); } else { setConfirmClear(true); setTimeout(() => setConfirmClear(false), 3000); } }} style={{ background:"transparent", border:`1px solid ${confirmClear ? "#FF5050" : "rgba(255,60,60,.25)"}`, color:"#FF5050", padding:"6px 14px", borderRadius:6, fontSize:11, cursor:"pointer", fontFamily:"'Outfit',sans-serif", transition:"border-color .2s" }}>
                    {confirmClear ? "⚠️ Confirm Clear?" : "Clear All"}
                  </button>
                )}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:14 }}>
                {galleryPrints.map(p => (
                  <div key={p.id} className="plPC">
                    <img src={p.img} alt={p.name} onError={e => { e.target.src = ERR_IMG; }} />
                    <div className="plPCI">
                      <div className="plB" style={{ fontSize:13, fontWeight:600, color:"#EDEDED", marginBottom:5 }}>{p.name}</div>
                      <span className="plB" style={{ background:"rgba(255,107,26,.2)", color:"#FF6B1A", padding:"2px 9px", borderRadius:100, fontSize:10 }}>{p.cat}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
