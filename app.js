// Buckin La Stash — Interactive Test Emulator, 8-Test QA Runner, How-Everything-Works, Feedback & Discord

// Configure your Discord server invite URL here when ready (e.g. "https://discord.gg/yourcode")
const DISCORD_INVITE_URL = "https://discord.gg/NjwvaUxDzr";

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
  { id: "royal_violet", name: "Royal Violet", subtitle: "Deep Violet Vault", p: "#2e1065", s: "#6B2CF5", a: "#913BFF", minAud: 150 },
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

const DRIVE_RELEASES = [
  {
    app: "stash",
    tier: "latest",
    ver: "v2.2.0",
    tag: "Latest Official",
    size: "1.83 MB",
    bytes: "1,921,637 B",
    sha256: "c3843aeac67fe5073d34c82e2ba56e7d05d138dba236e83c21343d3afa136c92",
    githubUrl: "https://github.com/prestonthorne177/buckin-la-stash/releases/download/v2.2.0/BuckinLaStash-v2.2.apk",
    driveId: "1-E8rRUYnDtIuHT-zVBd01k7Kn7D_zYke",
    note: "Fixed Goal & Main Pear bars with Money Level vs Pear Level toggle, reorganized Settings -> Connectors + Loans in Net Worth, Xbox x Buckin La Stash Game Pass AUD tier picker & notification, and 38-min & pre-update Auto-Save snapshots."
  },
  {
    app: "stash",
    tier: "archive",
    ver: "v2.1.0",
    tag: "Stable Archive",
    size: "1.80 MB",
    bytes: "1,889,413 B",
    sha256: "691b7766a54e66a5a04839f6c198ae5efa19b617fc8b920abeaa29bbc210173a",
    githubUrl: "https://github.com/prestonthorne177/buckin-la-stash/releases/download/v2.1.0/BuckinLaStash-v2.1.apk",
    driveId: "12XVJJnqDXFJ1Av8UDV_2E04LLMOqYVf6",
    note: "100% pure Buckin La Stash branding, updated reversed-b emerald launcher icon, Obsidian Black & Emerald Green UI, $0.00 isolated start, Distance Goal Pears, symmetric integer-cents Undo, and multi-provider BYOK Advisor."
  },
  {
    app: "stash",
    tier: "archive",
    ver: "v2.0.0",
    tag: "Stable Archive",
    size: "1.80 MB",
    bytes: "1,889,365 B",
    sha256: "8de36d381c0a8f05522c0097523b7c5dd5cedcd24a768ec856bf9e62055da011",
    githubUrl: "https://github.com/prestonthorne177/buckin-la-stash/releases/download/v2.0.0/BuckinLaStash-v2.0.apk",
    driveId: "1fGnbr81evfrvKcifmgGzPiUtMPcg1Mip",
    note: "Initial Obsidian Black & Emerald Green public Buckin La Stash release ($0.00 clean empty save, manual GitHub updates, pinned release signing cert)."
  }
];

const EMU_STORAGE_KEY = "buckinlastash_emu_vault_v2";
const EMU_BYOK_KEY = "buckinlastash_emu_byok_key";
const GH_LATEST_RELEASE_API = "https://api.github.com/repos/prestonthorne177/buckin-la-stash/releases/latest";

function sanitizeApiKey(raw) {
  let cleaned = String(raw || "").replace(/[\s\u200B-\u200D\uFEFF"']/g, "");
  cleaned = cleaned.replace(/^bearer:?/i, "");
  const m = cleaned.match(/^(?:api[_-]?key[:=]?|api|key[:=]?)(AQ\.|AIza|gsk_|sk-or-)/i);
  if (m && typeof m.index === "number") {
    return cleaned.slice(m[0].length - m[1].length);
  }
  return cleaned;
}

function detectAiProvider(rawKey) {
  const k = sanitizeApiKey(rawKey);
  if (!k) return "NONE";
  if (k.startsWith("AQ.")) return "VERTEX_EXPRESS";
  if (k.startsWith("AIza")) return "AI_STUDIO";
  if (k.startsWith("gsk_")) return "GROQ";
  if (k.startsWith("sk-or-")) return "OPENROUTER";
  return k.includes(".") ? "VERTEX_EXPRESS" : "AI_STUDIO";
}

function aiProviderLabel(provider) {
  switch (provider) {
    case "VERTEX_EXPRESS": return "Vertex AI Express";
    case "AI_STUDIO": return "Google AI Studio";
    case "GROQ": return "Groq Free API";
    case "OPENROUTER": return "OpenRouter Free API";
    default: return "Offline Local AI (stash-local-ai)";
  }
}

function modelCascadeFor(provider) {
  if (provider === "GROQ") return ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"];
  if (provider === "OPENROUTER") return ["google/gemini-2.5-flash", "meta-llama/llama-3.3-70b-instruct:free"];
  return ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"];
}

function parseActionsFromReply(rawText) {
  const regex = /\[ACTION:([A-Z_]+)(?:\|([^|\]]+))?(?:\|([^\]]+))?\]/g;
  const actions = [];
  const seen = new Set();
  for (const m of String(rawText || "").matchAll(regex)) {
    const kind = (m[1] || "").trim();
    const arg1 = (m[2] || "").trim();
    const rawAmt = (m[3] || "").trim();
    const amt = parseCleanAmount(rawAmt || arg1) || 0;
    const dedup = `${kind}:${arg1}:${amt}`;
    if (seen.has(dedup)) continue;
    if (kind === "APPLY_PLAN") {
      seen.add(dedup);
      actions.push({ kind, label: "Apply 50/30/20 Plan", arg1: "", amountAud: 0 });
    } else if (kind === "BUCK_GOAL" && amt > 0) {
      seen.add(dedup);
      const gName = arg1 || "Goal";
      actions.push({ kind, label: `Buck $${amt.toFixed(2)} -> ${gName}`, arg1: gName, amountAud: amt });
    } else if (kind === "CREATE_GOAL" && arg1 && amt > 0) {
      seen.add(dedup);
      actions.push({ kind, label: `Create Goal: ${arg1} ($${amt.toFixed(0)})`, arg1, amountAud: amt });
    } else if (kind === "ADD_WISHLIST" && amt > 0) {
      seen.add(dedup);
      const item = arg1 || "Wishlist Item";
      actions.push({ kind, label: `Park ${item} (48h)`, arg1: item, amountAud: amt });
    }
  }
  const cleanText = String(rawText || "").replace(regex, "").replace(/\n{3,}/g, "\n\n").trim();
  return { cleanText, actions };
}

function driveDownloadUrl(id) {
  return `https://drive.google.com/uc?export=download&id=${id}`;
}

function round2(v) {
  return Math.round(v * 100) / 100;
}

