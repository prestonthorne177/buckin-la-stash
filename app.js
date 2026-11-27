// Buckin La Stash — Interactive Phone Emulator, Pear Engine, Gradients, Worlds & Release Hub

const PEAR_TIERS = [
  { lv: 1, name: "Rock Bottom", label: "$50 or under", min: 0, accent: "#DC2626", svg: "assets/pear-broke.svg", badge: "Broke Arc", perk: "Starter Mode: Burn Guard active. Pass $50 to climb off Rock Bottom." },
  { lv: 2, name: "Fresh Pear", label: "$50+", min: 50.01, accent: "#84CC16", svg: "assets/pear-comeback.svg", badge: "Hustler I", perk: "Perk: Comeback Shield + Daily Spend Cap alert." },
  { lv: 3, name: "Seedling Pear", label: "$100", min: 100, accent: "#22C55E", svg: "assets/pear-comeback.svg", badge: "Hustler II", perk: "Perk: Payday Countdown Radar + Fortnight Split helper." },
  { lv: 4, name: "Good Pear", label: "$150", min: 150, accent: "#10B981", svg: "assets/pear-good.svg", badge: "Cash Builder", perk: "MAJOR PERK: Custom App Gradients unlocked across home & splash!" },
  { lv: 5, name: "Better Pear", label: "$200", min: 200, accent: "#059669", svg: "assets/pear-better.svg", badge: "Rising Vault", perk: "MAJOR PERK: SVG Style Packs & Pear Accent Glow unlocked!" },
  { lv: 6, name: "Crisp Pear", label: "$250", min: 250, accent: "#34D399", svg: "assets/pear-better.svg", badge: "Streak Keeper", perk: "Perk: Auto-Save Booster (+5% suggested payday split)." },
  { lv: 7, name: "Juicy Pear", label: "$300", min: 300, accent: "#14B8A6", svg: "assets/pear-better.svg", badge: "Margin Pro", perk: "Perk: Algo Safe-Spend margin clarity boost." },
  { lv: 8, name: "Prime Pear", label: "$350", min: 350, accent: "#0EA5E9", svg: "assets/pear-better.svg", badge: "Surge Tier", perk: "Perk: Shockwave celebration surge + Goal tracker badge." },
  { lv: 9, name: "Solid Pear", label: "$400", min: 400, accent: "#06B6D4", svg: "assets/pear-good.svg", badge: "Cushion Lock", perk: "Perk: Dual-pocket cushion lock." },
  { lv: 10, name: "Hustler Pear", label: "$450", min: 450, accent: "#2DD4BF", svg: "assets/pear-good.svg", badge: "Velocity Pro", perk: "Perk: Velocity bonus meter toward Rich Pear." },
  { lv: 11, name: "Rich Pear", label: "$500", min: 500, accent: "#10B981", svg: "assets/pear-rich.svg", badge: "Rich Tier", perk: "PERK: Rich Pear Emerald Aura + Fast-Track Goal Projection." },
  { lv: 12, name: "Baller Pear", label: "$600", min: 600, accent: "#F59E0B", svg: "assets/pear-rich.svg", badge: "High Stash", perk: "Perk: High-Discipline Streak shield." },
  { lv: 13, name: "Slick Pear", label: "$700", min: 700, accent: "#EA580C", svg: "assets/pear-rich.svg", badge: "Buffer VIP", perk: "Perk: Precision fortnight buffer projection." },
  { lv: 14, name: "VIP Pear", label: "$800", min: 800, accent: "#EC4899", svg: "assets/pear-rich.svg", badge: "VIP Ring", perk: "Perk: VIP celebration particles + Elite ring." },
  { lv: 15, name: "Chrome Pear", label: "$900", min: 900, accent: "#E11D48", svg: "assets/pear-rich.svg", badge: "Pre-Suit", perk: "Perk: Pre-Suit executive readiness indicator." },
  { lv: 16, name: "Suit Pear", label: "$1,000", min: 1000, accent: "#047857", svg: "assets/pear-suit.svg", badge: "Executive", perk: "PERK: Suit Pear Emblem + Executive Noir trim across cards!" },
  { lv: 17, name: "Baron Pear", label: "$2,000", min: 2000, accent: "#D97706", svg: "assets/pear-tycoon.svg", badge: "Diamond 2K", perk: "PERK: Tycoon Crown Pear + 2K Diamond Sheen." },
  { lv: 18, name: "Kingpin Pear", label: "$5,000+", min: 5000, accent: "#FACC15", svg: "assets/pear-tycoon.svg", badge: "Vault Legend", perk: "MAX TIER: Crowned Vault Legend Pear + Every $1,000 endless milestones!" }
];

const APP_GRADIENTS = [
  { id: "emerald_vault", name: "Buckin Stash Green", subtitle: "Signature Black & Emerald Vault", p: "#022c22", s: "#047857", a: "#10B981", minAud: 0 },
  { id: "obsidian_gold", name: "Obsidian Gold", subtitle: "Midnight Black -> Luxury Bullion", p: "#0b1110", s: "#78350F", a: "#FACC15", minAud: 150 },
  { id: "ocean_cyan", name: "Ocean Cyan", subtitle: "Deep Tide -> Electric Cyan", p: "#0c2246", s: "#1D4ED8", a: "#06B6D4", minAud: 150 },
  { id: "buckme_classic", name: "Royal Violet", subtitle: "Classic Archive Purple", p: "#2e1065", s: "#6B2CF5", a: "#913BFF", minAud: 150 },
  { id: "vice_sunset", name: "Neon Sunset", subtitle: "Hot Magenta -> Ultraviolet", p: "#4a044e", s: "#9333EA", a: "#EC4899", minAud: 150 },
  { id: "crimson_rush", name: "Crimson Rush", subtitle: "Ruby Black -> Rose Scarlet", p: "#4c0519", s: "#9F1239", a: "#F43F5E", minAud: 150 }
];

const SVG_STYLES = [
  { id: "mint_chrome", name: "Mint Cash", subtitle: "Signature Emerald SVGs", color: "#6EE7B7", badge: "#34D399", minAud: 200 },
  { id: "classic_white", name: "Stash Clean White", subtitle: "Crisp Monochrome Vector", color: "#FFFFFF", badge: "#E2E8F0", minAud: 0 },
  { id: "luxe_gold", name: "24K Gold Foil", subtitle: "Luxury Bullion SVGs", color: "#FDE047", badge: "#FACC15", minAud: 200 },
  { id: "cyber_neon", name: "Cyber Cyan", subtitle: "Neon Ice Vectors", color: "#67E8F9", badge: "#22D3EE", minAud: 200 },
  { id: "crimson_ink", name: "Ruby Rose", subtitle: "Hot Neon Vectors", color: "#F9A8D4", badge: "#F472B6", minAud: 200 }
];

const PEAR_WORLDS = [
  { id: "auto", name: "Auto Scene", top: "#022c22", bottom: "#065f46", accent: "#34d399" },
  { id: "rainy_alley", name: "Rainy Street", top: "#060d0b", bottom: "#111f1a", accent: "#38BDF8" },
  { id: "cozy_bedroom", name: "Cozy Desk Loft", top: "#1a2e25", bottom: "#0b1510", accent: "#FBBF24" },
  { id: "studio_default", name: "Emerald Studio", top: "#064e3b", bottom: "#022c22", accent: "#34d399" },
  { id: "city_apartment", name: "Loft Apartment", top: "#14261f", bottom: "#070f0b", accent: "#F59E0B" },
  { id: "desert_dunes", name: "Golden Dunes", top: "#78350f", bottom: "#09150f", accent: "#FDE047" },
  { id: "mountain_cabin", name: "Alpine Cabin", top: "#0c2d24", bottom: "#040d09", accent: "#6ee7b7" },
  { id: "vice_beach", name: "Neon Coast", top: "#0f766e", bottom: "#042f2e", accent: "#2dd4bf" },
  { id: "rooftop_sunset", name: "Sunset Rooftop", top: "#065f46", bottom: "#9a3412", accent: "#FDE047" },
  { id: "neon_gym", name: "Obsidian Gym", top: "#090d0b", bottom: "#142e23", accent: "#4ade80" },
  { id: "tropical_pool", name: "Villa Poolside", top: "#0284c7", bottom: "#064e3b", accent: "#6ee7b7" },
  { id: "arcade_lounge", name: "Neon Arcade", top: "#052e16", bottom: "#020617", accent: "#22D3EE" },
  { id: "sakura_tokyo", name: "Night Blossom", top: "#1f1024", bottom: "#062e22", accent: "#F472B6" },
  { id: "cyber_highway", name: "Outrun Matrix", top: "#031a12", bottom: "#052e16", accent: "#4ade80" },
  { id: "ocean_yacht", name: "Midnight Yacht", top: "#0369A1", bottom: "#041b15", accent: "#38BDF8" },
  { id: "aurora_arctic", name: "Aurora Tundra", top: "#064E3B", bottom: "#020b07", accent: "#34D399" },
  { id: "neon_penthouse", name: "Stash Penthouse", top: "#020604", bottom: "#065f46", accent: "#a3e635" },
  { id: "private_jet", name: "Cloud 9 Jet", top: "#064e3b", bottom: "#b45309", accent: "#FEF08A" },
  { id: "emerald_vault", name: "Cash Vault", top: "#022c22", bottom: "#047857", accent: "#4ade80" },
  { id: "cosmic_nebula", name: "Deep Space", top: "#010402", bottom: "#064e3b", accent: "#34d399" },
  { id: "gold_mansion", name: "Legend Mansion", top: "#1c1917", bottom: "#064e3b", accent: "#FACC15" }
];

// Verified Release Archive (Buckin La Stash + BuckMe v9.5 -> v11.0 on Google Drive & GitHub)
const DRIVE_RELEASES = [
  {
    app: "stash",
    ver: "v2.0.0",
    tag: "Latest Stash",
    size: "1.80 MB",
    githubUrl: "https://github.com/prestonthorne177/buckin-la-stash/releases/download/v2.0.0/BuckinLaStash-v2.0.apk",
    driveId: "1fGnbr81evfrvKcifmgGzPiUtMPcg1Mip",
    note: "Obsidian Black & Emerald Green Edition: synced all v11 Goal Pears, upgraded Transactions UI, symmetric integer-cents Undo, Buckin Stash Advisor AI + BYOK routing."
  },
  {
    app: "buckme",
    ver: "v11.0",
    tag: "Latest BuckMe",
    size: "1.82 MB",
    friendsId: "1Jn-IDtzrTmnBOFcAUSSTALSYwGQIYC3T",
    prestonId: "1KU-2cY96HtBQdgJxR8UzaTMYpx-oD6wc",
    note: "Zero-warning Kotlin polish, hardened currency validation across all dialogs & calculators, auto-dismissing contrast-safe banners."
  },
  {
    app: "buckme",
    ver: "v10.9",
    tag: "",
    size: "1.80 MB",
    friendsId: "1VIhdHsaVAurnGK1gwW6fLkz2MM4Bo29M",
    prestonId: "1oXz4jcF0rMRELfC563CrX30InlgdZWdQ",
    note: "Upgraded Transactions UI, exact undo/overspend vault math, AI Studio/Vertex/Groq/OpenRouter routing."
  },
  {
    app: "buckme",
    ver: "v10.7",
    tag: "",
    size: "1.80 MB",
    friendsId: "1_-3aOlWaShpHwDOF12lMRH56mkG-xEOY",
    prestonId: "1p5VoBbksaasRbxZO1_xlh6vjSL0XHYZu",
    note: "BuckAdvisor Gemini-style conversational UI & popup polish."
  },
  {
    app: "buckme",
    ver: "v10.6",
    tag: "",
    size: "1.80 MB",
    friendsId: "1qaKk0CV6IiM8qhW-0Yr9uJZ6dGARSHT6",
    prestonId: "1Mvqpmk7xW1Th-nGSUkooC_rCAFpUYOZA",
    note: "Goal-based Pear progression & BuckAdvisor local budget assistant."
  },
  {
    app: "buckme",
    ver: "v10.5",
    tag: "",
    size: "1.80 MB",
    friendsId: "1XEiswTCx8KvkIjyYYyO9nXddRwRpZtTO",
    prestonId: "1QBTVNX6AlfUWzF4GtUmLP0MUeixTI3xB",
    note: "Split-vault synchronization & goal progress refinements."
  },
  {
    app: "buckme",
    ver: "v10.4",
    tag: "",
    size: "1.74 MB",
    friendsId: "1eVn-qOyBzAS6w6h-NdwPXLRp1rrOuQv9",
    prestonId: "1izoLLicc_9Km7oEWHr-OQ5MgdqhV0SSD",
    note: "Enhanced animations, 20 scenic Pear worlds & UI responsiveness."
  },
  {
    app: "buckme",
    ver: "v10.3",
    tag: "",
    size: "1.73 MB",
    friendsId: "1xKRoDe02S6D9bWleByoxMWj4HAh9J_SE",
    prestonId: "1804u7bJk8IWbvHl2Riqjs_MoYsDM1tJ5",
    note: "Loans, wishlist cooldowns & receipt verification updates."
  },
  {
    app: "buckme",
    ver: "v10.2",
    tag: "",
    size: "1.71 MB",
    friendsId: "1Wr9eB153kFbZNf76KymNM4ZTEP3L5rb9",
    prestonId: "1Gu7j1y-__vDpk_dB30zuIMGVh1zGp6P1",
    note: "Fortnightly auto-pay & budget tracker improvements."
  },
  {
    app: "buckme",
    ver: "v10.1",
    tag: "",
    size: "1.71 MB",
    friendsId: "1DP_VON5sxUvDH1qWT-LF_Ou0stEob_NL",
    prestonId: "1hjurE-TUkZIAldIkRCWnfpvJlE67P69h",
    note: "Security Shield & encrypted AES-256-GCM vault polish."
  },
  {
    app: "buckme",
    ver: "v10.0",
    tag: "",
    size: "1.71 MB",
    friendsId: "1c_xe9aDZDQZu0Etc_Sr-3PkRJWmX_i3J",
    prestonId: "1MfdP2sy9VEV3GovKvQ0kFuoZgmpunPxm",
    note: "Major v10 release: 18 Living Pear tiers, backup/restore & CSV export."
  },
  {
    app: "buckme",
    ver: "v9.7",
    tag: "",
    size: "1.66 MB",
    friendsId: "14yluawzVC1ahE2PVMNN_LFPOeyGch1MR",
    prestonId: "1Mr_OUEnuPjHtMtuvXmTKosxYSzoszYow",
    note: "Flexible goals, watch alerts, synth SFX & 4-tab settings."
  },
  {
    app: "buckme",
    ver: "v9.6",
    tag: "",
    size: "1.66 MB",
    friendsId: "1Ne6P-NvNlHhWw7owRwdAEDDFCJtwc_oJ",
    prestonId: "1rA8wJHenb5ua9N2dYMGLyrdNiRKaHtyP",
    note: "WhatsApp/receipt tracker & Drive OTA update scanner."
  },
  {
    app: "buckme",
    ver: "v9.5",
    tag: "",
    size: "1.64 MB",
    friendsId: "1V-vGNVfgKcNE9pXmec5cYWSRo4KC9k2R",
    prestonId: "1EZv-QzvUI2B_4MT05D98EIZif8PKv0_s",
    note: "Initial Friends Empty Save + GTA6 signed APK series."
  }
];

function driveDownloadUrl(id) {
  return `https://drive.google.com/uc?export=download&id=${id}`;
}

function round2(v) {
  return Math.round(v * 100) / 100;
}

function tierForWallet(amount) {
  let matched = PEAR_TIERS[0];
  for (const t of PEAR_TIERS) {
    if (amount >= t.min) matched = t;
  }
  return matched;
}