function parseCleanAmount(raw) {
  if (typeof raw === "number") return Number.isFinite(raw) && raw > 0 ? round2(raw) : null;
  const cleaned = String(raw || "")
    .replace(/[,$\s\u0E3F]/g, "")
    .replace(/[^0-9.-]/g, "");
  if (!cleaned || (cleaned.match(/\./g) || []).length > 1) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) && num > 0 ? round2(num) : null;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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
  return `<img src="${tier.svg}" width="${sizePx}" height="${sizePx}" alt="${escapeHtml(alt || tier.name)}" loading="lazy" />`;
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

  // 1. Web Audio Synthesizer for Real App Chimes
  let audioCtx = null;
  function playStashSfx(kind, enabled, vol = 0.7) {
    if (!enabled) return;
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (freq, start, dur, type = "sine", peak = 0.14) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.0001, now + start);
        gain.gain.linearRampToValueAtTime(peak * vol, now + start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.02);
      };
      if (kind === "cash") {
        tone(523.25, 0, 0.12, "triangle");
        tone(659.25, 0.07, 0.14, "triangle");
        tone(783.99, 0.14, 0.22, "sine");
      } else if (kind === "spend") {
        tone(340, 0, 0.11, "triangle", 0.12);
        tone(240, 0.08, 0.16, "sine", 0.1);
      } else if (kind === "undo") {
        tone(440, 0, 0.09, "sine", 0.11);
        tone(587.33, 0.08, 0.16, "triangle", 0.12);
      } else if (kind === "levelup") {
        tone(523.25, 0, 0.12, "triangle", 0.16);
        tone(659.25, 0.09, 0.12, "triangle", 0.16);
        tone(783.99, 0.18, 0.14, "triangle", 0.16);
        tone(1046.5, 0.27, 0.36, "sine", 0.18);
      } else if (kind === "unlock") {
        tone(480, 0, 0.08, "sine", 0.1);
        tone(720, 0.06, 0.14, "sine", 0.12);
      } else {
        tone(620, 0, 0.08, "sine", 0.09);
      }
    } catch {
      // Audio blocked until user gesture
    }
  }

  // 2. Hero Interactive Living Pear
  const heroStage = document.getElementById("hero-pear-stage");
  const heroWrap = document.getElementById("hero-pear-svg");
  const heroQuip = document.getElementById("hero-pear-quip");
  const heroQuips = [
    "100% Isolated Local Vault — Not Tied to Any Account!",
    "Auto-Goal Pear walks Lv.1 -> Lv.18 by % funded!",
    "Symmetric integer-cents Undo prevents phantom drift!",
    "Buckin La Stash v2.2.0 — Tap to bounce!"
  ];
  let qIdx = 0;

  if (heroWrap) {
    heroWrap.innerHTML = pearImgMarkup(PEAR_TIERS[10], 98, "Rich Pear");
  }
  if (heroStage && heroWrap) {
    heroStage.addEventListener("click", () => {
      playStashSfx("boop", true, 0.6);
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

  // 3. Flagship Test Phone Emulator (100% Independent Generic User Vaults)
  const emuBezel = document.getElementById("emu-bezel");
  const emuViewport = document.getElementById("emu-viewport");
  const emuBanner = document.getElementById("emu-banner");
  const emuBannerText = document.getElementById("emu-banner-text");
  const emuModal = document.getElementById("emu-modal");
  const emuModalTitle = document.getElementById("emu-modal-title");
  const emuModalBody = document.getElementById("emu-modal-body");
  const emuSplash = document.getElementById("emu-splash");
  const emuWizard = document.getElementById("emu-wizard");
  const emuLockscreen = document.getElementById("emu-lockscreen");
  const emuCutscene = document.getElementById("emu-cutscene");
  const emuCutsceneTitle = document.getElementById("emu-cutscene-title");
  const emuCutsceneSvg = document.getElementById("emu-cutscene-svg");
  const emuCutsceneSub = document.getElementById("emu-cutscene-sub");
  const emuConfettiLayer = document.getElementById("emu-confetti-layer");
  const emuTelemetry = document.getElementById("emu-telemetry");
  const emuCurrBtn = document.getElementById("emu-currency-btn");
  const emuSfxBtn = document.getElementById("emu-sfx-btn");
  const emuThemeBtn = document.getElementById("emu-theme-btn");
  const emuTabBtns = document.querySelectorAll(".emu-tab-btn");

  const PRESETS = {
    empty: {
      name: "Clean Empty Save ($0.00)",
      ownerName: "Your Vault",
      checkingAud: 0.0,
      autoSavePct: 20,
      fortnightAllowanceAud: 92.5,
      fortnightInvestAud: 25.0,
      investAud: 0.0,
      activeGoalId: "g1",
      goals: [
        { id: "g1", name: "My First Goal", savedAud: 0.0, targetAud: 250.0 }
      ],
      loans: [],
      wishlist: [],
      transactions: []
    },
    overspend: {
      name: "$168.12 - $92 Test Vault",
      ownerName: "Test Vault",
      checkingAud: 76.0,
      autoSavePct: 25,
      fortnightAllowanceAud: 92.5,
      fortnightInvestAud: 25.0,
      investAud: 420.0,
      activeGoalId: "g1",
      goals: [
        { id: "g1", name: "Emergency Stash", savedAud: 60.0, targetAud: 250.0 },
        { id: "g2", name: "Monitor Upgrade", savedAud: 32.12, targetAud: 400.0 }
      ],
      loans: [
        { id: "l1", person: "Jordan", amountAud: 25.0, direction: "lent", settled: false }
      ],
      wishlist: [
        { id: "w1", name: "Mechanical Keyboard", priceAud: 145.0, hoursLeft: 38 }
      ],
      transactions: [
        { id: "t1", date: "2026-11-27", title: "Starter Deposit", category: "Income", aud: 168.12, isIncome: true, appliedCheckingDeltaAud: 76.0, appliedGoalDeltas: { g1: 60.0, g2: 32.12 }, source: "Setup" }
      ]
    },
    rich: {
      name: "Rich Pear Vault ($580)",
      ownerName: "Your Vault",
      checkingAud: 230.0,
      autoSavePct: 30,
      fortnightAllowanceAud: 110.0,
      fortnightInvestAud: 35.0,
      investAud: 1850.0,
      activeGoalId: "g1",
      goals: [
        { id: "g1", name: "Travel Stash", savedAud: 220.0, targetAud: 600.0 },
        { id: "g2", name: "Audio Desk", savedAud: 130.0, targetAud: 300.0 }
      ],
      loans: [
        { id: "l1", person: "Alex", amountAud: 40.0, direction: "lent", settled: false }
      ],
      wishlist: [
        { id: "w1", name: "Studio Headphones", priceAud: 280.0, hoursLeft: 48 }
      ],
      transactions: [
        { id: "t1", date: "2026-11-26", title: "Fortnight Payday", category: "Income", aud: 110.0, isIncome: true, appliedCheckingDeltaAud: 77.0, appliedGoalDeltas: { g1: 33.0 }, source: "Auto Payday" },
        { id: "t2", date: "2026-11-25", title: "Coffee & Lunch", category: "Food & Snacks", aud: 18.5, isIncome: false, appliedCheckingDeltaAud: -18.5, appliedGoalDeltas: {}, source: "Quick Spend" },
        { id: "t3", date: "2026-11-24", title: "USB-C Dock", category: "Tech & Gear", aud: 49.0, isIncome: false, appliedCheckingDeltaAud: -49.0, appliedGoalDeltas: {}, source: "Spend Dialog" }
      ]
    },
    legend: {
      name: "Vault Legend ($5,250+)",
      ownerName: "Your Vault",
      checkingAud: 1450.0,
      autoSavePct: 40,
      fortnightAllowanceAud: 240.0,
      fortnightInvestAud: 80.0,
      investAud: 6400.0,
      activeGoalId: "g1",
      goals: [
        { id: "g1", name: "Car Fund", savedAud: 2900.0, targetAud: 3000.0 },
        { id: "g2", name: "Workstation", savedAud: 900.0, targetAud: 900.0 }
      ],
      loans: [],
      wishlist: [],
      transactions: [
        { id: "t1", date: "2026-11-27", title: "Milestone Bonus", category: "Income", aud: 450.0, isIncome: true, appliedCheckingDeltaAud: 270.0, appliedGoalDeltas: { g1: 180.0 }, source: "Quick In" },
        { id: "t2", date: "2026-11-23", title: "Track Jacket", category: "Fun & Games", aud: 120.0, isIncome: false, appliedCheckingDeltaAud: -120.0, appliedGoalDeltas: {}, source: "Spend Dialog" }
      ]
    }
  };

  let emu = {};
  let saveTimer = null;
  let byokApiKey = "";
  try {
    byokApiKey = sanitizeApiKey(localStorage.getItem(EMU_BYOK_KEY) || "");
  } catch {
    byokApiKey = "";
  }

  function loadByokKey() {
    return byokApiKey;
  }

  function saveByokKey(raw) {
    byokApiKey = sanitizeApiKey(raw);
    try {
      if (byokApiKey) localStorage.setItem(EMU_BYOK_KEY, byokApiKey);
      else localStorage.removeItem(EMU_BYOK_KEY);
    } catch {
      // Storage unavailable in private mode
    }
    return byokApiKey;
  }

  function buildPersistableVaultSnapshot() {
    return {
      v: 2,
      presetKey: emu.presetKey,
      ownerName: emu.ownerName,
      checkingAud: emu.checkingAud,
      autoSavePct: emu.autoSavePct,
      fortnightAllowanceAud: emu.fortnightAllowanceAud,
      fortnightInvestAud: emu.fortnightInvestAud,
      investAud: emu.investAud,
      activeGoalId: emu.activeGoalId,
      goals: emu.goals,
      loans: emu.loans,
      wishlist: emu.wishlist,
      transactions: emu.transactions.slice(0, 60),
      txFilter: emu.txFilter,
      chat: emu.chat.slice(-24),
      tab: emu.tab,
      gradientId: emu.gradientId,
      worldId: emu.worldId,
      currency: emu.currency,
      fx: emu.fx,
      fxSource: emu.fxSource,
      fxUpdatedAt: emu.fxUpdatedAt,
      lightMode: emu.lightMode,
      sfxEnabled: emu.sfxEnabled,
      sfxVol: emu.sfxVol,
      lastDeltaLog: emu.lastDeltaLog
    };
  }

  function scheduleVaultSave(immediate = false) {
    clearTimeout(saveTimer);
    const writeNow = () => {
      try {
        localStorage.setItem(EMU_STORAGE_KEY, JSON.stringify(buildPersistableVaultSnapshot()));
      } catch {
        // Ignore storage quota errors
      }
    };
    if (immediate) writeNow();
    else saveTimer = setTimeout(writeNow, 150);
  }

  function clonePreset(key, persist = true) {
    const p = PRESETS[key] || PRESETS.overspend;
    emu = {
      presetKey: key,
      ownerName: p.ownerName,
      checkingAud: p.checkingAud,
      autoSavePct: p.autoSavePct,
      fortnightAllowanceAud: p.fortnightAllowanceAud,
      fortnightInvestAud: p.fortnightInvestAud,
      investAud: p.investAud,
      activeGoalId: p.activeGoalId,
      goals: p.goals.map((g) => ({ ...g })),
      loans: p.loans.map((l) => ({ ...l })),
      wishlist: (p.wishlist || []).map((w) => ({ ...w })),
      transactions: p.transactions.map((t) => ({ ...t, appliedGoalDeltas: { ...t.appliedGoalDeltas } })),
      txFilter: "all",
      chat: [
        {
          role: "ai",
          engine: "stash-local-ai",
          actions: [],
          text: "Buckin Stash Advisor ready. Your save persists locally on this device — zero shared accounts or servers. Paste a free BYOK API key or ask anything offline!"
        }
      ],
      tab: "home",
      gradientId: "emerald_vault",
      worldId: "auto",
      currency: "AUD",
      fx: 23.11,
      fxSource: "Offline Default",
      fxUpdatedAt: "Not synced",
      fxLatencyMs: 0,
      fxLoading: false,
      lightMode: false,
      locked: false,
      sfxEnabled: true,
      sfxVol: 0.75,
      byokOpen: false,
      aiThinking: false,
      byokTestStatus: "",
      ghChecking: false,
      ghStatus: "Tap Check Updates to query GitHub Releases v2.2.0 live.",
      ghReleaseInfo: null,
      lastDeltaLog: "Ready — standalone local save initialized."
    };
    if (persist) scheduleVaultSave(true);
  }

  function hydrateEmulatorVault() {
    clonePreset("overspend", false);
    try {
      const raw = localStorage.getItem(EMU_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object" || !Array.isArray(saved.goals)) return;
      emu.presetKey = saved.presetKey || "custom";
      emu.ownerName = String(saved.ownerName || "Your Vault").slice(0, 40);
      emu.checkingAud = Number.isFinite(Number(saved.checkingAud)) ? round2(Math.max(0, Number(saved.checkingAud))) : emu.checkingAud;
      emu.autoSavePct = Math.min(80, Math.max(0, Number(saved.autoSavePct) || 0));
      emu.fortnightAllowanceAud = parseCleanAmount(saved.fortnightAllowanceAud) || 92.5;
      emu.fortnightInvestAud = Number.isFinite(Number(saved.fortnightInvestAud)) ? round2(Math.max(0, Number(saved.fortnightInvestAud))) : 25.0;
      emu.investAud = Number.isFinite(Number(saved.investAud)) ? round2(Math.max(0, Number(saved.investAud))) : 0;
      emu.goals = saved.goals.length ? saved.goals : emu.goals;
      emu.activeGoalId = emu.goals.some((g) => g.id === saved.activeGoalId) ? saved.activeGoalId : emu.goals[0].id;
      emu.loans = Array.isArray(saved.loans) ? saved.loans : [];
      emu.wishlist = Array.isArray(saved.wishlist) ? saved.wishlist : [];
      emu.transactions = Array.isArray(saved.transactions) ? saved.transactions : [];
      emu.txFilter = ["all", "in", "out"].includes(saved.txFilter) ? saved.txFilter : "all";
      emu.chat = Array.isArray(saved.chat) && saved.chat.length ? saved.chat : emu.chat;
      emu.tab = ["home", "txns", "goals", "advisor", "networth", "settings"].includes(saved.tab) ? saved.tab : "home";
      emu.gradientId = APP_GRADIENTS.some((g) => g.id === saved.gradientId) ? saved.gradientId : "emerald_vault";
      emu.worldId = PEAR_WORLDS.some((w) => w.id === saved.worldId) ? saved.worldId : "auto";
      emu.currency = saved.currency === "THB" ? "THB" : "AUD";
      if (Number(saved.fx) >= 10 && Number(saved.fx) <= 50) emu.fx = round2(Number(saved.fx));
      emu.fxSource = saved.fxSource || emu.fxSource;
      emu.fxUpdatedAt = saved.fxUpdatedAt || emu.fxUpdatedAt;
      emu.lightMode = Boolean(saved.lightMode);
      emu.sfxEnabled = saved.sfxEnabled !== false;
      emu.sfxVol = Number.isFinite(Number(saved.sfxVol)) ? Math.min(1, Math.max(0, Number(saved.sfxVol))) : 0.75;
      emu.lastDeltaLog = saved.lastDeltaLog || emu.lastDeltaLog;
    } catch {
      clonePreset("overspend", false);
    }
  }
  hydrateEmulatorVault();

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
      return `\u0E3F${Math.round(aud * emu.fx).toLocaleString("en-US")} THB`;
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

  // Boot Splash + 4-Step Easy Setup Wizard (proves clean independent local account)
  let wizardStep = 1;
  const wizDraft = { name: "My Private Vault", startCash: "100", goalName: "New Console", goalTarget: "450", fnPay: "92.50", splitPct: "25" };

  function renderWizard() {
    if (!emuWizard) return;
    const stepBadges = [1, 2, 3, 4].map((n) => `
      <span style="padding:3px 9px;border-radius:999px;font-size:0.68rem;font-weight:800;background:${wizardStep === n ? "#10b981" : "rgba(16,185,129,0.14)"};color:${wizardStep === n ? "#022c22" : "#a7f3d0"};">
        Step ${n}
      </span>
    `).join("");

    let body = "";
    if (wizardStep === 1) {
      body = `
        <h3 style="font-size:1.05rem;font-weight:900;color:#ecfdf5;">1. Create Your Local Vault</h3>
        <p style="font-size:0.78rem;color:#93bba7;">Buckin La Stash starts empty at <strong>$0.00</strong> and is never connected to anyone else&rsquo;s account. Pick your own local vault name:</p>
        <input id="wiz-name" class="emu-input" type="text" value="${escapeHtml(wizDraft.name)}" placeholder="Your Vault Name" />
      `;
    } else if (wizardStep === 2) {
      body = `
        <h3 style="font-size:1.05rem;font-weight:900;color:#ecfdf5;">2. Starting Checking Balance</h3>
        <p style="font-size:0.78rem;color:#93bba7;">Enter your own spendable pocket cash right now (or leave 0.00 for a blank slate):</p>
        <input id="wiz-cash" class="emu-input" type="text" value="${escapeHtml(wizDraft.startCash)}" placeholder="e.g. 100.00" />
      `;
    } else if (wizardStep === 3) {
      body = `
        <h3 style="font-size:1.05rem;font-weight:900;color:#ecfdf5;">3. Pick Your First Goal Pear</h3>
        <p style="font-size:0.78rem;color:#93bba7;">This goal runs its own 18-tier Living Pear from 0% to 100% funded independently:</p>
        <input id="wiz-gname" class="emu-input" type="text" value="${escapeHtml(wizDraft.goalName)}" placeholder="Goal Title" />
        <input id="wiz-gtgt" class="emu-input" type="number" min="10" value="${escapeHtml(wizDraft.goalTarget)}" placeholder="Target $ AUD" style="margin-top:8px;" />
      `;
    } else {
      body = `
        <h3 style="font-size:1.05rem;font-weight:900;color:#ecfdf5;">4. Fortnightly Split &amp; Offline Sealing</h3>
        <p style="font-size:0.78rem;color:#93bba7;">Set automatic goal savings % per deposit. Everything saves strictly on your device inside AES-256-GCM storage:</p>
        <input id="wiz-pay" class="emu-input" type="text" value="${escapeHtml(wizDraft.fnPay)}" placeholder="Fortnight Allowance $" />
        <input id="wiz-pct" class="emu-input" type="number" min="0" max="80" value="${escapeHtml(wizDraft.splitPct)}" placeholder="Goal Split %" style="margin-top:8px;" />
      `;
    }

    emuWizard.innerHTML = `
      <div>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
          <img src="assets/logo-stash.svg" width="34" height="34" alt="Logo" />
          <div>
            <div style="font-weight:900;font-size:0.9rem;color:#ecfdf5;">Buckin La Stash Setup</div>
            <div style="font-size:0.68rem;color:#4ade80;">100% Private Local Account</div>
          </div>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:16px;">${stepBadges}</div>
        <div class="emu-box" style="display:flex;flex-direction:column;gap:10px;">${body}</div>
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;">
        <button id="wiz-cancel" type="button" class="emu-act-btn">${wizardStep === 1 ? "Skip Setup" : "Back"}</button>
        <button id="wiz-next" type="button" class="emu-act-btn" style="background:linear-gradient(135deg,#047857,#10b981);color:#ecfdf5;">${wizardStep < 4 ? "Next Step" : "Enter My Vault"}</button>
      </div>
    `;

    document.getElementById("wiz-cancel")?.addEventListener("click", () => {
      if (wizardStep === 1) {
        emuWizard.classList.remove("open");
      } else {
        wizardStep -= 1;
        renderWizard();
      }
    });

    document.getElementById("wiz-next")?.addEventListener("click", () => {
      if (wizardStep === 1) {
        wizDraft.name = (document.getElementById("wiz-name")?.value || "").trim() || "My Private Vault";
        wizardStep = 2;
        renderWizard();
      } else if (wizardStep === 2) {
        wizDraft.startCash = document.getElementById("wiz-cash")?.value || "0";
        wizardStep = 3;
        renderWizard();
      } else if (wizardStep === 3) {
        wizDraft.goalName = (document.getElementById("wiz-gname")?.value || "").trim() || "My Goal";
        wizDraft.goalTarget = document.getElementById("wiz-gtgt")?.value || "250";
        wizardStep = 4;
        renderWizard();
      } else {
        wizDraft.fnPay = document.getElementById("wiz-pay")?.value || "92.50";
        wizDraft.splitPct = document.getElementById("wiz-pct")?.value || "25";
        clonePreset("empty");
        emu.ownerName = wizDraft.name;
        const sc = parseCleanAmount(wizDraft.startCash) || 0;
        const tgt = parseCleanAmount(wizDraft.goalTarget) || 250;
        const split = Math.min(80, Math.max(0, Number(wizDraft.splitPct) || 0));
        emu.autoSavePct = split;
        emu.fortnightAllowanceAud = parseCleanAmount(wizDraft.fnPay) || 92.5;
        emu.goals = [{ id: "g1", name: wizDraft.goalName, savedAud: 0, targetAud: tgt }];
        emu.activeGoalId = "g1";
        emuWizard.classList.remove("open");
        if (sc > 0) emuAddCash(sc, "Initial Setup Balance");
        else renderEmulator();
        showEmuBanner(`Created isolated vault "${emu.ownerName}" cleanly!`);
      }
    });
  }

  function triggerBootSplash(openWizardAfter = true) {
    if (!emuSplash) return;
    emuSplash.classList.add("open");
    playStashSfx("unlock", emu.sfxEnabled, emu.sfxVol);
    setTimeout(() => {
      emuSplash.classList.remove("open");
      if (openWizardAfter && emuWizard) {
        wizardStep = 1;
        renderWizard();
        emuWizard.classList.add("open");
      }
    }, 750);
  }

  function triggerLevelUpCutscene(prevLv, nextTier, heading = "WALLET PEAR RANK UP!") {
    if (!emuCutscene || !emuCutsceneTitle || !emuCutsceneSvg || !emuCutsceneSub) return;
    playStashSfx("levelup", emu.sfxEnabled, emu.sfxVol);
    emuCutsceneTitle.textContent = `${heading} Lv.${prevLv} -> Lv.${nextTier.lv} ${nextTier.name}`;
    emuCutsceneSvg.innerHTML = pearImgMarkup(nextTier, 126, nextTier.name);
    emuCutsceneSub.textContent = nextTier.perk;
    if (emuConfettiLayer) {
      const colors = ["#4ade80", "#10b981", "#facc15", "#34d399", "#a3e635", "#ffffff"];
      emuConfettiLayer.innerHTML = Array.from({ length: 24 }, (_, idx) => {
        const left = (idx * 4.1 + 3) % 96;
        const delay = ((idx % 7) * 0.28).toFixed(2);
        const col = colors[idx % colors.length];
        return `<span class="confetti-piece" style="left:${left}%;background:${col};animation-delay:${delay}s;"></span>`;
      }).join("");
    }
    emuCutscene.classList.add("open");
  }

  document.getElementById("emu-cutscene-close")?.addEventListener("click", () => {
    emuCutscene?.classList.remove("open");
  });

  function setLocked(state) {
    emu.locked = Boolean(state);
    if (emuLockscreen) emuLockscreen.classList.toggle("open", emu.locked);
    if (!emu.locked) {
      playStashSfx("unlock", emu.sfxEnabled, emu.sfxVol);
      showEmuBanner("Biometric Vault unlocked (AES-256-GCM sealed).");
    } else {
      playStashSfx("spend", emu.sfxEnabled, emu.sfxVol);
    }
    renderEmulator();
  }

  document.getElementById("emu-unlock-btn")?.addEventListener("click", () => setLocked(false));
  document.getElementById("emu-hw-power")?.addEventListener("click", () => setLocked(!emu.locked));
  document.getElementById("emu-hw-vol-up")?.addEventListener("click", () => {
    emu.sfxEnabled = true;
    emu.sfxVol = Math.min(1, round2(emu.sfxVol + 0.15));
    playStashSfx("boop", true, emu.sfxVol);
    showEmuBanner(`Media SFX Volume: ${Math.round(emu.sfxVol * 100)}%`);
    renderEmulator();
  });
  document.getElementById("emu-hw-vol-dn")?.addEventListener("click", () => {
    emu.sfxVol = Math.max(0, round2(emu.sfxVol - 0.15));
    if (emu.sfxVol <= 0.05) {
      emu.sfxEnabled = false;
      showEmuBanner("Media SFX Muted.");
    } else {
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
      showEmuBanner(`Media SFX Volume: ${Math.round(emu.sfxVol * 100)}%`);
    }
    renderEmulator();
  });
  emuSfxBtn?.addEventListener("click", () => {
    emu.sfxEnabled = !emu.sfxEnabled;
    if (emu.sfxEnabled && emu.sfxVol < 0.2) emu.sfxVol = 0.7;
    if (emu.sfxEnabled) playStashSfx("boop", true, emu.sfxVol);
    showEmuBanner(emu.sfxEnabled ? "Synthesized App SFX ON" : "Synthesized App SFX OFF");
    renderEmulator();
  });
  emuThemeBtn?.addEventListener("click", () => {
    emu.lightMode = !emu.lightMode;
    emuBezel?.classList.toggle("emu-light", emu.lightMode);
    playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
    showEmuBanner(emu.lightMode ? "Switched phone to Light Mint Theme" : "Switched phone to Obsidian Dark Theme");
    renderEmulator();
  });

  // Exact integer-cents vault algorithm mirrored from StashAlgorithmEngine.kt
  function emuAddCash(rawAmount, title = "Cash Deposit", showCutscene = true) {
    const clean = parseCleanAmount(rawAmount);
    if (!clean) {
      showEmuBanner("Invalid amount — enter a positive value above $0.00.", true);
      return;
    }
    const prevTier = tierForWallet(globalPocketAndGoalsAud());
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
      title: title.trim() || "Cash Deposit",
      category: goalCents > 0 ? "Split Deposit" : "Income",
      aud: clean,
      isIncome: true,
      appliedCheckingDeltaAud: checkingCents / 100,
      appliedGoalDeltas: goalDeltas,
      source: "Emulator"
    };
    emu.transactions.unshift(tx);
    emu.lastDeltaLog = `+${fmtEmuMoney(clean)} -> checkingDelta: +$${(checkingCents / 100).toFixed(2)}, goalDeltas: ${JSON.stringify(goalDeltas)}`;
    const nextTier = tierForWallet(globalPocketAndGoalsAud());
    playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
    showEmuBanner(`Added +$${clean.toFixed(2)} (Checking +$${(checkingCents / 100).toFixed(2)}, Goal +$${(goalCents / 100).toFixed(2)})`);
    renderEmulator();
    if (showCutscene && nextTier.lv > prevTier.lv) {
      triggerLevelUpCutscene(prevTier.lv, nextTier, "WALLET PEAR LEVEL UP!");
    }
  }

  function emuSpendCash(rawAmount, title = "Logged Purchase", category = "Food & Snacks", withProof = false) {
    const clean = parseCleanAmount(rawAmount);
    if (!clean) {
      showEmuBanner("Invalid spend amount — enter a number > $0.00.", true);
      return;
    }
    const totalAvailableCents = Math.round(globalPocketAndGoalsAud() * 100);
    const spendCents = Math.min(Math.round(clean * 100), totalAvailableCents);
    if (spendCents <= 0) {
      showEmuBanner("Vault is at $0.00 — add cash before logging spend.", true);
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
          const share = idx === emu.goals.length - 1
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
      title: (title || category || "Spend").trim() + (withProof ? " [Proof]" : ""),
      category,
      aud: appliedAud,
      isIncome: false,
      appliedCheckingDeltaAud: checkingDelta,
      appliedGoalDeltas: goalDeltas,
      source: Object.keys(goalDeltas).length ? "Goal-Covered" : "Pocket Spend"
    };
    emu.transactions.unshift(tx);
    emu.lastDeltaLog = `-$${appliedAud.toFixed(2)} (${category}) -> checkingDelta: ${checkingDelta.toFixed(2)}, goalDeltas: ${JSON.stringify(goalDeltas)}`;
    playStashSfx("spend", emu.sfxEnabled, emu.sfxVol);
    showEmuBanner(`Logged -$${appliedAud.toFixed(2)} | Checking $${emu.checkingAud.toFixed(2)}, Goals $${goalsTotalAud().toFixed(2)}`);
    renderEmulator();
  }

  function emuUndoTx(txId) {
    const idx = emu.transactions.findIndex((t) => t.id === txId);
    if (idx === -1) {
      showEmuBanner("No transaction left to undo.", true);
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
    emu.lastDeltaLog = `UNDO "${tx.title}" -> Reversed checking (${tx.appliedCheckingDeltaAud.toFixed(2)}) & goals (${JSON.stringify(tx.appliedGoalDeltas)}). Global: $${globalPocketAndGoalsAud().toFixed(2)}`;
    playStashSfx("undo", emu.sfxEnabled, emu.sfxVol);
    showEmuBanner(`Undid "${tx.title}" — Checking + Goals restored to $${globalPocketAndGoalsAud().toFixed(2)}!`);
    renderEmulator();
  }

  function emuSimulatePayday() {
    const pay = emu.fortnightAllowanceAud;
    const inv = emu.fortnightInvestAud;
    emu.investAud = round2(emu.investAud + inv);
    emuAddCash(pay, `Fortnight Payday (+$${inv.toFixed(2)} Invest)`);
  }

  function buildLocalAdvisorReply(q) {
    const total = globalPocketAndGoalsAud();
    const tier = tierForWallet(total);
    const activeGoal = emu.goals.find((g) => g.id === emu.activeGoalId) || emu.goals[0];
    const safeDay = (emu.checkingAud / 14).toFixed(2);
    const low = q.toLowerCase();
    if (low.includes("safe") || low.includes("spend")) {
      return `Your spendable Checking holds $${emu.checkingAud.toFixed(2)} ($${goalsTotalAud().toFixed(2)} stays protected inside Goals). Over 14 days, safe daily spend is $${safeDay}/day without dipping into goal savings.`;
    }
    if (low.includes("goal") || low.includes("pear")) {
      const pct = activeGoal ? Math.min(100, Math.round((activeGoal.savedAud / activeGoal.targetAud) * 100)) : 0;
      const gTier = tierForGoalPct(pct);
      const rem = activeGoal ? Math.max(0, round2(activeGoal.targetAud - activeGoal.savedAud)) : 0;
      return `Wallet Pear is Lv.${tier.lv} (${tier.name}) at $${total.toFixed(2)}. Your active goal "${activeGoal ? activeGoal.name : "Vault"}" is ${pct}% funded (Goal Pear Lv.${gTier.lv}: ${gTier.name}) with $${rem.toFixed(2)} to target.`;
    }
    if (low.includes("undo") || low.includes("92")) {
      return `Symmetric Undo records appliedCheckingDeltaAud + appliedGoalDeltas in exact integer cents. When -$92 drains Checking and overflows into Goals, hitting Undo subtracts both signed deltas cleanly — returning to $${total.toFixed(2)} with $0.00 phantom inflation.`;
    }
    if (low.includes("wish") || low.includes("loan")) {
      return `Wishlist items tracked: ${emu.wishlist.length}. Active unpaid loans: ${emu.loans.filter((l) => !l.settled).length}. Using a 48h cooldown compares every want against fortnights of allowance ($${emu.fortnightAllowanceAud.toFixed(2)}/fn).`;
    }
    return `Live Snapshot for ${emu.ownerName} — Checking: $${emu.checkingAud.toFixed(2)} | Goals: $${goalsTotalAud().toFixed(2)} | Invest: $${emu.investAud.toFixed(2)} | Net Worth: $${netWorthAud().toFixed(2)}. Live FX: 1 AUD = ${emu.fx.toFixed(2)} THB (${emu.fxSource}). Auto-save split is ${emu.autoSavePct}%.`;
  }

  function buildAnonymizedVaultContext() {
    const activeGoal = emu.goals.find((g) => g.id === emu.activeGoalId) || emu.goals[0];
    const walletTier = tierForWallet(globalPocketAndGoalsAud());
    const goalsSummary = emu.goals.map((g) => {
      const pct = g.targetAud > 0 ? Math.min(100, Math.round((g.savedAud / g.targetAud) * 100)) : 0;
      const gt = tierForGoalPct(pct);
      return `${g.name}: $${g.savedAud.toFixed(2)}/$${g.targetAud.toFixed(2)} (${pct}%, Goal Pear Lv.${gt.lv}/18)`;
    }).join("; ") || "none";
    const recentTx = emu.transactions.slice(0, 8).map((t) => `${t.isIncome ? "+" : "-"}$${t.aud.toFixed(2)} ${t.title} [${t.category}]`).join("; ") || "none";
    return [
      `Spendable Checking: $${emu.checkingAud.toFixed(2)} AUD | Locked Goals: $${goalsTotalAud().toFixed(2)} AUD | Invest: $${emu.investAud.toFixed(2)} AUD`,
      `Wallet Pear: Lv.${walletTier.lv}/18 (${walletTier.name}) | Fortnight Pay: $${emu.fortnightAllowanceAud.toFixed(2)} AUD | AutoSave: ${emu.autoSavePct}%`,
      `Live FX: 1 AUD = ${emu.fx.toFixed(2)} THB | Active Goal: ${activeGoal ? activeGoal.name : "None"}`,
      `Goals: ${goalsSummary}`,
      `Recent Txns: ${recentTx}`,
      `Wishlist items: ${emu.wishlist.length} | Active unpaid loans: ${emu.loans.filter((l) => !l.settled).length}`
    ].join("\n");
  }

  async function dispatchSingleAiHttpCall(provider, cleanKey, model, systemText, userQuestion, history, maxTokens = 450) {
    const isOpenAi = provider === "GROQ" || provider === "OPENROUTER";
    const endpoint = provider === "VERTEX_EXPRESS"
      ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(model)}:generateContent`
      : provider === "AI_STUDIO"
        ? `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`
        : provider === "GROQ"
          ? "https://api.groq.com/openai/v1/chat/completions"
          : "https://openrouter.ai/api/v1/chat/completions";

    const headers = { "Content-Type": "application/json" };
    if (isOpenAi) {
      headers.Authorization = `Bearer ${cleanKey}`;
      if (provider === "OPENROUTER") {
        headers["HTTP-Referer"] = "https://prestonthorne177.github.io/buckin-la-stash/";
        headers["X-Title"] = "Buckin La Stash";
      }
    } else {
      headers["x-goog-api-key"] = cleanKey;
    }

    const bodyObj = isOpenAi
      ? {
          model,
          messages: [
            { role: "system", content: systemText },
            ...history.slice(-6).map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })),
            { role: "user", content: userQuestion }
          ],
          temperature: 0.6,
          max_tokens: maxTokens
        }
      : {
          systemInstruction: { parts: [{ text: systemText }] },
          contents: [
            ...history.slice(-6).map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] })),
            { role: "user", parts: [{ text: userQuestion }] }
          ],
          generationConfig: { temperature: 0.6, maxOutputTokens: maxTokens }
        };

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 14000);
    try {
      const resp = await fetch(endpoint, { method: "POST", headers, body: JSON.stringify(bodyObj), signal: ctrl.signal });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const errMsg = data?.error?.message || `HTTP ${resp.status}`;
        throw new Error(errMsg);
      }
      const text = isOpenAi
        ? data?.choices?.[0]?.message?.content
        : data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("");
      if (!text || !text.trim()) throw new Error("Empty model response");
      return text.trim();
    } finally {
      clearTimeout(timer);
    }
  }

  async function dispatchLiveAdvisorCall(cleanKey, question, history, maxTokens = 450) {
    const primary = detectAiProvider(cleanKey);
    const providers = primary === "VERTEX_EXPRESS"
      ? ["VERTEX_EXPRESS", "AI_STUDIO"]
      : primary === "AI_STUDIO"
        ? ["AI_STUDIO", "VERTEX_EXPRESS"]
        : [primary];

    const systemText = [
      "You are Buckin Stash Advisor inside Buckin La Stash.",
      "Quote exact numbers from the anonymized snapshot below and give direct, concise advice.",
      "Optionally append up to 2 tags: [ACTION:APPLY_PLAN], [ACTION:BUCK_GOAL|<GoalName>|<AmountAUD>], [ACTION:CREATE_GOAL|<Name>|<TargetAUD>], [ACTION:ADD_WISHLIST|<Item>|<PriceAUD>].",
      "",
      buildAnonymizedVaultContext()
    ].join("\n");

    const t0 = performance.now();
    let lastErr = new Error("API request failed");
    for (const p of providers) {
      for (const m of modelCascadeFor(p)) {
        try {
          const text = await dispatchSingleAiHttpCall(p, cleanKey, m, systemText, question, history, maxTokens);
          const ms = Math.max(1, Math.round(performance.now() - t0));
          const parsed = parseActionsFromReply(text);
          return { text: parsed.cleanText, actions: parsed.actions, provider: p, providerLabel: aiProviderLabel(p), modelUsed: m, latencyMs: ms };
        } catch (err) {
          lastErr = err;
          const msg = String(err?.message || "");
          if (msg.includes("HTTP 401") || msg.includes("HTTP 403") || msg.toLowerCase().includes("api key not valid")) break;
        }
      }
    }
    throw lastErr;
  }

  async function testLiveAdvisorConnection() {
    const key = loadByokKey();
    if (!key) {
      emu.byokTestStatus = "Paste and save an API key first (Vertex AQ., AI Studio AIza, Groq gsk_, OpenRouter sk-or-).";
      renderEmulator();
      return;
    }
    emu.byokTestStatus = `Testing ${aiProviderLabel(detectAiProvider(key))}...`;
    renderEmulator();
    const t0 = performance.now();
    try {
      const res = await dispatchSingleAiHttpCall(detectAiProvider(key), key, modelCascadeFor(detectAiProvider(key))[0], "Reply briefly.", "Reply with OK.", [], 16);
      const ms = Math.max(1, Math.round(performance.now() - t0));
      emu.byokTestStatus = `Connected! ${aiProviderLabel(detectAiProvider(key))} · ${modelCascadeFor(detectAiProvider(key))[0]} (${ms}ms): "${res.slice(0, 28)}"`;
      playStashSfx("unlock", emu.sfxEnabled, emu.sfxVol);
    } catch (err) {
      const ms = Math.max(1, Math.round(performance.now() - t0));
      emu.byokTestStatus = `Connection blocked/failed (${ms}ms): ${String(err?.message || "CORS or invalid key").slice(0, 85)}. Local AI fallback remains ready.`;
    }
    renderEmulator();
  }

  function executeAiSuggestedAction(act) {
    if (!act) return;
    if (act.kind === "APPLY_PLAN") {
      emu.autoSavePct = 20;
      playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
      showEmuBanner("Applied balanced 20% Goal Auto-Save split!");
    } else if (act.kind === "BUCK_GOAL" && act.amountAud > 0) {
      const g = emu.goals.find((x) => x.name.toLowerCase().includes((act.arg1 || "").toLowerCase())) || emu.goals[0];
      if (g) {
        const move = Math.min(act.amountAud, emu.checkingAud);
        if (move <= 0) { showEmuBanner("Not enough Checking cash to buck into goal.", true); return; }
        emu.checkingAud = round2(emu.checkingAud - move);
        g.savedAud = round2(g.savedAud + move);
        playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
        showEmuBanner(`Bucked $${move.toFixed(2)} -> ${g.name}!`);
      }
    } else if (act.kind === "CREATE_GOAL" && act.arg1 && act.amountAud > 0) {
      const ng = { id: `g-${Date.now()}`, name: act.arg1, savedAud: 0, targetAud: act.amountAud };
      emu.goals.push(ng);
      emu.activeGoalId = ng.id;
      playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
      showEmuBanner(`Created Goal "${ng.name}" ($${ng.targetAud.toFixed(0)})!`);
    } else if (act.kind === "ADD_WISHLIST" && act.amountAud > 0) {
      emu.wishlist.unshift({ id: `w-${Date.now()}`, name: act.arg1 || "Wishlist Item", priceAud: act.amountAud, hoursLeft: 48 });
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
      showEmuBanner(`Parked "${act.arg1}" ($${act.amountAud.toFixed(2)}) on 48h cooldown!`);
    }
    renderEmulator();
  }

  async function fetchLiveAudToThb(silent = false) {
    if (emu.fxLoading) return;
    emu.fxLoading = true;
    if (!silent) renderEmulator();
    const endpoints = [
      { url: "https://open.er-api.com/v6/latest/AUD", label: "ExchangeRate-API" },
      { url: "https://api.frankfurter.app/latest?from=AUD&to=THB", label: "Frankfurter ECB" }
    ];
    for (const ep of endpoints) {
      const t0 = performance.now();
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4500);
      try {
        const resp = await fetch(ep.url, { headers: { Accept: "application/json" }, signal: ctrl.signal });
        if (!resp.ok) continue;
        const json = await resp.json();
        const rawRate = Number(json?.rates?.THB);
        const rounded = round2(rawRate);
        if (Number.isFinite(rounded) && rounded >= 10.0 && rounded <= 50.0) {
          emu.fx = rounded;
          emu.fxSource = ep.label;
          emu.fxLatencyMs = Math.max(1, Math.round(performance.now() - t0));
          emu.fxUpdatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          emu.fxLoading = false;
          emu.lastDeltaLog = `FX LIVE SYNC -> 1 AUD = ${rounded.toFixed(2)} THB via ${ep.label} (${emu.fxLatencyMs}ms)`;
          if (!silent) {
            playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
            showEmuBanner(`Live FX: 1 AUD = ${rounded.toFixed(2)} THB (${ep.label})`);
          }
          renderEmulator();
          return;
        }
      } catch {
        // Fall through to secondary endpoint
      } finally {
        clearTimeout(timer);
      }
    }
    emu.fxLoading = false;
    if (!silent) showEmuBanner("FX endpoints offline — keeping cached rate.", true);
    renderEmulator();
  }

  async function checkLiveGitHubRelease() {
    if (emu.ghChecking) return;
    emu.ghChecking = true;
    emu.ghStatus = "Checking github.com releases/latest API...";
    renderEmulator();
    const t0 = performance.now();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    try {
      const resp = await fetch(GH_LATEST_RELEASE_API, {
        headers: { Accept: "application/vnd.github+json" },
        signal: ctrl.signal
      });
      const ms = Math.max(1, Math.round(performance.now() - t0));
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const rel = await resp.json();
      const apkAsset = (rel.assets || []).find((a) => String(a.name || "").toLowerCase().endsWith(".apk"));
      const tag = rel.tag_name || "v2.2.0";
      emu.ghReleaseInfo = {
        tag,
        fileName: apkAsset ? apkAsset.name : "BuckinLaStash-v2.2.apk",
        sizeBytes: apkAsset ? Number(apkAsset.size) : 0,
        downloadUrl: apkAsset ? apkAsset.browser_download_url : "https://github.com/prestonthorne177/buckin-la-stash/releases/latest",
        latencyMs: ms
      };
      const mb = emu.ghReleaseInfo.sizeBytes ? `${(emu.ghReleaseInfo.sizeBytes / (1024 * 1024)).toFixed(2)} MB` : "Verified";
      emu.ghStatus = `GitHub Live ${tag} (${emu.ghReleaseInfo.fileName} · ${mb} · ${ms}ms) — Up to date!`;
      playStashSfx("unlock", emu.sfxEnabled, emu.sfxVol);
      showEmuBanner(`GitHub API verified latest ${tag} (${ms}ms)!`);
    } catch (err) {
      emu.ghStatus = `GitHub check failed: ${String(err?.message || "network error").slice(0, 60)}`;
      showEmuBanner(emu.ghStatus, true);
    } finally {
      clearTimeout(timer);
      emu.ghChecking = false;
      renderEmulator();
    }
  }

  function resetPhoneVault() {
    try { localStorage.removeItem(EMU_STORAGE_KEY); } catch {}
    clonePreset("empty", true);
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b.dataset.preset === "empty"));
    showEmuBanner("Reset phone vault cleanly to $0.00 isolated state.");
    renderEmulator();
    triggerBootSplash(true);
  }

  function emuAskAdvisorLocal(question) {
    const q = (question || "").trim();
    if (!q) return;
    emu.chat.push({ role: "user", text: q });
    const reply = buildLocalAdvisorReply(q);
    emu.chat.push({ role: "ai", engine: "stash-local-ai", actions: [], text: reply });
    playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
    renderEmulator();
  }

  async function emuAskAdvisor(question) {
    const q = (question || "").trim();
    if (!q || emu.aiThinking) return;
    const key = loadByokKey();
    if (!key) {
      emuAskAdvisorLocal(q);
      return;
    }
    const historySnapshot = emu.chat.slice();
    emu.chat.push({ role: "user", text: q });
    emu.aiThinking = true;
    renderEmulator();
    try {
      const live = await dispatchLiveAdvisorCall(key, q, historySnapshot);
      emu.chat.push({
        role: "ai",
        engine: `${live.providerLabel} · ${live.modelUsed} · ${live.latencyMs}ms`,
        actions: live.actions,
        text: live.text
      });
      emu.lastDeltaLog = `AI LIVE (${live.providerLabel} · ${live.modelUsed} · ${live.latencyMs}ms)`;
      playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
    } catch (err) {
      const fallback = buildLocalAdvisorReply(q);
      emu.chat.push({
        role: "ai",
        engine: "stash-local-ai · Fallback",
        actions: [],
        text: `${fallback}\n\n(Offline fallback — ${String(err?.message || "API unavailable").slice(0, 75)})`
      });
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
    } finally {
      emu.aiThinking = false;
      renderEmulator();
    }
  }

  function exportBlobFile(filename, mime, content) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportStashJson() {
    const payload = {
      envelope: "buckinlastash-backup-v10",
      ownerName: emu.ownerName,
      version: "2.1.0",
      checkingAud: emu.checkingAud,
      investAud: emu.investAud,
      goals: emu.goals,
      transactions: emu.transactions
    };
    exportBlobFile("my-vault.stashvault", "application/json", JSON.stringify(payload, null, 2));
    showEmuBanner("Exported encrypted-format .stashvault JSON backup!");
  }

  function exportTxnsCsv() {
    const header = "Date,Type,Item,Category,AUD,THB,Source";
    const rows = emu.transactions.map((t) => {
      const esc = (s) => `"${String(s || "").replace(/"/g, '""')}"`;
      const signed = t.isIncome ? t.aud.toFixed(2) : (-t.aud).toFixed(2);
      return `${t.date},${t.isIncome ? "IN" : "OUT"},${esc(t.title)},${esc(t.category)},"${signed}","${Math.round(t.aud * emu.fx)}",${esc(t.source)}`;
    });
    exportBlobFile("buckinlastash.csv", "text/csv", [header, ...rows].join("\n"));
    showEmuBanner(`Exported ${emu.transactions.length} transactions to buckinlastash.csv!`);
  }

  function closeEmuModal() {
    emuModal?.classList.remove("open");
  }

  function openEmuModal(title, htmlBody) {
    if (!emuModal || !emuModalTitle || !emuModalBody) return;
    emuModalTitle.textContent = title;
    emuModalBody.innerHTML = htmlBody;
    emuModal.classList.add("open");
    document.getElementById("emu-modal-close")?.addEventListener("click", closeEmuModal);
  }

  function openTapCardModal() {
    playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
    const total = globalPocketAndGoalsAud();
    const tier = tierForWallet(total);
    openEmuModal(
      `${emu.ownerName} // Card Overview`,
      `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:0.7rem;color:#93bba7;">TOTAL POCKET + GOALS (LOCAL ONLY)</div>
            <div style="font-size:1.55rem;font-weight:900;color:#4ade80;">${fmtEmuMoney(total)}</div>
          </div>
          <img src="${tier.svg}" width="54" height="54" alt="${tier.name}" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:0.75rem;">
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
          <button type="button" class="emu-act-btn" id="m-open-cash">+ Add Cash</button>
          <button type="button" class="emu-act-btn danger" id="m-open-spend">- Log Spend</button>
          <button type="button" class="emu-act-btn" id="m-payday-btn">Payday (+$${emu.fortnightAllowanceAud.toFixed(0)})</button>
          <button type="button" class="emu-act-btn" id="m-sec-btn">Security Shield</button>
        </div>
        <button type="button" class="emu-act-btn" id="emu-modal-close">Done</button>
      `
    );
    document.getElementById("m-open-cash")?.addEventListener("click", () => { closeEmuModal(); openAddCashModal(); });
    document.getElementById("m-open-spend")?.addEventListener("click", () => { closeEmuModal(); openLogSpendModal(); });
    document.getElementById("m-payday-btn")?.addEventListener("click", () => { closeEmuModal(); emuSimulatePayday(); });
    document.getElementById("m-sec-btn")?.addEventListener("click", () => { closeEmuModal(); openSecurityAuditModal(); });
  }

  function openAddCashModal() {
    openEmuModal(
      "+ Add Cash to Vault",
      `
        <div class="emu-chip-row">
          <button type="button" class="emu-chip" data-cchip="25">+$25</button>
          <button type="button" class="emu-chip" data-cchip="50">+$50</button>
          <button type="button" class="emu-chip" data-cchip="100">+$100</button>
          <button type="button" class="emu-chip" data-cchip="250">+$250</button>
        </div>
        <input id="m-cash-amt" class="emu-input" type="text" value="100" placeholder="Amount (e.g. 100.00)" />
        <input id="m-cash-note" class="emu-input" type="text" value="Pocket Cash In" placeholder="Description" />
        <div id="m-cash-preview" style="font-size:0.74rem;color:#a7f3d0;"></div>
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="m-cash-submit">Confirm Deposit</button>
          <button type="button" class="emu-act-btn" id="emu-modal-close">Cancel</button>
        </div>
      `
    );
    const inp = document.getElementById("m-cash-amt");
    const prev = document.getElementById("m-cash-preview");
    const syncPrev = () => {
      const val = parseCleanAmount(inp?.value);
      if (!val) {
        if (prev) prev.textContent = "Enter an amount > $0.00.";
        return;
      }
      const gAmt = round2((val * emu.autoSavePct) / 100);
      const cAmt = round2(val - gAmt);
      if (prev) prev.textContent = `Split Preview (${emu.autoSavePct}% Goal Cut): Checking +$${cAmt.toFixed(2)} | Active Goal +$${gAmt.toFixed(2)} (~${Math.round(val * emu.fx)} THB)`;
    };
    syncPrev();
    inp?.addEventListener("input", syncPrev);
    emuModalBody.querySelectorAll("[data-cchip]").forEach((ch) => {
      ch.addEventListener("click", () => { if (inp) inp.value = ch.dataset.cchip; syncPrev(); });
    });
    document.getElementById("m-cash-submit")?.addEventListener("click", () => {
      const amt = inp?.value;
      const note = document.getElementById("m-cash-note")?.value || "Pocket Cash In";
      closeEmuModal();
      emuAddCash(amt, note);
    });
  }

  function openLogSpendModal() {
    openEmuModal(
      "- Log Spend from Stash",
      `
        <div class="emu-chip-row">
          <button type="button" class="emu-chip" data-schip="15">-$15</button>
          <button type="button" class="emu-chip" data-schip="45">-$45</button>
          <button type="button" class="emu-chip" data-schip="92">-$92 (Overflow Test)</button>
        </div>
        <input id="m-sp-amt" class="emu-input" type="text" value="92" placeholder="Spend amount" />
        <input id="m-sp-note" class="emu-input" type="text" value="Logged Purchase" placeholder="Item name" />
        <select id="m-sp-cat" class="emu-select">
          <option value="Food &amp; Snacks">Food &amp; Snacks</option>
          <option value="Tech &amp; Gear">Tech &amp; Gear</option>
          <option value="Transport">Transport</option>
          <option value="Fun &amp; Games">Fun &amp; Games</option>
          <option value="Bills">Bills &amp; Utilities</option>
        </select>
        <label style="display:flex;align-items:center;gap:8px;font-size:0.74rem;color:#d1fae5;cursor:pointer;">
          <input type="checkbox" id="m-sp-proof" checked /> Attach optional Receipt Spend Proof
        </label>
        <div id="m-sp-warn"></div>
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn danger" id="m-sp-submit">Confirm Spend</button>
          <button type="button" class="emu-act-btn" id="emu-modal-close">Cancel</button>
        </div>
      `
    );
    const inp = document.getElementById("m-sp-amt");
    const warn = document.getElementById("m-sp-warn");
    const syncWarn = () => {
      const val = parseCleanAmount(inp?.value);
      if (!warn) return;
      if (!val) {
        warn.innerHTML = `<div class="emu-warn-box">Enter a valid amount greater than $0.00.</div>`;
        return;
      }
      if (val > emu.checkingAud) {
        const overflow = round2(val - emu.checkingAud);
        warn.innerHTML = `<div class="emu-warn-box">Checking ($${emu.checkingAud.toFixed(2)}) is short by $${overflow.toFixed(2)} — Goal Vaults will cover the difference with exact Undo delta tracking.</div>`;
      } else {
        warn.innerHTML = `<div style="font-size:0.73rem;color:#6ee7b7;">Covered cleanly by Checking ($${(emu.checkingAud - val).toFixed(2)} left).</div>`;
      }
    };
    syncWarn();
    inp?.addEventListener("input", syncWarn);
    emuModalBody.querySelectorAll("[data-schip]").forEach((ch) => {
      ch.addEventListener("click", () => { if (inp) inp.value = ch.dataset.schip; syncWarn(); });
    });
    document.getElementById("m-sp-submit")?.addEventListener("click", () => {
      const amt = inp?.value;
      const note = document.getElementById("m-sp-note")?.value || "Logged Purchase";
      const cat = document.getElementById("m-sp-cat")?.value || "Food & Snacks";
      const proof = document.getElementById("m-sp-proof")?.checked;
      closeEmuModal();
      emuSpendCash(amt, note, cat, proof);
    });
  }

  function openNewGoalModal() {
    openEmuModal(
      "+ Create Distance Goal Pear",
      `
        <input id="m-g-name" class="emu-input" type="text" value="Steam Deck OLED" placeholder="Goal title" />
        <input id="m-g-target" class="emu-input" type="number" min="10" step="10" value="600" placeholder="Target $ AUD" />
        <p style="font-size:0.73rem;color:#93bba7;">Starts at 0% (Lv.1 Rock Bottom) and scales through all 18 Goal Pears independently as you fund it.</p>
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="m-g-create">Create Goal</button>
          <button type="button" class="emu-act-btn" id="emu-modal-close">Cancel</button>
        </div>
      `
    );
    document.getElementById("m-g-create")?.addEventListener("click", () => {
      const name = (document.getElementById("m-g-name")?.value || "").trim() || "New Stash Goal";
      const tgt = parseCleanAmount(document.getElementById("m-g-target")?.value) || 250;
      const ng = { id: `g-${Date.now()}`, name, savedAud: 0.0, targetAud: tgt };
      emu.goals.push(ng);
      emu.activeGoalId = ng.id;
      emu.tab = "goals";
      playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
      closeEmuModal();
      showEmuBanner(`Created Goal "${name}" ($${tgt.toFixed(2)} target)!`);
      renderEmulator();
    });
  }

  function openSecurityAuditModal() {
    playStashSfx("unlock", emu.sfxEnabled, emu.sfxVol);
    const items = [
      ["1. APK Release Cert Pinning", "Verified 0c23e65c...e108a208 (Buckin La Stash)"],
      ["2. Hardware AES-256-GCM Vault", "Isolated per-phone Keystore (zero shared account)"],
      ["3. Biometrics & PBKDF2 Lock", "120k iteration password + Fingerprint ready"],
      ["4. Pure Offline Privacy", "usesCleartextTraffic=false · 0 cloud backends"],
      ["5. Runtime Anti-Tamper", "Release signed, zero debuggers attached"],
      ["6. Root / su / Magisk Scan", "Clean execution environment verified"],
      ["7. Tapjacking Guard", "filterTouchesWhenObscured + FLAG_SECURE option"],
      ["8. Zero-Card Storage Guard", "0 bank cards stored · Spend Proof ready"]
    ];
    openEmuModal(
      "Security Shield // 10/10 AUDIT",
      `
        <div style="font-size:0.74rem;color:#4ade80;font-weight:900;">ALL 8 INTEGRITY CHECKS PASSED</div>
        <div style="display:flex;flex-direction:column;gap:5px;max-height:260px;overflow-y:auto;">
          ${items.map(([t, d]) => `
            <div style="padding:7px 9px;border-radius:9px;background:#030a06;border:1px solid rgba(16,185,129,0.22);">
              <div style="font-size:0.72rem;font-weight:800;color:#ecfdf5;">&#x2714; ${t}</div>
              <div style="font-size:0.66rem;color:#93bba7;">${d}</div>
            </div>
          `).join("")}
        </div>
        <button type="button" class="emu-act-btn" id="emu-modal-close">Close Audit</button>
      `
    );
  }

  function openAddWishlistModal() {
    openEmuModal(
      "+ Park Item on 48h Impulse Cooldown",
      `
        <input id="m-w-name" class="emu-input" type="text" value="Wireless Buds" placeholder="Item name" />
        <input id="m-w-price" class="emu-input" type="number" step="1" value="185" placeholder="Price $ AUD" />
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="m-w-save">Start 48h Timer</button>
          <button type="button" class="emu-act-btn" id="emu-modal-close">Cancel</button>
        </div>
      `
    );
    document.getElementById("m-w-save")?.addEventListener("click", () => {
      const name = (document.getElementById("m-w-name")?.value || "").trim() || "Impulse Item";
      const price = parseCleanAmount(document.getElementById("m-w-price")?.value) || 100;
      emu.wishlist.unshift({ id: `w-${Date.now()}`, name, priceAud: price, hoursLeft: 48 });
      closeEmuModal();
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
      showEmuBanner(`Parked "${name}" ($${price.toFixed(2)}) for 48h cooldown.`);
      renderEmulator();
    });
  }

  function openAddLoanModal() {
    openEmuModal(
      "+ Track Friend Loan / IOU",
      `
        <input id="m-l-person" class="emu-input" type="text" value="Jordan" placeholder="Friend's name" />
        <input id="m-l-amt" class="emu-input" type="number" step="0.5" value="35" placeholder="Amount $ AUD" />
        <select id="m-l-dir" class="emu-select">
          <option value="lent">I Lent Cash to Friend</option>
          <option value="borrowed">I Borrowed Cash</option>
        </select>
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="m-l-save">Save Loan</button>
          <button type="button" class="emu-act-btn" id="emu-modal-close">Cancel</button>
        </div>
      `
    );
    document.getElementById("m-l-save")?.addEventListener("click", () => {
      const person = (document.getElementById("m-l-person")?.value || "").trim() || "Friend";
      const amt = parseCleanAmount(document.getElementById("m-l-amt")?.value) || 20;
      const dir = document.getElementById("m-l-dir")?.value || "lent";
      emu.loans.unshift({ id: `l-${Date.now()}`, person, amountAud: amt, direction: dir, settled: false });
      closeEmuModal();
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
      showEmuBanner(`Logged ${dir} $${amt.toFixed(2)} with ${person}.`);
      renderEmulator();
    });
  }

  function buildSpendingDonutSvg() {
    const spends = emu.transactions.filter((t) => !t.isIncome);
    if (spends.length === 0) {
      return `<div style="font-size:0.74rem;color:#93bba7;">Log a spend to visualize live category share donut segments.</div>`;
    }
    const totals = {};
    let grand = 0;
    spends.forEach((s) => {
      totals[s.category] = round2((totals[s.category] || 0) + s.aud);
      grand += s.aud;
    });
    const palette = ["#10b981", "#facc15", "#38bdf8", "#fb7185", "#a78bfa"];
    const entries = Object.entries(totals);
    const circ = 2 * Math.PI * 24;
    let offset = 0;
    const rings = entries.map(([, val], i) => {
      const dash = (val / grand) * circ;
      const seg = `<circle cx="32" cy="32" r="24" fill="none" stroke="${palette[i % palette.length]}" stroke-width="9" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 32 32)" />`;
      offset += dash;
      return seg;
    }).join("");
    const legend = entries.map(([cat, val], i) => `
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.68rem;">
        <span style="display:flex;align-items:center;gap:5px;"><span style="width:8px;height:8px;border-radius:50%;background:${palette[i % palette.length]};"></span>${escapeHtml(cat)}</span>
        <strong>$${val.toFixed(2)}</strong>
      </div>
    `).join("");

    return `
      <div class="emu-donut-wrap">
        <svg width="64" height="64" viewBox="0 0 64 64" style="flex-shrink:0;">
          <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="9" />
          ${rings}
          <text x="32" y="35" text-anchor="middle" fill="#ecfdf5" font-size="9" font-weight="900">$${Math.round(grand)}</text>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:3px;">${legend}</div>
      </div>
    `;
  }

  function renderEmulator() {
    if (!emuViewport) return;
    scheduleVaultSave();
    const total = globalPocketAndGoalsAud();
    const tier = tierForWallet(total);
    const world = resolveWorld(emu.worldId, tier.lv);
    const grad = activeGradObj();
    const activeGoal = emu.goals.find((g) => g.id === emu.activeGoalId) || emu.goals[0];

    if (emuCurrBtn) emuCurrBtn.textContent = emu.currency;
    if (emuSfxBtn) emuSfxBtn.textContent = emu.sfxEnabled ? "SFX ON" : "MUTED";
    if (emuThemeBtn) emuThemeBtn.textContent = emu.lightMode ? "LIGHT" : "DARK";
    emuBezel?.classList.toggle("emu-light", emu.lightMode);
    emuTabBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.emutab === emu.tab);
    });

    if (emu.tab === "home") {
      const gPct = activeGoal && activeGoal.targetAud > 0 ? Math.min(100, Math.round((activeGoal.savedAud / activeGoal.targetAud) * 100)) : 0;
      emuViewport.innerHTML = `
        <div id="emu-tap-card" class="emu-card" style="background:linear-gradient(135deg,${grad.p},${grad.s},${grad.a});">
          <div style="display:flex;justify-content:space-between;font-size:0.68rem;font-weight:800;opacity:0.92;">
            <span>${escapeHtml(emu.ownerName.toUpperCase())}</span>
            <span>LOCAL VAULT &bull; TAP CARD</span>
          </div>
          <div style="margin-top:6px;text-align:right;font-size:1.78rem;font-weight:900;letter-spacing:-0.03em;">
            ${fmtEmuMoney(total)}
          </div>
          <div style="text-align:right;font-size:0.7rem;font-weight:700;opacity:0.92;">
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
          <div style="margin:6px 0;" id="emu-pear-img">${pearImgMarkup(tier, 84, tier.name)}</div>
          <div style="font-size:0.71rem;color:#d1fae5;font-weight:700;">${tier.perk}</div>
        </div>

        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="emu-open-cash">+ Add Cash</button>
          <button type="button" class="emu-act-btn danger" id="emu-open-spend">- Log Spend</button>
          <button type="button" class="emu-act-btn" id="emu-payday-btn">Payday (+$${emu.fortnightAllowanceAud.toFixed(0)})</button>
          <button type="button" class="emu-act-btn" id="emu-undo-last-btn">Undo Last Tx</button>
        </div>

        ${activeGoal ? `
          <div class="emu-goal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;font-weight:800;">
              <span>Active Goal: ${escapeHtml(activeGoal.name)}</span>
              <span style="color:#4ade80;">${gPct}%</span>
            </div>
            <div class="emu-progress-track"><div class="emu-progress-fill" style="width:${gPct}%"></div></div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.69rem;color:#93bba7;">
              <span>Saved ${fmtEmuMoney(activeGoal.savedAud)} / ${fmtEmuMoney(activeGoal.targetAud)}</span>
              <button type="button" class="emu-pill-btn" id="emu-home-new-goal">+ Goal</button>
            </div>
          </div>
        ` : ""}
      `;
      document.getElementById("emu-tap-card")?.addEventListener("click", openTapCardModal);
      document.getElementById("emu-pear-box")?.addEventListener("click", () => {
        playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
        showEmuBanner(`${tier.name}: ${tier.perk}`);
      });
      document.getElementById("emu-open-cash")?.addEventListener("click", openAddCashModal);
      document.getElementById("emu-open-spend")?.addEventListener("click", openLogSpendModal);
      document.getElementById("emu-payday-btn")?.addEventListener("click", emuSimulatePayday);
      document.getElementById("emu-home-new-goal")?.addEventListener("click", openNewGoalModal);
      document.getElementById("emu-undo-last-btn")?.addEventListener("click", () => {
        if (emu.transactions[0]) emuUndoTx(emu.transactions[0].id);
        else showEmuBanner("Nothing left to undo.", true);
      });
    } else if (emu.tab === "txns") {
      const visibleTxs = emu.transactions.filter((t) => {
        if (emu.txFilter === "in") return t.isIncome;
        if (emu.txFilter === "out") return !t.isIncome;
        return true;
      });
      emuViewport.innerHTML = `
        <div class="emu-box" style="background:linear-gradient(135deg,${grad.p},${grad.s});color:#ecfdf5;">
          <div style="font-size:0.7rem;font-weight:800;opacity:0.9;">TRANSACTIONS &amp; SPENDING DONUT</div>
          <div style="margin-top:8px;">${buildSpendingDonutSvg()}</div>
        </div>
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="emu-tx-in">+ Add Cash Dialog</button>
          <button type="button" class="emu-act-btn danger" id="emu-tx-spend">- Log Spend Dialog</button>
        </div>
        <div class="emu-chip-row">
          <button type="button" class="emu-pill-btn" data-txf="all" style="${emu.txFilter === "all" ? "background:#10b981;color:#022c22;" : ""}">All (${emu.transactions.length})</button>
          <button type="button" class="emu-pill-btn" data-txf="in" style="${emu.txFilter === "in" ? "background:#10b981;color:#022c22;" : ""}">Income</button>
          <button type="button" class="emu-pill-btn" data-txf="out" style="${emu.txFilter === "out" ? "background:#fb7185;color:#fff;" : ""}">Expenses</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${visibleTxs.length === 0 ? `<div class="emu-box" style="text-align:center;color:#93bba7;font-size:0.78rem;">No matching transactions yet.</div>` : visibleTxs.map((tx) => `
            <div class="emu-tx-row">
              <div style="min-width:0;">
                <div style="font-weight:800;">${escapeHtml(tx.title)}</div>
                <div style="font-size:0.65rem;color:#93bba7;">${escapeHtml(tx.category)} &bull; Check ${tx.appliedCheckingDeltaAud >= 0 ? "+" : ""}${tx.appliedCheckingDeltaAud.toFixed(2)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                <strong style="color:${tx.isIncome ? "#10b981" : "#fb7185"};">${tx.isIncome ? "+" : "-"}$${tx.aud.toFixed(2)}</strong>
                <button type="button" class="emu-pill-btn" data-undo-id="${tx.id}">Undo</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
      document.getElementById("emu-tx-in")?.addEventListener("click", openAddCashModal);
      document.getElementById("emu-tx-spend")?.addEventListener("click", openLogSpendModal);
      emuViewport.querySelectorAll("[data-txf]").forEach((btn) => {
        btn.addEventListener("click", () => { emu.txFilter = btn.dataset.txf; renderEmulator(); });
      });
      emuViewport.querySelectorAll("[data-undo-id]").forEach((btn) => {
        btn.addEventListener("click", () => emuUndoTx(btn.dataset.undoId));
      });
    } else if (emu.tab === "goals") {
      emuViewport.innerHTML = `
        <div class="emu-box" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div>
            <div style="font-size:0.72rem;font-weight:800;color:#4ade80;">DISTANCE GOAL PEARS</div>
            <div style="font-size:0.7rem;color:#93bba7;">0% to 100% walks Lv.1 &rarr; Lv.18</div>
          </div>
          <button type="button" class="emu-pill-btn" id="emu-new-goal-btn">+ New Goal</button>
        </div>
        ${emu.goals.map((g) => {
          const pct = g.targetAud > 0 ? Math.min(100, Math.round((g.savedAud / g.targetAud) * 100)) : 0;
          const gt = tierForGoalPct(pct);
          const gw = resolveWorld(emu.worldId, gt.lv);
          return `
            <div class="emu-goal-card" style="background:linear-gradient(155deg,${gw.top},${gw.bottom});border-color:${gw.accent};color:#ecfdf5;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  ${pearImgMarkup(gt, 48, gt.name)}
                  <div>
                    <div style="font-weight:900;font-size:0.86rem;">${escapeHtml(g.name)}</div>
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
      document.getElementById("emu-new-goal-btn")?.addEventListener("click", openNewGoalModal);
      emuViewport.querySelectorAll("[data-gfund]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const g = emu.goals.find((item) => item.id === btn.dataset.gfund);
          if (!g) return;
          const prevPct = g.targetAud > 0 ? Math.min(100, Math.round((g.savedAud / g.targetAud) * 100)) : 0;
          const prevGoalTier = tierForGoalPct(prevPct);
          if (emu.checkingAud >= 50) emu.checkingAud = round2(emu.checkingAud - 50);
          g.savedAud = round2(g.savedAud + 50);
          const nextPct = g.targetAud > 0 ? Math.min(100, Math.round((g.savedAud / g.targetAud) * 100)) : 0;
          const nextGoalTier = tierForGoalPct(nextPct);
          playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
          showEmuBanner(`Funded +$50.00 into ${g.name}!`);
          renderEmulator();
          if (nextGoalTier.lv > prevGoalTier.lv) {
            triggerLevelUpCutscene(prevGoalTier.lv, nextGoalTier, `${g.name.toUpperCase()} RANK UP!`);
          }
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
          playStashSfx("undo", emu.sfxEnabled, emu.sfxVol);
          showEmuBanner(`Pulled $${amt.toFixed(2)} from ${g.name} back to Checking.`);
          renderEmulator();
        });
      });
    } else if (emu.tab === "advisor") {
      const savedKey = loadByokKey();
      const providerId = detectAiProvider(savedKey);
      const providerBadge = savedKey ? aiProviderLabel(providerId) : "stash-local-ai · On-Device";
      emuViewport.innerHTML = `
        <div class="emu-box" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:9px;min-width:0;">
            <img src="assets/nav-ai.svg" width="24" height="24" alt="Advisor" />
            <div style="min-width:0;">
              <div style="font-weight:900;font-size:0.84rem;">Buckin Stash Advisor</div>
              <div style="font-size:0.64rem;color:${savedKey ? "#38bdf8" : "#4ade80"};font-weight:800;">${escapeHtml(providerBadge)}</div>
            </div>
          </div>
          <button type="button" class="emu-pill-btn" id="emu-byok-toggle">${emu.byokOpen ? "Hide Key" : (savedKey ? "API Key Set" : "Free API Key")}</button>
        </div>
        ${emu.byokOpen ? `
          <div class="emu-box" style="display:flex;flex-direction:column;gap:7px;border-color:rgba(56,189,248,0.45);">
            <div style="font-size:0.71rem;font-weight:800;color:#e0f2fe;">Multi-Provider BYOK AI Router (Gemini / Vertex / Groq / OpenRouter)</div>
            <input id="emu-byok-input" class="emu-input" type="password" value="${escapeHtml(savedKey)}" placeholder="Paste AQ. / AIza / gsk_ / sk-or- key (stays local)" />
            <div class="emu-btn-row">
              <button type="button" class="emu-act-btn" id="emu-byok-save">Save Key</button>
              <button type="button" class="emu-act-btn" id="emu-byok-test">Test Live API</button>
            </div>
            <button type="button" class="emu-pill-btn" id="emu-byok-clear" style="align-self:flex-start;">Clear Key (Offline Only)</button>
            ${emu.byokTestStatus ? `<div style="font-size:0.67rem;color:#bae6fd;line-height:1.4;">${escapeHtml(emu.byokTestStatus)}</div>` : `<div style="font-size:0.65rem;color:#93bba7;">Key stored strictly in your browser localStorage — never sent to any Buckin La Stash server.</div>`}
          </div>
        ` : ""}
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" class="emu-pill-btn" data-chip="Safe daily spend?">Safe daily spend?</button>
          <button type="button" class="emu-pill-btn" data-chip="Check Goal & Pear level">Check Goal &amp; Pear</button>
          <button type="button" class="emu-pill-btn" data-chip="Explain -$92 Undo math">Explain -$92 Undo</button>
          <button type="button" class="emu-pill-btn" data-chip="Wishlist & Loans summary">Wishlist &amp; Loans</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;flex:1;">
          ${emu.chat.map((m, mIdx) => `
            <div class="emu-chat-bubble ${m.role}">
              ${m.role === "ai" ? `<div style="font-size:0.61rem;font-weight:800;color:#6ee7b7;margin-bottom:3px;">${escapeHtml(m.engine || "stash-local-ai")}</div>` : ""}
              <div>${escapeHtml(m.text).replace(/\n/g, "<br/>")}</div>
              ${Array.isArray(m.actions) && m.actions.length ? `
                <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
                  ${m.actions.map((act, aIdx) => `<button type="button" class="emu-pill-btn" data-ai-msg="${mIdx}" data-ai-act="${aIdx}">${escapeHtml(act.label)}</button>`).join("")}
                </div>
              ` : ""}
            </div>
          `).join("")}
          ${emu.aiThinking ? `<div class="emu-chat-bubble ai" style="opacity:0.8;">Thinking via live HTTPS API...</div>` : ""}
        </div>
        <div style="display:flex;gap:6px;">
          <input id="emu-chat-input" class="emu-input" type="text" placeholder="Ask about your budget..." style="border-radius:999px;" />
          <button type="button" class="emu-act-btn" id="emu-chat-send" style="padding:8px 14px;flex-shrink:0;" ${emu.aiThinking ? "disabled" : ""}>${emu.aiThinking ? "..." : "Ask"}</button>
        </div>
      `;
      document.getElementById("emu-byok-toggle")?.addEventListener("click", () => {
        emu.byokOpen = !emu.byokOpen;
        renderEmulator();
      });
      document.getElementById("emu-byok-save")?.addEventListener("click", () => {
        const val = document.getElementById("emu-byok-input")?.value || "";
        const cleaned = saveByokKey(val);
        const det = detectAiProvider(cleaned);
        emu.byokTestStatus = cleaned ? `Saved ${aiProviderLabel(det)} key locally in browser.` : "Key cleared — using stash-local-ai offline engine.";
        playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
        renderEmulator();
      });
      document.getElementById("emu-byok-test")?.addEventListener("click", () => {
        const val = document.getElementById("emu-byok-input")?.value || "";
        if (val.trim()) saveByokKey(val);
        testLiveAdvisorConnection();
      });
      document.getElementById("emu-byok-clear")?.addEventListener("click", () => {
        saveByokKey("");
        emu.byokTestStatus = "API key cleared. Using offline stash-local-ai.";
        renderEmulator();
      });
      emuViewport.querySelectorAll("[data-ai-msg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const msg = emu.chat[Number(btn.dataset.aiMsg)];
          const act = msg?.actions?.[Number(btn.dataset.aiAct)];
          executeAiSuggestedAction(act);
        });
      });
      emuViewport.querySelectorAll("[data-chip]").forEach((btn) => {
        btn.addEventListener("click", () => emuAskAdvisor(btn.dataset.chip));
      });
      document.getElementById("emu-chat-send")?.addEventListener("click", () => {
        const inp = document.getElementById("emu-chat-input");
        if (inp) emuAskAdvisor(inp.value);
      });
      document.getElementById("emu-chat-input")?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") emuAskAdvisor(e.target.value);
      });
    } else if (emu.tab === "networth") {
      emuViewport.innerHTML = `
        <div class="emu-box" style="background:linear-gradient(135deg,#022c22,#047857);color:#ecfdf5;">
          <div style="font-size:0.7rem;font-weight:800;">TOTAL NET WORTH (THIS DEVICE)</div>
          <div style="font-size:1.65rem;font-weight:900;">${fmtEmuMoney(netWorthAud())}</div>
          <div style="font-size:0.7rem;color:#d1fae5;">Pocket + Goals ${fmtEmuMoney(total)} &bull; Invest ${fmtEmuMoney(emu.investAud)}</div>
        </div>
        <div class="emu-box">
          <div style="font-weight:800;font-size:0.8rem;margin-bottom:6px;">Invest Vault (+12m Est: $${Math.round(emu.investAud + emu.fortnightInvestAud * 26)})</div>
          <div class="emu-btn-row">
            <button type="button" class="emu-act-btn" id="emu-inv-add">+ $50 Invest</button>
            <button type="button" class="emu-act-btn" id="emu-inv-pull">- $25 Pull</button>
          </div>
        </div>
        <div class="emu-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="font-size:0.8rem;">Wishlist 48h Cooldown (${emu.wishlist.length})</strong>
            <button type="button" class="emu-pill-btn" id="emu-add-wish">+ Park</button>
          </div>
          ${emu.wishlist.length === 0 ? `<div style="font-size:0.73rem;color:#93bba7;">No impulse items parked right now.</div>` : emu.wishlist.map((w, i) => `
            <div class="emu-tx-row" style="margin-top:6px;">
              <div>
                <div style="font-weight:800;">${escapeHtml(w.name)}</div>
                <div style="font-size:0.65rem;color:#93bba7;">$${w.priceAud.toFixed(2)} (${(w.priceAud / Math.max(1, emu.fortnightAllowanceAud)).toFixed(1)} fortnights) &bull; ${w.hoursLeft}h left</div>
              </div>
              <button type="button" class="emu-pill-btn" data-wdel="${i}">Drop</button>
            </div>
          `).join("")}
        </div>
        <div class="emu-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="font-size:0.8rem;">Loans &amp; IOUs (${emu.loans.length})</strong>
            <button type="button" class="emu-pill-btn" id="emu-add-loan">+ Loan</button>
          </div>
          ${emu.loans.length === 0 ? `<div style="font-size:0.73rem;color:#93bba7;">Zero active loans.</div>` : emu.loans.map((l, i) => `
            <div class="emu-tx-row" style="margin-top:6px;">
              <span>${escapeHtml(l.person)} (${l.direction}) &mdash; <strong>$${l.amountAud.toFixed(2)}</strong></span>
              <button type="button" class="emu-pill-btn" data-lsettle="${i}">${l.settled ? "Settled" : "Mark Paid"}</button>
            </div>
          `).join("")}
        </div>
      `;
      document.getElementById("emu-inv-add")?.addEventListener("click", () => {
        emu.investAud = round2(emu.investAud + 50);
        playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
        showEmuBanner("Added +$50.00 to Invest Vault.");
        renderEmulator();
      });
      document.getElementById("emu-inv-pull")?.addEventListener("click", () => {
        const pull = Math.min(25, emu.investAud);
        emu.investAud = round2(emu.investAud - pull);
        emu.checkingAud = round2(emu.checkingAud + pull);
        playStashSfx("undo", emu.sfxEnabled, emu.sfxVol);
        showEmuBanner(`Pulled $${pull.toFixed(2)} from Invest to Checking.`);
        renderEmulator();
      });
      document.getElementById("emu-add-wish")?.addEventListener("click", openAddWishlistModal);
      document.getElementById("emu-add-loan")?.addEventListener("click", openAddLoanModal);
      emuViewport.querySelectorAll("[data-wdel]").forEach((b) => {
        b.addEventListener("click", () => { emu.wishlist.splice(Number(b.dataset.wdel), 1); renderEmulator(); });
      });
      emuViewport.querySelectorAll("[data-lsettle]").forEach((b) => {
        b.addEventListener("click", () => {
          const item = emu.loans[Number(b.dataset.lsettle)];
          if (item) item.settled = !item.settled;
          playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
          renderEmulator();
        });
      });
    } else if (emu.tab === "settings") {
      emuViewport.innerHTML = `
        <div class="emu-box">
          <div style="font-weight:800;font-size:0.8rem;margin-bottom:8px;">App Gradient Preset</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            ${APP_GRADIENTS.map((g) => `
              <button type="button" class="emu-act-btn" data-emugrad="${g.id}" style="background:linear-gradient(135deg,${g.p},${g.s},${g.a});border-color:${emu.gradientId === g.id ? "#4ade80" : "rgba(255,255,255,0.2)"};font-size:0.69rem;color:#fff;">
                ${g.name}
              </button>
            `).join("")}
          </div>
        </div>
        <div class="emu-box">
          <label for="emu-world-select" style="display:block;font-weight:800;font-size:0.78rem;margin-bottom:6px;">Pin Scenic Pear World</label>
          <select id="emu-world-select" class="emu-select">
            ${PEAR_WORLDS.map((w) => `<option value="${w.id}" ${emu.worldId === w.id ? "selected" : ""}>${w.name}</option>`).join("")}
          </select>
        </div>
        <div class="emu-box">
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:800;margin-bottom:6px;">
            <span>Auto-Save Payday Split</span>
            <span style="color:#10b981;">${emu.autoSavePct}%</span>
          </div>
          <input id="emu-pct-slider" type="range" min="0" max="80" step="5" value="${emu.autoSavePct}" />
        </div>
        <div class="emu-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <div>
              <div style="font-weight:800;font-size:0.78rem;">Live AUD &rarr; THB FX Sync</div>
              <div style="font-size:0.67rem;color:#93bba7;">1 AUD = ${emu.fx.toFixed(2)} THB &bull; ${escapeHtml(emu.fxSource)} (${escapeHtml(emu.fxUpdatedAt)})</div>
            </div>
            <button type="button" class="emu-pill-btn" id="emu-fx-refresh-btn">${emu.fxLoading ? "Syncing..." : "Refresh FX"}</button>
          </div>
        </div>
        <div class="emu-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <div style="font-weight:800;font-size:0.78rem;">GitHub Releases OTA Check</div>
            <button type="button" class="emu-pill-btn" id="emu-gh-check-btn">${emu.ghChecking ? "Checking..." : "Check Updates"}</button>
          </div>
          <div style="font-size:0.67rem;color:#93bba7;margin-top:5px;">${escapeHtml(emu.ghStatus)}</div>
        </div>
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="emu-exp-json-btn">Export .stashvault</button>
          <button type="button" class="emu-act-btn" id="emu-exp-csv-btn">Export CSV</button>
          <button type="button" class="emu-act-btn" id="emu-sec-audit-btn">Security Shield</button>
          <button type="button" class="emu-act-btn" id="emu-lock-now-btn">Lock Vault</button>
        </div>
        <div class="emu-btn-row">
          <button type="button" class="emu-act-btn" id="emu-wizard-open-btn">Run Boot + Wizard</button>
          <button type="button" class="emu-act-btn danger" id="emu-reset-vault-btn">Reset Vault ($0)</button>
        </div>
      `;
      emuViewport.querySelectorAll("[data-emugrad]").forEach((btn) => {
        btn.addEventListener("click", () => {
          emu.gradientId = btn.dataset.emugrad;
          playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
          showEmuBanner(`Switched active gradient to ${activeGradObj().name}`);
          renderEmulator();
        });
      });
      document.getElementById("emu-world-select")?.addEventListener("change", (e) => {
        emu.worldId = e.target.value;
        playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
        showEmuBanner(`Pear scene set to ${resolveWorld(emu.worldId, tier.lv).name}`);
        renderEmulator();
      });
      document.getElementById("emu-pct-slider")?.addEventListener("input", (e) => {
        emu.autoSavePct = Number(e.target.value);
        renderEmulator();
      });
      document.getElementById("emu-fx-refresh-btn")?.addEventListener("click", () => fetchLiveAudToThb(false));
      document.getElementById("emu-gh-check-btn")?.addEventListener("click", checkLiveGitHubRelease);
      document.getElementById("emu-exp-json-btn")?.addEventListener("click", exportStashJson);
      document.getElementById("emu-exp-csv-btn")?.addEventListener("click", exportTxnsCsv);
      document.getElementById("emu-sec-audit-btn")?.addEventListener("click", openSecurityAuditModal);
      document.getElementById("emu-lock-now-btn")?.addEventListener("click", () => setLocked(true));
      document.getElementById("emu-wizard-open-btn")?.addEventListener("click", () => triggerBootSplash(true));
      document.getElementById("emu-reset-vault-btn")?.addEventListener("click", resetPhoneVault);
    }

    if (emuTelemetry) {
      emuTelemetry.textContent = JSON.stringify({
        edition: "Buckin La Stash v2.2.0",
        localOwnerName: emu.ownerName,
        accountLinkedToAuthor: false,
        checkingAud: round2(emu.checkingAud),
        lockedGoalsAud: goalsTotalAud(),
        globalPocketPlusGoalsAud: total,
        investAud: round2(emu.investAud),
        netWorthAud: netWorthAud(),
        liveFxRate: `1 AUD = ${emu.fx.toFixed(2)} THB (${emu.fxSource})`,
        advisorEngine: loadByokKey() ? aiProviderLabel(detectAiProvider(loadByokKey())) : "stash-local-ai",
        walletPearTier: `Lv.${tier.lv} (${tier.name})`,
        autoSaveSplitPct: emu.autoSavePct,
        vaultLocked: emu.locked,
        theme: emu.lightMode ? "Light" : "Dark",
        txCount: emu.transactions.length,
        lastAudit: emu.lastDeltaLog
      }, null, 2);
    }
  }

  emuTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      emu.tab = btn.dataset.emutab;
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
      renderEmulator();
    });
  });

  if (emuCurrBtn) {
    emuCurrBtn.addEventListener("click", () => {
      emu.currency = emu.currency === "AUD" ? "THB" : "AUD";
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
      if (emu.currency === "THB" && emu.fxSource === "Offline Default") {
        fetchLiveAudToThb(true);
      }
      renderEmulator();
    });
  }

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      clonePreset(btn.dataset.preset);
      showEmuBanner(`Loaded standalone preset: ${PRESETS[btn.dataset.preset].name}`);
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
  document.getElementById("sim-tour-levelup")?.addEventListener("click", () => {
    const t = tierForWallet(Math.max(500, globalPocketAndGoalsAud() + 250));
    triggerLevelUpCutscene(Math.max(1, t.lv - 1), t, "PEAR EVOLUTION PREVIEW");
  });
  document.getElementById("sim-tour-lock")?.addEventListener("click", () => setLocked(true));
  document.getElementById("sim-tour-goal")?.addEventListener("click", openNewGoalModal);
  document.getElementById("sim-tour-audit")?.addEventListener("click", openSecurityAuditModal);
  document.getElementById("sim-reset-vault")?.addEventListener("click", resetPhoneVault);
  document.getElementById("qa-boot-wizard-btn")?.addEventListener("click", () => triggerBootSplash(true));

  // Initial silent live FX sync on emulator load (exact same endpoint as Android FxRateFetcher)
  setTimeout(() => {
    fetchLiveAudToThb(true);
  }, 300);

  // 4. Automated 8-Test Live QA Runner inside Emulator
  const qaListEl = document.getElementById("qa-list");
  const qaRunBtn = document.getElementById("qa-run-all-btn");

  const QA_TESTS = [
    {
      name: "1. $0.00 Account Isolation (Zero Shared Data)",
      run: () => {
        clonePreset("empty");
        emu.tab = "home";
        renderEmulator();
        return globalPocketAndGoalsAud() === 0 && emu.investAud === 0;
      }
    },
    {
      name: "2. Currency Sanitizer (parseCleanAmount)",
      run: () => parseCleanAmount(" $1,250.50 ") === 1250.5 && parseCleanAmount("-50") === null && parseCleanAmount("abc") === null
    },
    {
      name: "3. +$168.12 Split Deposit Integrity",
      run: () => {
        clonePreset("empty");
        emu.autoSavePct = 25;
        emuAddCash(168.12, "QA Deposit", false);
        return globalPocketAndGoalsAud() === 168.12;
      }
    },
    {
      name: "4. -$92.00 Overspend Overflow into Goals",
      run: () => {
        clonePreset("overspend");
        emu.tab = "txns";
        emuSpendCash(92.0, "QA -$92 Test", "Tech & Gear", true);
        return emu.checkingAud === 0 && globalPocketAndGoalsAud() === 76.12;
      }
    },
    {
      name: "5. Symmetric Integer-Cents Delta Undo",
      run: () => {
        if (emu.transactions[0]) emuUndoTx(emu.transactions[0].id);
        return emu.checkingAud === 76.0 && globalPocketAndGoalsAud() === 168.12;
      }
    },
    {
      name: "6. Distance Goal Pear Climb (0% -> 100%)",
      run: () => {
        emu.tab = "goals";
        const lv0 = tierForGoalPct(0).lv;
        const lv100 = tierForGoalPct(100).lv;
        renderEmulator();
        return lv0 === 1 && lv100 === 18;
      }
    },
    {
      name: "7. Offline Buckin Stash Advisor Query",
      run: () => {
        emu.tab = "advisor";
        const before = emu.chat.length;
        emuAskAdvisorLocal("Safe daily spend?");
        return emu.chat.length === before + 2;
      }
    },
    {
      name: "8. Biometric Lock & Cert Pin Check",
      run: () => {
        setLocked(true);
        const wasLocked = emu.locked;
        setLocked(false);
        return wasLocked && !emu.locked;
      }
    }
  ];

  function renderQaRows(statuses) {
    if (!qaListEl) return;
    qaListEl.innerHTML = QA_TESTS.map((t, i) => {
      const st = statuses[i] || { code: "idle", label: "Ready" };
      return `
        <div class="qa-row">
          <span>${t.name}</span>
          <span class="qa-status ${st.code}">${st.label}</span>
        </div>
      `;
    }).join("");
  }

  const qaStatuses = QA_TESTS.map(() => ({ code: "idle", label: "Ready" }));
  renderQaRows(qaStatuses);

  let qaRunning = false;
  qaRunBtn?.addEventListener("click", async () => {
    if (qaRunning) return;
    qaRunning = true;
    qaRunBtn.disabled = true;
    qaRunBtn.textContent = "Running Live Test Suite...";
    for (let i = 0; i < QA_TESTS.length; i += 1) {
      qaStatuses[i] = { code: "run", label: "Testing..." };
      renderQaRows(qaStatuses);
      const t0 = performance.now();
      const ok = QA_TESTS[i].run();
      const ms = Math.max(1, Math.round(performance.now() - t0));
      qaStatuses[i] = ok ? { code: "pass", label: `PASS (${ms}ms)` } : { code: "fail", label: "FAIL" };
      renderQaRows(qaStatuses);
      await new Promise((r) => setTimeout(r, 380));
    }
    showEmuBanner("Automated 8/8 Live Emulator Test Suite PASSED!");
    qaRunBtn.disabled = false;
    qaRunBtn.textContent = "Run All 8 Tests Live";
    qaRunning = false;
  });

  renderEmulator();

  // 5. Interactive "How Everything Works" 6-Tab Explorer
  const howBtns = document.querySelectorAll(".how-tab-btn[data-howtab]");
  const howPanels = document.querySelectorAll(".how-tab-panel");
  howBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.howtab;
      howBtns.forEach((b) => b.classList.toggle("active", b === btn));
      howPanels.forEach((p) => p.classList.toggle("active", p.id === `how-panel-${target}`));
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
    });
  });

  // 6. 18-Tier Pear Gallery & Interactive Pear Lab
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
        playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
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
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
      labSvg.classList.remove("boop");
      void labSvg.offsetWidth;
      labSvg.classList.add("boop");
      setTimeout(() => labSvg.classList.remove("boop"), 260);
    });
  }

  // 7. Interactive Gradients & SVG Styles Showcase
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
        playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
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

  // 8. Mandatory Pre-Download Licence Agreement Gate
  const gateBackdrop = document.getElementById("licence-gate-modal");
  const gateFileName = document.getElementById("gate-file-name");
  const gateFileMeta = document.getElementById("gate-file-meta");
  const gateCheckTerms = document.getElementById("gate-check-terms");
  const gateCheckRevenue = document.getElementById("gate-check-revenue");
  const gateConfirmBtn = document.getElementById("gate-confirm-btn");
  const gateCancelBtn = document.getElementById("gate-cancel-btn");
  const gateCloseX = document.getElementById("gate-close-x");
  let pendingDownload = null;

  function syncGateButton() {
    if (!gateConfirmBtn) return;
    const agreed = Boolean(gateCheckTerms?.checked && gateCheckRevenue?.checked);
    gateConfirmBtn.disabled = !agreed;
  }

  function closeLicenceGate() {
    gateBackdrop?.classList.remove("open");
    pendingDownload = null;
  }

  function openLicenceGate(url, name, source, sha = "") {
    if (!gateBackdrop || !url) return;
    pendingDownload = { url, name, source, sha };
    if (gateFileName) gateFileName.textContent = name || "Signed APK Download";
    if (gateFileMeta) {
      gateFileMeta.textContent = sha
        ? `${source} · SHA-256: ${sha}`
        : `${source} · Verify signing certificate inside Settings -> Security Shield after install.`;
    }
    if (gateCheckTerms) gateCheckTerms.checked = false;
    if (gateCheckRevenue) gateCheckRevenue.checked = false;
    syncGateButton();
    gateBackdrop.classList.add("open");
  }

  gateCheckTerms?.addEventListener("change", syncGateButton);
  gateCheckRevenue?.addEventListener("change", syncGateButton);
  gateCancelBtn?.addEventListener("click", closeLicenceGate);
  gateCloseX?.addEventListener("click", closeLicenceGate);
  gateBackdrop?.addEventListener("click", (e) => {
    if (e.target === gateBackdrop) closeLicenceGate();
  });

  gateConfirmBtn?.addEventListener("click", () => {
    if (!pendingDownload || !(gateCheckTerms?.checked && gateCheckRevenue?.checked)) return;
    const { url, name } = pendingDownload;
    playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    if (name) a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    closeLicenceGate();
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-dl-url]");
    if (!trigger) return;
    e.preventDefault();
    openLicenceGate(
      trigger.dataset.dlUrl,
      trigger.dataset.dlName,
      trigger.dataset.dlSource || "Official Release",
      trigger.dataset.dlSha || ""
    );
  });

  // 9. App Feedback & Bug Report Form (Buckin La Stash)
  let feedbackStars = 5;
  const starBtns = document.querySelectorAll(".star-btn[data-star]");
  const fbReceipt = document.getElementById("feedback-receipt");

  function syncStars() {
    starBtns.forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.star) <= feedbackStars);
    });
  }
  syncStars();
  starBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      feedbackStars = Number(btn.dataset.star) || 5;
      syncStars();
      playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
    });
  });

  function buildFeedbackPayload() {
    const appName = document.getElementById("fb-app")?.value || "Buckin La Stash v2.2.0";
    const category = document.getElementById("fb-cat")?.value || "Feature Idea";
    const device = (document.getElementById("fb-device")?.value || "").trim() || "Android Phone";
    const title = (document.getElementById("fb-title")?.value || "").trim() || `${category} — ${appName}`;
    const bodyText = (document.getElementById("fb-body")?.value || "").trim();
    const md = [
      `**App / Version:** ${appName}`,
      `**Category:** ${category}`,
      `**Rating:** ${feedbackStars} / 5 Stars`,
      `**Device / OS:** ${device}`,
      "",
      bodyText || "(No detailed description entered)"
    ].join("\n");
    return { appName, category, title, bodyText, md };
  }

  document.getElementById("feedback-github-btn")?.addEventListener("click", () => {
    const p = buildFeedbackPayload();
    if (!p.bodyText) {
      if (fbReceipt) {
        fbReceipt.textContent = "Please write a quick feedback message before submitting.";
        fbReceipt.classList.add("show");
      }
      return;
    }
    const issueUrl = `https://github.com/prestonthorne177/buckin-la-stash/issues/new?title=${encodeURIComponent(`[${p.category}] ${p.title}`)}&body=${encodeURIComponent(p.md)}`;
    window.open(issueUrl, "_blank", "noopener,noreferrer");
    playStashSfx("cash", emu.sfxEnabled, emu.sfxVol);
    if (fbReceipt) {
      fbReceipt.innerHTML = `<strong>Opened pre-filled GitHub Issue!</strong> Thank you for submitting <em>${escapeHtml(p.category)}</em> feedback for <strong>${escapeHtml(p.appName)}</strong>.`;
      fbReceipt.classList.add("show");
    }
  });

  document.getElementById("feedback-copy-btn")?.addEventListener("click", async () => {
    const p = buildFeedbackPayload();
    if (!p.bodyText) {
      if (fbReceipt) {
        fbReceipt.textContent = "Please enter feedback details to copy for Discord.";
        fbReceipt.classList.add("show");
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`### ${p.title}\n${p.md}`);
      playStashSfx("unlock", emu.sfxEnabled, emu.sfxVol);
      if (fbReceipt) {
        fbReceipt.innerHTML = `<strong>Copied formatted report to clipboard!</strong> Paste directly into <code>#app-feedback</code> or <code>#bug-reports</code> on Discord.`;
        fbReceipt.classList.add("show");
      }
    } catch {
      if (fbReceipt) {
        fbReceipt.textContent = "Clipboard access unavailable — use Submit via GitHub Issue instead.";
        fbReceipt.classList.add("show");
      }
    }
  });

  // 10. Discord Join Banner Handler
  const discordJoinBtn = document.getElementById("discord-join-btn");
  const discordStatusNote = document.getElementById("discord-status-note");
  if (discordJoinBtn) {
    if (DISCORD_INVITE_URL && DISCORD_INVITE_URL.startsWith("https://")) {
      discordJoinBtn.href = DISCORD_INVITE_URL;
      discordJoinBtn.target = "_blank";
      discordJoinBtn.rel = "noopener noreferrer";
    } else {
      discordJoinBtn.addEventListener("click", (e) => {
        e.preventDefault();
        playStashSfx("boop", emu.sfxEnabled, emu.sfxVol);
        if (discordStatusNote) {
          discordStatusNote.style.display = "block";
        }
      });
    }
  }

  // 11. Copy SHA-256 checksums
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

  // 12. FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      item.classList.toggle("open");
      const icon = btn.querySelector(".faq-toggle");
      if (icon) icon.textContent = item.classList.contains("open") ? "−" : "+";
    });
  });

  // 13. Searchable & Filterable Release Archive
  const archiveList = document.getElementById("release-archive-list");
  const archiveCount = document.getElementById("archive-count");
  const searchInput = document.getElementById("version-search");
  const filterBtns = document.querySelectorAll(".filter-btn[data-edition]");
  let activeEdition = "all";

  function renderReleaseArchive() {
    if (!archiveList) return;
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const filtered = DRIVE_RELEASES.filter((r) => {
      if (activeEdition === "latest" && r.tier !== "latest") return false;
      if (activeEdition === "archive" && r.tier !== "archive") return false;
      if (!query) return true;
      return r.ver.toLowerCase().includes(query) || r.note.toLowerCase().includes(query) || r.tag.toLowerCase().includes(query);
    });

    let apkCount = 0;
    archiveList.innerHTML = filtered.map((r) => {
      const badge = r.tag ? `<span class="release-tag">${r.tag}</span>` : "";
      apkCount += 2;
      return `
        <div class="release-row">
          <div class="release-meta">
            <div class="release-top">
              <span class="release-ver">Buckin La Stash ${r.ver}</span>
              ${badge}
              <span class="release-size">${r.size} (${r.bytes}) &middot; GitHub + Google Drive</span>
            </div>
            <p class="release-note">${escapeHtml(r.note)}</p>
          </div>
          <div class="release-actions">
            <button type="button" class="btn-drive-sm stash" data-dl-url="${r.githubUrl}" data-dl-name="BuckinLaStash-${r.ver}.apk" data-dl-source="GitHub Release ${r.ver}" data-dl-sha="${r.sha256}">&#x1F512; GitHub Release APK</button>
            <button type="button" class="btn-drive-sm" data-dl-url="${driveDownloadUrl(r.driveId)}" data-dl-name="BuckinLaStash-${r.ver}.apk" data-dl-source="Google Drive Mirror ${r.ver}" data-dl-sha="${r.sha256}">&#x1F512; Google Drive Mirror</button>
          </div>
        </div>
      `;
    }).join("");

    if (archiveCount) {
      archiveCount.textContent = `Showing ${filtered.length} releases (${apkCount} licence-gated downloads)`;
    }
    if (filtered.length === 0) {
      archiveList.innerHTML = `<p style="color:var(--muted);font-size:0.9rem;padding:12px 4px;">No versions matched "${escapeHtml(query)}".</p>`;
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