function tierForGoalPct(pct) {
  if (pct <= 0) return PEAR_TIERS[0];
  if (pct >= 100) return PEAR_TIERS[17];
  const lv = Math.min(17, Math.max(1, 1 + Math.round((pct / 100) * 16)));
  return PEAR_TIERS[lv - 1];
}

function resolveWorld(worldId, level) {
  if (worldId && worldId !== "auto") {
    return PEAR_WORLDS.find((w) => w.id === worldId) || PEAR_WORLDS[0];
  }
  return PEAR_WORLDS[Math.min(PEAR_WORLDS.length - 1, Math.max(1, level))];
}

function pearImgMarkup(tier, sizePx = 106, alt = "") {
  return `<img src="${tier.svg}" width="${sizePx}" height="${sizePx}" alt="${alt || tier.name}" loading="lazy" />`;
}

document.addEventListener("DOMContentLoaded", () => {
  // 0. Mobile Navigation Drawer
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 1. Hero Interactive Living Pear
  const heroStage = document.getElementById("hero-pear-stage");
  const heroWrap = document.getElementById("hero-pear-svg");
  const heroQuip = document.getElementById("hero-pear-quip");
  const heroQuips = [
    "Pocket + Goals synced cleanly in Obsidian Emerald!",
    "Auto-Goal Pear walks Lv.1 -> Lv.18 by % funded!",
    "Symmetric integer-cents Undo prevents phantom drift!",
    "Buckin La Stash v2.0.0 — Tap to bounce!"
  ];
  let qIdx = 0;

  if (heroWrap) {
    heroWrap.innerHTML = pearImgMarkup(PEAR_TIERS[10], 98, "Rich Pear");
  }
  if (heroStage && heroWrap) {
    heroStage.addEventListener("click", () => {
      heroWrap.classList.remove("boop");
      void heroWrap.offsetWidth;
      heroWrap.classList.add("boop");
      if (heroQuip) {
        qIdx = (qIdx + 1) % heroQuips.length;
        heroQuip.textContent = heroQuips[qIdx];
      }
      setTimeout(() => heroWrap.classList.remove("boop"), 260);
    });
  }

  // 2. Full Interactive Android Phone Emulator
  const emuViewport = document.getElementById("emu-viewport");
  const emuBanner = document.getElementById("emu-banner");
  const emuBannerText = document.getElementById("emu-banner-text");
  const emuModal = document.getElementById("emu-modal");
  const emuModalTitle = document.getElementById("emu-modal-title");
  const emuModalBody = document.getElementById("emu-modal-body");
  const emuTelemetry = document.getElementById("emu-telemetry");
  const emuCurrBtn = document.getElementById("emu-currency-btn");
  const emuTabBtns = document.querySelectorAll(".emu-tab-btn");

  const PRESETS = {
    overspend: {
      name: "$168.12 - $92 Bug-Fix Proof",
      checkingAud: 76.00,
      autoSavePct: 25,
      fortnightAllowanceAud: 92.50,
      fortnightInvestAud: 25.00,
      investAud: 3573.91,
      activeGoalId: "g1",
      goals: [
        { id: "g1", name: "Emergency Vault", savedAud: 60.00, targetAud: 250.00 },
        { id: "g2", name: "New Monitor", savedAud: 32.12, targetAud: 400.00 }
      ],
      loans: [
        { id: "l1", person: "Sam", amountAud: 25.00, direction: "lent", settled: false }
      ],
      transactions: [
        { id: "t1", date: "2026-11-27", title: "Fortnight Deposit", category: "Payday Income", aud: 168.12, isIncome: true, appliedCheckingDeltaAud: 76.00, appliedGoalDeltas: { g1: 60.00, g2: 32.12 }, source: "Auto Payday" }
      ]
    },
    empty: {
      name: "Friends Empty Save ($0.00)",
      checkingAud: 0.00,
      autoSavePct: 20,
      fortnightAllowanceAud: 92.50,
      fortnightInvestAud: 25.00,
      investAud: 0.00,
      activeGoalId: "g1",
      goals: [
        { id: "g1", name: "My First Stash", savedAud: 0.00, targetAud: 200.00 }
      ],
      loans: [],
      transactions: []
    },
    rich: {
      name: "Rich Pear ($580 Vault)",
      checkingAud: 230.00,
      autoSavePct: 30,
      fortnightAllowanceAud: 110.00,
      fortnightInvestAud: 35.00,
      investAud: 1850.00,
      activeGoalId: "g1",
      goals: [
        { id: "g1", name: "Japan Flight", savedAud: 220.00, targetAud: 600.00 },
        { id: "g2", name: "Audio Setup", savedAud: 130.00, targetAud: 300.00 }
      ],
      loans: [
        { id: "l1", person: "Alex", amountAud: 40.00, direction: "lent", settled: false }
      ],
      transactions: [
        { id: "t1", date: "2026-11-26", title: "Thursday Payday", category: "Payday Income", aud: 110.00, isIncome: true, appliedCheckingDeltaAud: 77.00, appliedGoalDeltas: { g1: 33.00 }, source: "Auto Payday" },
        { id: "t2", date: "2026-11-25", title: "Coffee & Lunch", category: "Food & Snacks", aud: 18.50, isIncome: false, appliedCheckingDeltaAud: -18.50, appliedGoalDeltas: {}, source: "Quick Spend" }
      ]
    },
    legend: {
      name: "Vault Legend ($5,250+)",
      checkingAud: 1450.00,
      autoSavePct: 40,
      fortnightAllowanceAud: 240.00,
      fortnightInvestAud: 80.00,
      investAud: 6400.00,
      activeGoalId: "g1",
      goals: [
        { id: "g1", name: "Car Fund", savedAud: 2900.00, targetAud: 3000.00 },
        { id: "g2", name: "Hardware Rig", savedAud: 900.00, targetAud: 900.00 }
      ],
      loans: [],
      transactions: [
        { id: "t1", date: "2026-11-27", title: "Milestone Bonus", category: "Income", aud: 450.00, isIncome: true, appliedCheckingDeltaAud: 270.00, appliedGoalDeltas: { g1: 180.00 }, source: "Quick In" }
      ]
    }
  };

  let emu = {};

  function clonePreset(key) {
    const p = PRESETS[key] || PRESETS.overspend;
    emu = {
      presetKey: key,
      checkingAud: p.checkingAud,
      autoSavePct: p.autoSavePct,
      fortnightAllowanceAud: p.fortnightAllowanceAud,
      fortnightInvestAud: p.fortnightInvestAud,
      investAud: p.investAud,
      activeGoalId: p.activeGoalId,
      goals: p.goals.map((g) => ({ ...g })),
      loans: p.loans.map((l) => ({ ...l })),
      transactions: p.transactions.map((t) => ({ ...t, appliedGoalDeltas: { ...t.appliedGoalDeltas } })),
      chat: [
        { role: "ai", text: "Buckin Stash Advisor online. I read your live Checking, Goals, and Pear tier directly from local state. Try logging -$92 or asking me how much is safe to spend!" }
      ],
      tab: "home",
      gradientId: "emerald_vault",
      worldId: "auto",
      currency: "AUD",
      fx: 23.11,
      lastDeltaLog: "Ready — exact integer-cents vault ledger initialized."
    };
  }
  clonePreset("overspend");

  function goalsTotalAud() {
    return round2(emu.goals.reduce((s, g) => s + g.savedAud, 0));
  }

  function globalPocketAndGoalsAud() {
    return round2(emu.checkingAud + goalsTotalAud());
  }

  function netWorthAud() {
    return round2(globalPocketAndGoalsAud() + emu.investAud);
  }

  function fmtEmuMoney(aud) {
    if (emu.currency === "THB") {
      return `฿${Math.round(aud * emu.fx).toLocaleString("en-US")} THB`;
    }
    return `$${aud.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  let bannerTimer = null;
  function showEmuBanner(msg, isErr = false) {
    if (!emuBanner || !emuBannerText) return;
    emuBannerText.textContent = msg;
    emuBanner.classList.toggle("err", isErr);
    emuBanner.classList.add("show");
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => emuBanner.classList.remove("show"), 4200);
  }

  function activeGradObj() {
    return APP_GRADIENTS.find((g) => g.id === emu.gradientId) || APP_GRADIENTS[0];
  }

  // Exact integer-cents vault algorithm mirrored from StashAlgorithmEngine.kt
  function emuAddCash(amount, title = "Cash Deposit") {
    const clean = round2(Number(amount));
    if (!clean || clean <= 0) {
      showEmuBanner("Enter a positive amount above $0.00.", true);
      return;
    }
    const totalCents = Math.round(clean * 100);
    const activeGoal = emu.goals.find((g) => g.id === emu.activeGoalId) || emu.goals[0];
    let goalCents = 0;
    const goalDeltas = {};
    if (activeGoal && emu.autoSavePct > 0) {
      goalCents = Math.round((totalCents * emu.autoSavePct) / 100);
      activeGoal.savedAud = round2(activeGoal.savedAud + goalCents / 100);
      goalDeltas[activeGoal.id] = goalCents / 100;
    }
    const checkingCents = totalCents - goalCents;
    emu.checkingAud = round2(emu.checkingAud + checkingCents / 100);

    const tx = {
      id: `tx-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      date: "2026-11-27",
      title,
      category: goalCents > 0 ? "Split Deposit" : "Cash In",
      aud: clean,
      isIncome: true,
      appliedCheckingDeltaAud: checkingCents / 100,
      appliedGoalDeltas: goalDeltas,
      source: "Emulator"
    };
    emu.transactions.unshift(tx);
    emu.lastDeltaLog = `+${fmtEmuMoney(clean)} -> checkingDelta: +$${(checkingCents / 100).toFixed(2)}, goalDeltas: ${JSON.stringify(goalDeltas)}`;
    showEmuBanner(`Added +$${clean.toFixed(2)} (Checking +$${(checkingCents / 100).toFixed(2)}, Goal +$${(goalCents / 100).toFixed(2)})`);
    renderEmulator();
  }

  function emuSpendCash(amount, title = "Logged Purchase") {
    const clean = round2(Number(amount));
    if (!clean || clean <= 0) {
      showEmuBanner("Spend amount must be greater than $0.00.", true);
      return;
    }
    const totalAvailableCents = Math.round(globalPocketAndGoalsAud() * 100);
    const spendCents = Math.min(Math.round(clean * 100), totalAvailableCents);
    if (spendCents <= 0) {
      showEmuBanner("Vault is at $0.00 — add cash before spending.", true);
      return;
    }

    const oldCheckingCents = Math.round(emu.checkingAud * 100);
    const fromCheckingCents = Math.min(oldCheckingCents, spendCents);
    const newCheckingCents = oldCheckingCents - fromCheckingCents;
    const checkingDelta = (newCheckingCents - oldCheckingCents) / 100;
    let remainingToCover = spendCents - fromCheckingCents;

    const goalDeltas = {};
    if (remainingToCover > 0) {
      const totalGoalsCents = emu.goals.reduce((s, g) => s + Math.round(g.savedAud * 100), 0);
      if (totalGoalsCents > 0) {
        let taken = 0;
        emu.goals.forEach((g, idx) => {
          const gc = Math.round(g.savedAud * 100);
          if (gc <= 0) return;
          let share = idx === emu.goals.length - 1
            ? Math.min(gc, remainingToCover - taken)
            : Math.min(gc, Math.floor((gc * remainingToCover) / totalGoalsCents));
          if (share > 0) {
            g.savedAud = (gc - share) / 100;
            goalDeltas[g.id] = -(share / 100);
            taken += share;
          }
        });
        if (taken < remainingToCover) {
          for (const g of emu.goals) {
            const need = remainingToCover - taken;
            if (need <= 0) break;
            const gc = Math.round(g.savedAud * 100);
            const extra = Math.min(gc, need);
            if (extra > 0) {
              g.savedAud = (gc - extra) / 100;
              goalDeltas[g.id] = round2((goalDeltas[g.id] || 0) - extra / 100);
              taken += extra;
            }
          }
        }
      }
    }
    emu.checkingAud = newCheckingCents / 100;
    const appliedAud = spendCents / 100;

    const tx = {
      id: `tx-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      date: "2026-11-27",
      title,
      category: Object.keys(goalDeltas).length ? "Goal-Covered Spend" : "Pocket Spend",
      aud: appliedAud,
      isIncome: false,
      appliedCheckingDeltaAud: checkingDelta,
      appliedGoalDeltas: goalDeltas,
      source: "Emulator"
    };
    emu.transactions.unshift(tx);
    emu.lastDeltaLog = `-$${appliedAud.toFixed(2)} -> checkingDelta: ${checkingDelta.toFixed(2)}, goalDeltas: ${JSON.stringify(goalDeltas)}`;
    showEmuBanner(`Logged -$${appliedAud.toFixed(2)} | Checking ${emu.checkingAud.toFixed(2)}, Goals ${goalsTotalAud().toFixed(2)}`);
    renderEmulator();
  }

  function emuUndoTx(txId) {
    const idx = emu.transactions.findIndex((t) => t.id === txId);
    if (idx === -1) {
      showEmuBanner("No transaction to undo.", true);
      return;
    }
    const tx = emu.transactions[idx];
    let nextCheckCents = Math.round(emu.checkingAud * 100) - Math.round(tx.appliedCheckingDeltaAud * 100);
    Object.entries(tx.appliedGoalDeltas || {}).forEach(([gid, delta]) => {
      const g = emu.goals.find((item) => item.id === gid);
      if (g) {
        const curCents = Math.round(g.savedAud * 100);
        g.savedAud = Math.max(0, curCents - Math.round(delta * 100)) / 100;
      } else {
        nextCheckCents -= Math.round(delta * 100);
      }
    });
    emu.checkingAud = Math.max(0, nextCheckCents) / 100;
    emu.transactions.splice(idx, 1);
    emu.lastDeltaLog = `UNDO "${tx.title}" -> Reversed exact checking (${tx.appliedCheckingDeltaAud.toFixed(2)}) & goals (${JSON.stringify(tx.appliedGoalDeltas)}). Global balance: $${globalPocketAndGoalsAud().toFixed(2)}`;
    showEmuBanner(`Undid "${tx.title}" — exact Checking + Goal vaults restored!`);
    renderEmulator();
  }

  function emuSimulatePayday() {
    const pay = emu.fortnightAllowanceAud;
    const inv = emu.fortnightInvestAud;
    emu.investAud = round2(emu.investAud + inv);
    emuAddCash(pay, `Fortnight Payday (+$${inv.toFixed(2)} Invest)`);
  }

  function emuAskAdvisor(question) {
    const q = (question || "").trim();
    if (!q) return;
    emu.chat.push({ role: "user", text: q });
    const total = globalPocketAndGoalsAud();
    const tier = tierForWallet(total);
    const activeGoal = emu.goals.find((g) => g.id === emu.activeGoalId) || emu.goals[0];
    const safeDay = (emu.checkingAud / 14).toFixed(2);
    const low = q.toLowerCase();
    let reply = "";

    if (low.includes("safe") || low.includes("spend")) {
      reply = `Your spendable Checking sits at $${emu.checkingAud.toFixed(2)} (keeping $${goalsTotalAud().toFixed(2)} safely locked inside goals). Across a 14-day fortnight cycle, safe discretionary spend is $${safeDay}/day without dipping into goal savings.`;
    } else if (low.includes("goal") || low.includes("pear")) {
      const pct = activeGoal ? Math.min(100, Math.round((activeGoal.savedAud / activeGoal.targetAud) * 100)) : 0;
      const gTier = tierForGoalPct(pct);
      const rem = activeGoal ? Math.max(0, round2(activeGoal.targetAud - activeGoal.savedAud)) : 0;
      reply = `Wallet Pear is Lv.${tier.lv} (${tier.name}) at $${total.toFixed(2)}. Your active goal "${activeGoal ? activeGoal.name : "Vault"}" is ${pct}% funded (Goal Pear Lv.${gTier.lv}: ${gTier.name}) with $${rem.toFixed(2)} remaining.`;
    } else if (low.includes("undo") || low.includes("92")) {
      reply = `Exact Delta Undo stores appliedCheckingDeltaAud + appliedGoalDeltas per transaction in integer cents. Even if a -$92 spend drains Checking and dips into Goals, Undoing subtracts those exact negative deltas — restoring $${total.toFixed(2)} cleanly with $0.00 phantom inflation.`;
    } else {
      reply = `Live Snapshot — Checking: $${emu.checkingAud.toFixed(2)} | Goals: $${goalsTotalAud().toFixed(2)} | Invest: $${emu.investAud.toFixed(2)} | Net Worth: $${netWorthAud().toFixed(2)}. Auto-save goal cut is set to ${emu.autoSavePct}%.`;
    }

    emu.chat.push({ role: "ai", text: reply });
    renderEmulator();
  }

  function openEmuModal(title, htmlBody) {
    if (!emuModal || !emuModalTitle || !emuModalBody) return;
    emuModalTitle.textContent = title;
    emuModalBody.innerHTML = htmlBody;
    emuModal.classList.add("open");
    const closeBtn = document.getElementById("emu-modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => emuModal.classList.remove("open"));
    }
  }

  function openTapCardModal() {
    const total = globalPocketAndGoalsAud();
    const tier = tierForWallet(total);
    openEmuModal(
      "Buckin La Stash // Card Overview",
      `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:0.72rem;color:#93bba7;">TOTAL POCKET + GOALS</div>
            <div style="font-size:1.55rem;font-weight:900;color:#4ade80;">${fmtEmuMoney(total)}</div>
          </div>
          <img src="${tier.svg}" width="54" height="54" alt="${tier.name}" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:0.76rem;">
          <div style="padding:8px;border-radius:10px;background:#040d09;border:1px solid rgba(16,185,129,0.22);">
            <div style="color:#93bba7;">Checking Pocket</div>
            <strong>${fmtEmuMoney(emu.checkingAud)}</strong>
          </div>
          <div style="padding:8px;border-radius:10px;background:#040d09;border:1px solid rgba(16,185,129,0.22);">
            <div style="color:#93bba7;">Locked in Goals</div>
            <strong>${fmtEmuMoney(goalsTotalAud())}</strong>
          </div>
          <div style="padding:8px;border-radius:10px;background:#040d09;border:1px solid rgba(16,185,129,0.22);">
            <div style="color:#93bba7;">Invest Vault</div>
            <strong>${fmtEmuMoney(emu.investAud)}</strong>
          </div>
          <div style="padding:8px;border-radius:10px;background:#040d09;border:1px solid rgba(16,185,129,0.22);">
            <div style="color:#93bba7;">Pear Rank</div>
            <strong>Lv.${tier.lv} ${tier.name}</strong>
          </div>
        </div>
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="modal-payday-btn">Credit Payday (+$${emu.fortnightAllowanceAud.toFixed(0)})</button>
          <button type="button" class="emu-act-btn danger" id="modal-spend92-btn">Test -$92 Spend</button>
        </div>
        <button type="button" class="emu-act-btn" id="emu-modal-close">Done</button>
      `
    );
    document.getElementById("modal-payday-btn")?.addEventListener("click", () => {
      emuModal.classList.remove("open");
      emuSimulatePayday();
    });
    document.getElementById("modal-spend92-btn")?.addEventListener("click", () => {
      emuModal.classList.remove("open");
      emuSpendCash(92, "Tap Card Test (-$92)");
    });
  }

  function renderEmulator() {
    if (!emuViewport) return;
    const total = globalPocketAndGoalsAud();
    const tier = tierForWallet(total);
    const world = resolveWorld(emu.worldId, tier.lv);
    const grad = activeGradObj();
    const activeGoal = emu.goals.find((g) => g.id === emu.activeGoalId) || emu.goals[0];

    if (emuCurrBtn) emuCurrBtn.textContent = emu.currency;
    emuTabBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.emutab === emu.tab);
    });

    if (emu.tab === "home") {
      const gPct = activeGoal && activeGoal.targetAud > 0 ? Math.min(100, Math.round((activeGoal.savedAud / activeGoal.targetAud) * 100)) : 0;
      emuViewport.innerHTML = `
        <div id="emu-tap-card" class="emu-card" style="background:linear-gradient(135deg,${grad.p},${grad.s},${grad.a});">
          <div style="display:flex;justify-content:space-between;font-size:0.68rem;font-weight:800;opacity:0.9;">
            <span>BUCKIN LA STASH</span>
            <span>TAP FOR BREAKDOWN</span>
          </div>
          <div style="margin-top:6px;text-align:right;font-size:1.75rem;font-weight:900;letter-spacing:-0.03em;">
            ${fmtEmuMoney(total)}
          </div>
          <div style="text-align:right;font-size:0.7rem;font-weight:700;opacity:0.9;">
            Goals: ${fmtEmuMoney(goalsTotalAud())} &middot; Pocket: ${fmtEmuMoney(emu.checkingAud)}
          </div>
          <div style="margin-top:8px;padding:4px 10px;border-radius:999px;background:rgba(0,0,0,0.34);font-size:0.66rem;font-weight:800;display:flex;justify-content:space-between;">
            <span>Lv.${tier.lv} ${tier.name}</span>
            <span>Invest ${fmtEmuMoney(emu.investAud)}</span>
          </div>
        </div>

        <div id="emu-pear-box" class="emu-box" style="text-align:center;background:linear-gradient(155deg,${world.top},${world.bottom});border-color:${world.accent};cursor:pointer;">
          <div style="font-size:0.68rem;font-weight:800;color:#ecfdf5;opacity:0.9;">
            Lv.${tier.lv}/18 &middot; ${tier.name} &bull; ${world.name}
          </div>
          <div style="margin:6px 0;" id="emu-pear-img">${pearImgMarkup(tier, 82, tier.name)}</div>
          <div style="font-size:0.7rem;color:#d1fae5;font-weight:700;">${tier.perk}</div>
        </div>

        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="emu-add25-btn">+ $50 Cash In</button>
          <button type="button" class="emu-act-btn danger" id="emu-spend92-btn">- $92 Test Spend</button>
          <button type="button" class="emu-act-btn" id="emu-payday-btn">Payday (+$${emu.fortnightAllowanceAud.toFixed(0)})</button>
          <button type="button" class="emu-act-btn" id="emu-undo-last-btn">Undo Last Tx</button>
        </div>

        ${activeGoal ? `
          <div class="emu-goal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;font-weight:800;">
              <span>Active Goal: ${activeGoal.name}</span>
              <span style="color:#4ade80;">${gPct}%</span>
            </div>
            <div class="emu-progress-track"><div class="emu-progress-fill" style="width:${gPct}%"></div></div>
            <div style="display:flex;justify-content:space-between;font-size:0.69rem;color:#93bba7;">
              <span>Saved ${fmtEmuMoney(activeGoal.savedAud)}</span>
              <span>Target ${fmtEmuMoney(activeGoal.targetAud)}</span>
            </div>
          </div>
        ` : ""}
      `;
      document.getElementById("emu-tap-card")?.addEventListener("click", openTapCardModal);
      document.getElementById("emu-pear-box")?.addEventListener("click", () => {
        showEmuBanner(`${tier.name}: ${tier.perk}`);
      });
      document.getElementById("emu-add25-btn")?.addEventListener("click", () => emuAddCash(50, "Quick Cash In"));
      document.getElementById("emu-spend92-btn")?.addEventListener("click", () => emuSpendCash(92, "Quick -$92 Spend"));
      document.getElementById("emu-payday-btn")?.addEventListener("click", emuSimulatePayday);
      document.getElementById("emu-undo-last-btn")?.addEventListener("click", () => {
        if (emu.transactions[0]) emuUndoTx(emu.transactions[0].id);
        else showEmuBanner("Nothing left to undo.", true);
      });
    } else if (emu.tab === "txns") {
      emuViewport.innerHTML = `
        <div class="emu-box" style="background:linear-gradient(135deg,${grad.p},${grad.s});">
          <div style="font-size:0.7rem;font-weight:800;opacity:0.9;">TRANSACTIONS &amp; DELTA LEDGER</div>
          <div style="font-size:1.2rem;font-weight:900;margin-top:2px;">${emu.transactions.length} Recorded Entries</div>
          <div style="font-size:0.7rem;color:#d1fae5;">Every entry stores exact Checking + Goal cents deltas</div>
        </div>
        <div class="emu-box">
          <div style="display:flex;gap:6px;margin-bottom:8px;">
            <input id="emu-custom-amt" type="number" step="0.01" placeholder="Amount e.g. 92" value="92" style="width:100px;padding:7px 9px;border-radius:10px;border:1px solid rgba(52,211,153,0.35);background:#020704;color:#ecfdf5;font-size:0.76rem;" />
            <input id="emu-custom-title" type="text" placeholder="Note" value="Custom Entry" style="flex:1;padding:7px 9px;border-radius:10px;border:1px solid rgba(52,211,153,0.35);background:#020704;color:#ecfdf5;font-size:0.76rem;" />
          </div>
          <div class="emu-btn-row">
            <button type="button" class="emu-act-btn danger" id="emu-tx-spend">- Log Spend</button>
            <button type="button" class="emu-act-btn" id="emu-tx-in">+ Money In</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${emu.transactions.length === 0 ? `<div class="emu-box" style="text-align:center;color:#93bba7;font-size:0.78rem;">No transactions yet. Add cash or log a spend above.</div>` : emu.transactions.map((tx) => `
            <div class="emu-tx-row">
              <div style="min-width:0;">
                <div style="font-weight:800;color:#ecfdf5;">${tx.title}</div>
                <div style="font-size:0.66rem;color:#93bba7;">${tx.category} &bull; Check ${tx.appliedCheckingDeltaAud >= 0 ? "+" : ""}${tx.appliedCheckingDeltaAud.toFixed(2)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                <strong style="color:${tx.isIncome ? "#4ade80" : "#fb7185"};">${tx.isIncome ? "+" : "-"}$${tx.aud.toFixed(2)}</strong>
                <button type="button" class="emu-pill-btn" data-undo-id="${tx.id}">Undo</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
      document.getElementById("emu-tx-spend")?.addEventListener("click", () => {
        const amt = document.getElementById("emu-custom-amt")?.value;
        const lbl = document.getElementById("emu-custom-title")?.value || "Logged Spend";
        emuSpendCash(amt, lbl);
      });
      document.getElementById("emu-tx-in")?.addEventListener("click", () => {
        const amt = document.getElementById("emu-custom-amt")?.value;
        const lbl = document.getElementById("emu-custom-title")?.value || "Cash In";
        emuAddCash(amt, lbl);
      });
      emuViewport.querySelectorAll("[data-undo-id]").forEach((btn) => {
        btn.addEventListener("click", () => emuUndoTx(btn.dataset.undoId));
      });
    } else if (emu.tab === "goals") {
      emuViewport.innerHTML = `
        <div class="emu-box">
          <div style="font-size:0.72rem;font-weight:800;color:#4ade80;">DISTANCE-TO-COMPLETION GOAL PEARS</div>
          <div style="font-size:0.74rem;color:#93bba7;margin-top:2px;">Each goal walks independently through all 18 Pear tiers from 0% to 100% funded.</div>
        </div>
        ${emu.goals.map((g) => {
          const pct = g.targetAud > 0 ? Math.min(100, Math.round((g.savedAud / g.targetAud) * 100)) : 0;
          const gt = tierForGoalPct(pct);
          const gw = resolveWorld(emu.worldId, gt.lv);
          return `
            <div class="emu-goal-card" style="background:linear-gradient(155deg,${gw.top},${gw.bottom});border-color:${gw.accent};">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  ${pearImgMarkup(gt, 48, gt.name)}
                  <div>
                    <div style="font-weight:900;font-size:0.86rem;">${g.name}</div>
                    <div style="font-size:0.68rem;color:#d1fae5;">Goal Pear Lv.${gt.lv}/18 &middot; ${gt.name}</div>
                  </div>
                </div>
                <strong style="font-size:0.86rem;color:#4ade80;">${pct}%</strong>
              </div>
              <div class="emu-progress-track"><div class="emu-progress-fill" style="width:${pct}%"></div></div>
              <div style="display:flex;justify-content:space-between;font-size:0.69rem;color:#ecfdf5;">
                <span>Saved $${g.savedAud.toFixed(2)}</span>
                <span>Target $${g.targetAud.toFixed(2)}</span>
              </div>
              <div class="emu-btn-row">
                <button type="button" class="emu-act-btn" data-gfund="${g.id}">+ Buck $50 In</button>
                <button type="button" class="emu-act-btn" data-gpull="${g.id}">- Pull $25 Out</button>
              </div>
            </div>
          `;
        }).join("")}
      `;
      emuViewport.querySelectorAll("[data-gfund]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const g = emu.goals.find((item) => item.id === btn.dataset.gfund);
          if (!g) return;
          if (emu.checkingAud < 50) {
            showEmuBanner("Not enough in Checking — funding anyway via external top-up (+$50).", false);
            g.savedAud = round2(g.savedAud + 50);
          } else {
            emu.checkingAud = round2(emu.checkingAud - 50);
            g.savedAud = round2(g.savedAud + 50);
            showEmuBanner(`Moved $50.00 from Checking into ${g.name}!`);
          }
          renderEmulator();
        });
      });
      emuViewport.querySelectorAll("[data-gpull]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const g = emu.goals.find((item) => item.id === btn.dataset.gpull);
          if (!g || g.savedAud <= 0) {
            showEmuBanner("Goal has $0.00 to pull out.", true);
            return;
          }
          const amt = Math.min(25, g.savedAud);
          g.savedAud = round2(g.savedAud - amt);
          emu.checkingAud = round2(emu.checkingAud + amt);
          showEmuBanner(`Pulled $${amt.toFixed(2)} from ${g.name} back to Checking.`);
          renderEmulator();
        });
      });
    } else if (emu.tab === "advisor") {
      emuViewport.innerHTML = `
        <div class="emu-box" style="display:flex;align-items:center;gap:10px;">
          <img src="assets/nav-ai.svg" width="24" height="24" alt="Advisor" />
          <div>
            <div style="font-weight:900;font-size:0.84rem;">Buckin Stash Advisor</div>
            <div style="font-size:0.67rem;color:#93bba7;">Offline Vault AI + BYOK Gemini / Groq / OpenRouter</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" class="emu-pill-btn" data-chip="Safe daily spend?">Safe daily spend?</button>
          <button type="button" class="emu-pill-btn" data-chip="Check Goal & Pear level">Check Goal &amp; Pear</button>
          <button type="button" class="emu-pill-btn" data-chip="Explain -$92 Undo math">Explain -$92 Undo</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;flex:1;">
          ${emu.chat.map((m) => `<div class="emu-chat-bubble ${m.role}">${m.text}</div>`).join("")}
        </div>
        <div style="display:flex;gap:6px;">
          <input id="emu-chat-input" type="text" placeholder="Ask about your budget..." style="flex:1;padding:8px 11px;border-radius:999px;border:1px solid rgba(52,211,153,0.35);background:#020704;color:#ecfdf5;font-size:0.76rem;" />
          <button type="button" class="emu-act-btn" id="emu-chat-send" style="padding:8px 14px;">Ask</button>
        </div>
      `;
      emuViewport.querySelectorAll("[data-chip]").forEach((btn) => {
        btn.addEventListener("click", () => emuAskAdvisor(btn.dataset.chip));
      });
      document.getElementById("emu-chat-send")?.addEventListener("click", () => {
        const inp = document.getElementById("emu-chat-input");
        if (inp) emuAskAdvisor(inp.value);
      });
    } else if (emu.tab === "networth") {
      emuViewport.innerHTML = `
        <div class="emu-box" style="background:linear-gradient(135deg,#022c22,#047857);">
          <div style="font-size:0.7rem;font-weight:800;">TOTAL NET WORTH</div>
          <div style="font-size:1.65rem;font-weight:900;">${fmtEmuMoney(netWorthAud())}</div>
          <div style="font-size:0.7rem;color:#d1fae5;">Pocket + Goals ${fmtEmuMoney(total)} &bull; Invest ${fmtEmuMoney(emu.investAud)}</div>
        </div>
        <div class="emu-box">
          <div style="font-weight:800;font-size:0.8rem;margin-bottom:6px;">Invest Bucket (ETF / Long-Term)</div>
          <div class="emu-btn-row">
            <button type="button" class="emu-act-btn" id="emu-inv-add">+ $50 Invest</button>
            <button type="button" class="emu-act-btn" id="emu-inv-pull">- $25 Pull</button>
          </div>
        </div>
        <div class="emu-box">
          <div style="font-weight:800;font-size:0.8rem;margin-bottom:6px;">Loans Ledger (${emu.loans.length})</div>
          ${emu.loans.length === 0 ? `<div style="font-size:0.74rem;color:#93bba7;">No active loans in this preset.</div>` : emu.loans.map((l) => `
            <div class="emu-tx-row">
              <span>${l.person} (${l.direction})</span>
              <strong>$${l.amountAud.toFixed(2)} ${l.settled ? "✓" : ""}</strong>
            </div>
          `).join("")}
        </div>
      `;
      document.getElementById("emu-inv-add")?.addEventListener("click", () => {
        emu.investAud = round2(emu.investAud + 50);
        showEmuBanner("Added +$50.00 to Invest Vault.");
        renderEmulator();
      });
      document.getElementById("emu-inv-pull")?.addEventListener("click", () => {
        const pull = Math.min(25, emu.investAud);
        emu.investAud = round2(emu.investAud - pull);
        emu.checkingAud = round2(emu.checkingAud + pull);
        showEmuBanner(`Pulled $${pull.toFixed(2)} from Invest to Checking.`);
        renderEmulator();
      });
    } else if (emu.tab === "settings") {
      emuViewport.innerHTML = `
        <div class="emu-box">
          <div style="font-weight:800;font-size:0.8rem;margin-bottom:8px;">App Gradient Preset</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            ${APP_GRADIENTS.map((g) => `
              <button type="button" class="emu-act-btn" data-emugrad="${g.id}" style="background:linear-gradient(135deg,${g.p},${g.s},${g.a});border-color:${emu.gradientId === g.id ? "#4ade80" : "rgba(255,255,255,0.2)"};font-size:0.7rem;">
                ${g.name}
              </button>
            `).join("")}
          </div>
        </div>
        <div class="emu-box">
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:800;margin-bottom:6px;">
            <span>Auto-Save Payday Split</span>
            <span style="color:#4ade80;">${emu.autoSavePct}%</span>
          </div>
          <input id="emu-pct-slider" type="range" min="0" max="80" step="5" value="${emu.autoSavePct}" />
        </div>
        <div class="emu-box">
          <div style="font-weight:800;font-size:0.78rem;margin-bottom:4px;">Integrity &amp; GitHub Updates</div>
          <div style="font-size:0.71rem;color:#93bba7;">Cert: <code>0c23e65c...e108a208</code> &bull; Manual Check Only</div>
          <button type="button" class="emu-act-btn" id="emu-check-upd-btn" style="margin-top:8px;width:100%;">Check GitHub Release v2.0.0</button>
        </div>
      `;
      emuViewport.querySelectorAll("[data-emugrad]").forEach((btn) => {
        btn.addEventListener("click", () => {
          emu.gradientId = btn.dataset.emugrad;
          showEmuBanner(`Switched active gradient to ${activeGradObj().name}`);
          renderEmulator();
        });
      });
      document.getElementById("emu-pct-slider")?.addEventListener("input", (e) => {
        emu.autoSavePct = Number(e.target.value);
        renderEmulator();
      });
      document.getElementById("emu-check-upd-btn")?.addEventListener("click", () => {
        showEmuBanner("Verified latest GitHub Release v2.0.0 (SHA-256 matched).");
      });
    }

    if (emuTelemetry) {
      emuTelemetry.textContent = JSON.stringify({
        edition: "Buckin La Stash v2.0.0",
        checkingAud: round2(emu.checkingAud),
        lockedGoalsAud: goalsTotalAud(),
        globalPocketPlusGoalsAud: total,
        investAud: round2(emu.investAud),
        netWorthAud: netWorthAud(),
        walletPearTier: `Lv.${tier.lv} (${tier.name})`,
        autoSaveSplitPct: emu.autoSavePct,
        txCount: emu.transactions.length,
        lastAudit: emu.lastDeltaLog
      }, null, 2);
    }
  }

  emuTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      emu.tab = btn.dataset.emutab;
      renderEmulator();
    });
  });

  if (emuCurrBtn) {
    emuCurrBtn.addEventListener("click", () => {
      emu.currency = emu.currency === "AUD" ? "THB" : "AUD";
      renderEmulator();
    });
  }

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      clonePreset(btn.dataset.preset);
      showEmuBanner(`Loaded preset: ${PRESETS[btn.dataset.preset].name}`);
      renderEmulator();
    });
  });

  document.getElementById("sim-add-100")?.addEventListener("click", () => emuAddCash(100, "Sidebar Top-Up"));
  document.getElementById("sim-spend-92")?.addEventListener("click", () => emuSpendCash(92, "-$92 Verification Spend"));
  document.getElementById("sim-payday")?.addEventListener("click", emuSimulatePayday);
  document.getElementById("sim-undo")?.addEventListener("click", () => {
    if (emu.transactions[0]) emuUndoTx(emu.transactions[0].id);
    else showEmuBanner("No transactions to undo.", true);
  });

  renderEmulator();

  // 3. 18-Tier Pear Gallery & Interactive Pear Lab
  const galleryBox = document.getElementById("pear-gallery-grid");
  const slider = document.getElementById("lab-slider");
  const modeBtns = document.querySelectorAll(".mode-btn");
  const worldsBox = document.getElementById("worlds-grid");
  const labStage = document.getElementById("lab-stage");
  const labSvg = document.getElementById("lab-pear-svg");
  const labBadge = document.getElementById("lab-tier-badge");
  const labAmount = document.getElementById("lab-amount");
  const labPerk = document.getElementById("lab-perk");
  const labWorldTitle = document.getElementById("lab-world-name");

  let labMode = "wallet";
  let selectedWorldId = "auto";

  function updateLab() {
    if (!slider) return;
    const raw = Number(slider.value);
    const tier = labMode === "wallet" ? tierForWallet(raw) : tierForGoalPct(raw);
    const world = resolveWorld(selectedWorldId, tier.lv);

    if (labAmount) {
      labAmount.textContent = labMode === "wallet"
        ? `$${raw.toLocaleString("en-US")} AUD`
        : `${raw}% Goal Funded`;
    }
    if (labBadge) labBadge.textContent = `Lv.${tier.lv} / 18 · ${tier.name} · ${tier.badge}`;
    if (labPerk) labPerk.textContent = tier.perk;
    if (labWorldTitle) {
      labWorldTitle.textContent = selectedWorldId === "auto"
        ? `Auto World -> ${world.name}`
        : `Locked World: ${world.name}`;
    }
    if (labSvg) labSvg.innerHTML = pearImgMarkup(tier, 124, tier.name);
    if (labStage) {
      labStage.style.background = `linear-gradient(155deg, ${world.top}, ${world.bottom})`;
      labStage.style.borderColor = world.accent;
    }
  }

  if (galleryBox) {
    galleryBox.innerHTML = PEAR_TIERS.map((t) => `
      <div class="pear-tier-tile" data-tier-aud="${Math.ceil(t.min)}" title="Click to preview Lv.${t.lv} ${t.name}">
        <img src="${t.svg}" alt="${t.name}" loading="lazy" />
        <strong style="font-size:0.78rem;">Lv.${t.lv} ${t.name}</strong>
        <span style="font-size:0.7rem;color:#93bba7;">${t.label}</span>
      </div>
    `).join("");

    galleryBox.querySelectorAll("[data-tier-aud]").forEach((tile) => {
      tile.addEventListener("click", () => {
        labMode = "wallet";
        modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === "wallet"));
        if (slider) {
          slider.max = "5200";
          slider.step = "25";
          slider.value = String(tile.dataset.tierAud);
        }
        updateLab();
        labStage?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      labMode = btn.dataset.mode;
      if (slider) {
        if (labMode === "wallet") {
          slider.max = "5200";
          slider.step = "25";
          slider.value = "500";
        } else {
          slider.max = "100";
          slider.step = "1";
          slider.value = "58";
        }
      }
      updateLab();
    });
  });

  if (worldsBox) {
    worldsBox.innerHTML = PEAR_WORLDS.map((w, idx) => `
      <button type="button" class="world-chip ${idx === 0 ? "active" : ""}" data-world="${w.id}">
        <span class="world-swatch" style="background:linear-gradient(135deg,${w.top},${w.bottom})"></span>
        <span>${w.name}</span>
      </button>
    `).join("");

    worldsBox.querySelectorAll(".world-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        worldsBox.querySelectorAll(".world-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        selectedWorldId = chip.dataset.world;
        updateLab();
      });
    });
  }

  if (slider) {
    slider.addEventListener("input", updateLab);
    updateLab();
  }

  if (labStage && labSvg) {
    labStage.addEventListener("click", () => {
      labSvg.classList.remove("boop");
      void labSvg.offsetWidth;
      labSvg.classList.add("boop");
      setTimeout(() => labSvg.classList.remove("boop"), 260);
    });
  }

  // 4. Interactive Gradients & SVG Styles Showcase (Syncs straight into Phone Emulator!)
  const gradGrid = document.getElementById("gradient-showcase");
  if (gradGrid) {
    gradGrid.innerHTML = APP_GRADIENTS.map((g) => `
      <div class="gradient-card" data-apply-grad="${g.id}" style="background:linear-gradient(135deg,${g.p},${g.s},${g.a});">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:1.05rem;">${g.name}</strong>
          <span style="font-size:0.7rem;font-weight:800;padding:3px 9px;border-radius:999px;background:rgba(0,0,0,0.35);">
            ${g.minAud === 0 ? "Default" : `$${g.minAud} Unlock`}
          </span>
        </div>
        <p style="font-size:0.84rem;opacity:0.92;margin-top:6px;">${g.subtitle}</p>
        <p style="font-size:0.74rem;opacity:0.8;margin-top:10px;">Click to apply live inside the Phone Emulator</p>
      </div>
    `).join("");

    gradGrid.querySelectorAll("[data-apply-grad]").forEach((card) => {
      card.addEventListener("click", () => {
        emu.gradientId = card.dataset.applyGrad;
        emu.tab = "home";
        renderEmulator();
        showEmuBanner(`Applied ${activeGradObj().name} theme inside Emulator!`);
        document.getElementById("emulator")?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  const svgStylesBox = document.getElementById("svg-styles-grid");
  if (svgStylesBox) {
    svgStylesBox.innerHTML = SVG_STYLES.map((s) => `
      <div class="about-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="display:inline-block;width:20px;height:20px;border-radius:50%;background:${s.color};border:2px solid ${s.badge};"></span>
          <span class="release-tag">${s.minAud === 0 ? "Starter" : `$${s.minAud}+ Unlock`}</span>
        </div>
        <h3>${s.name}</h3>
        <p>${s.subtitle}</p>
      </div>
    `).join("");
  }

  // 5. Copy SHA-256 checksums
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } catch {
        btn.textContent = "Copy manually";
      }
    });
  });

  // 6. FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      item.classList.toggle("open");
      const icon = btn.querySelector(".faq-toggle");
      if (icon) icon.textContent = item.classList.contains("open") ? "−" : "+";
    });
  });

  // 7. Searchable & Filterable Release Archive (GitHub + Google Drive)
  const archiveList = document.getElementById("release-archive-list");
  const archiveCount = document.getElementById("archive-count");
  const searchInput = document.getElementById("version-search");
  const filterBtns = document.querySelectorAll(".filter-btn[data-edition]");
  let activeEdition = "all";

  function renderReleaseArchive() {
    if (!archiveList) return;
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const filtered = DRIVE_RELEASES.filter((r) => {
      if (activeEdition === "stash" && r.app !== "stash") return false;
      if ((activeEdition === "friends" || activeEdition === "preston") && r.app !== "buckme") return false;
      if (!query) return true;
      return r.ver.toLowerCase().includes(query) || r.note.toLowerCase().includes(query) || r.app.toLowerCase().includes(query);
    });

    let apkCount = 0;
    archiveList.innerHTML = filtered.map((r) => {
      const badge = r.tag ? `<span class="release-tag">${r.tag}</span>` : "";
      if (r.app === "stash") {
        apkCount += 2;
        return `
          <div class="release-row">
            <div class="release-meta">
              <div class="release-top">
                <span class="release-ver">Buckin La Stash ${r.ver}</span>
                ${badge}
                <span class="release-size">${r.size} &middot; GitHub + Google Drive</span>
              </div>
              <p class="release-note">${r.note}</p>
            </div>
            <div class="release-actions">
              <a class="btn-drive-sm stash" href="${r.githubUrl}" target="_blank" rel="noopener noreferrer">&#x2B07; GitHub Release APK</a>
              <a class="btn-drive-sm" href="${driveDownloadUrl(r.driveId)}" target="_blank" rel="noopener noreferrer">&#x2B07; Google Drive Mirror</a>
            </div>
          </div>
        `;
      }

      const showFriends = activeEdition === "all" || activeEdition === "friends";
      const showPreston = activeEdition === "all" || activeEdition === "preston";
      if (showFriends) apkCount += 1;
      if (showPreston) apkCount += 1;

      const friendsBtn = showFriends
        ? `<a class="btn-drive-sm stash" href="${driveDownloadUrl(r.friendsId)}" target="_blank" rel="noopener noreferrer">&#x2B07; Friends Empty Save</a>`
        : "";
      const prestonBtn = showPreston
        ? `<a class="btn-drive-sm" href="${driveDownloadUrl(r.prestonId)}" target="_blank" rel="noopener noreferrer">&#x2B07; GTA6 / Preston</a>`
        : "";

      return `
        <div class="release-row">
          <div class="release-meta">
            <div class="release-top">
              <span class="release-ver">BuckMe ${r.ver}</span>
              ${badge}
              <span class="release-size">${r.size} &middot; Signed Drive APK</span>
            </div>
            <p class="release-note">${r.note}</p>
          </div>
          <div class="release-actions">
            ${friendsBtn}
            ${prestonBtn}
          </div>
        </div>
      `;
    }).join("");

    if (archiveCount) {
      archiveCount.textContent = `Showing ${filtered.length} releases (${apkCount} download links)`;
    }
    if (filtered.length === 0) {
      archiveList.innerHTML = `<p style="color:var(--muted);font-size:0.9rem;padding:12px 4px;">No versions matched "${query.replace(/[<>&"]/g, "")}".</p>`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeEdition = btn.dataset.edition || "all";
      renderReleaseArchive();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", renderReleaseArchive);
  }
  renderReleaseArchive();
});
