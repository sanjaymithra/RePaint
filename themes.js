// Shared between content.js, background.js, popup.js, and options.js (plain script, no modules — kept
// compatible with MV3 service worker + content script + webpage contexts).

const REPAINT_DEFAULT_PROFILES = {
  "youtube.com": {
    name: "YouTube Crimson",
    css: `/* YouTube Crimson — Bold Red Theme */
:root, html, html[dark], body, ytd-app {
  --yt-spec-base-background: #120406 !important;
  --yt-spec-raised-background: #1c070a !important;
  --yt-spec-menu-background: #1c070a !important;
  --yt-spec-call-to-action: #ef4444 !important;
  --yt-spec-brand-icon-active: #ef4444 !important;
}

html, body, ytd-app, #page-manager, ytd-browse, ytd-watch-flexy, #primary, #secondary {
  background-color: #120406 !important;
}

ytd-masthead, #background.ytd-masthead {
  background-color: #1f060a !important;
  border-bottom: 2px solid #ef4444 !important;
  box-shadow: 0 2px 14px rgba(239, 68, 68, 0.25) !important;
}

ytd-mini-guide-renderer, ytd-guide-renderer, #guide-inner-content.ytd-app {
  background-color: #170508 !important;
  border-right: 1px solid rgba(239, 68, 68, 0.3) !important;
}

ytd-guide-entry-renderer[active] tp-yt-paper-item,
ytd-mini-guide-entry-renderer[is-active],
yt-chip-cloud-chip-renderer[selected] #chip-container,
.ytChipShapeActive {
  background-color: #dc2626 !important;
  color: #ffffff !important;
}

ytd-rich-item-renderer {
  background-color: #1b0609 !important;
  border: 1px solid rgba(239, 68, 68, 0.35) !important;
  border-radius: 10px !important;
  padding: 6px !important;
  box-sizing: border-box !important;
  transition: border-color 0.15s ease, box-shadow 0.15s ease !important;
}

ytd-rich-item-renderer:hover {
  border-color: #ef4444 !important;
  box-shadow: 0 0 12px rgba(239, 68, 68, 0.22) !important;
}

#progress.yt-page-navigation-progress,
.ytp-play-progress {
  background-color: #ef4444 !important;
}`,
    sourceUrl: "",
    enabled: true,
    updatedAt: Date.now()
  },
  "instagram.com": {
    name: "Instagram Gold",
    css: `/* Instagram Gold — Bold Yellow Theme (Feed, DMs, Profile & Reels) */
:root, html, body {
  --ig-primary-background: 20, 16, 4 !important;
  --ig-secondary-background: 30, 24, 6 !important;
  --ig-elevated-background: 36, 29, 8 !important;
  --ig-highlight-background: 48, 38, 10 !important;
  --ig-primary-button: 234, 179, 8 !important;
  --ig-primary-button-hover: 250, 204, 21 !important;
  --ig-stroke: 161, 128, 16 !important;
  --ig-separator: 120, 95, 10 !important;
  --ig-link: 250, 204, 21 !important;
  --ig-badge: 250, 204, 21 !important;
  background-color: #141004 !important;
}

body::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #ca8a04, #facc15, #fde047, #ca8a04);
  z-index: 99999;
  pointer-events: none;
}

/* Left Sidebar & Navigation */
div:has(> div > div > a[href="/direct/inbox/"]),
nav[role="navigation"] {
  border-right: 1px solid rgba(250, 204, 21, 0.3) !important;
}

/* Search inputs (DMs & Explore) */
input[placeholder="Search"],
input[aria-label="Search input"] {
  background-color: #201a06 !important;
  border: 1px solid rgba(250, 204, 21, 0.45) !important;
  color: #fef08a !important;
}

/* Primary Buttons (Send message, Follow, etc. — without touching DM rows/notes) */
div[role="button"][style*="background-color: rgb(0, 149, 246)"],
button[style*="background-color: rgb(0, 149, 246)"] {
  background-color: #eab308 !important;
  color: #090702 !important;
  font-weight: 700 !important;
}

/* Feed Post Cards */
article {
  background-color: #1c1605 !important;
  border: 1.5px solid rgba(250, 204, 21, 0.45) !important;
  border-radius: 12px !important;
  padding: 12px !important;
  box-sizing: border-box !important;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.14) !important;
  transition: border-color 0.15s ease, box-shadow 0.15s ease !important;
}

article:hover {
  border-color: #facc15 !important;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.2) !important;
}

a[role="link"]:hover,
a[role="link"]:hover svg,
div[role="button"]:hover svg {
  color: #facc15 !important;
}`,
    sourceUrl: "",
    enabled: true,
    updatedAt: Date.now()
  },
  "github.com": {
    name: "GitHub Hacker Green",
    css: `/* GitHub Hacker Green — Terminal Matrix Theme */
:root, [data-color-mode="dark"], [data-color-mode="light"] {
  --bgColor-default: #020804 !important;
  --bgColor-muted: #051309 !important;
  --borderColor-default: rgba(0, 255, 102, 0.3) !important;
  --color-canvas-default: #020804 !important;
  --color-canvas-subtle: #051309 !important;
  --color-fg-default: #c8ffd8 !important;
  --color-accent-fg: #00ff66 !important;
  --fgColor-accent: #00ff66 !important;
  color-scheme: dark !important;
}

html, body {
  background-color: #020804 !important;
  color: #c8ffd8 !important;
  font-family: "SF Mono", "JetBrains Mono", "Consolas", monospace !important;
}

.AppHeader, .Header {
  background-color: #04140a !important;
  border-bottom: 1.5px solid #00ff66 !important;
  box-shadow: 0 0 14px rgba(0, 255, 102, 0.2) !important;
}

.Box, .BorderGrid-cell, .prc-PageLayout-Pane {
  background-color: #041008 !important;
  border-color: rgba(0, 255, 102, 0.28) !important;
}

a, .Link--primary {
  color: #00ff66 !important;
}

.btn-primary, [data-variant="primary"] {
  background-color: #00ff66 !important;
  border-color: #00ff66 !important;
  color: #020804 !important;
  font-weight: 600 !important;
  box-shadow: 0 0 12px rgba(0, 255, 102, 0.45) !important;
}`,
    sourceUrl: "",
    enabled: true,
    updatedAt: Date.now()
  }
};

function repaintNormalizeHostname(raw) {
  if (!raw) return "local-file";
  try {
    let target = String(raw).trim();
    if (target.includes("://")) {
      const u = new URL(target);
      if (u.protocol === "file:") return "local-file";
      target = u.hostname || "local-file";
    }
    // Remove port if present
    target = target.split(":")[0].toLowerCase().trim();
    // Strip leading www.
    target = target.replace(/^www\./, "");
    return target || "local-file";
  } catch (e) {
    return "unknown";
  }
}

function repaintCleanDomainKey(domain) {
  if (!domain) return "";
  let clean = String(domain).toLowerCase().trim();
  // Remove protocol
  clean = clean.replace(/^[a-z]+:\/\//, "");
  // Remove path and query and port
  clean = clean.split("/")[0].split("?")[0].split("#")[0].split(":")[0];
  // Remove leading wildcards, dots, and www.
  clean = clean.replace(/^\*\./, "").replace(/^\.+/, "").replace(/^www\./, "");
  return clean;
}

function repaintFindMatchingProfile(hostname, siteProfiles) {
  if (!hostname || !siteProfiles || typeof siteProfiles !== "object") {
    return null;
  }

  const host = repaintNormalizeHostname(hostname);
  if (host === "unknown" || host === "browser-internal") {
    return null;
  }

  // 1. Direct or normalized key match (exact)
  for (const [key, profile] of Object.entries(siteProfiles)) {
    if (!key || !profile) continue;
    const cleanKey = repaintCleanDomainKey(key);
    if (host === cleanKey) {
      return {
        key,
        profile,
        isExact: true
      };
    }
  }

  // 2. Suffix / Subdomain match (e.g. host "m.youtube.com" matches key "youtube.com")
  let bestMatch = null;
  let maxKeyLength = 0;

  for (const [key, profile] of Object.entries(siteProfiles)) {
    if (!key || !profile) continue;
    const cleanKey = repaintCleanDomainKey(key);
    if (!cleanKey) continue;

    if (host.endsWith("." + cleanKey)) {
      if (cleanKey.length > maxKeyLength) {
        maxKeyLength = cleanKey.length;
        bestMatch = {
          key,
          profile,
          isExact: false
        };
      }
    }
  }

  return bestMatch;
}

function repaintGetSuggestedProfileName(hostname) {
  const host = repaintCleanDomainKey(hostname);
  if (!host || host === "local-file") return "Local Page";

  const knownBrands = {
    "linkedin.com": "LinkedIn",
    "youtube.com": "YouTube",
    "github.com": "GitHub",
    "twitter.com": "Twitter",
    "x.com": "X (Twitter)",
    "reddit.com": "Reddit",
    "facebook.com": "Facebook",
    "instagram.com": "Instagram",
    "wikipedia.org": "Wikipedia",
    "news.ycombinator.com": "Hacker News",
    "notion.so": "Notion",
    "medium.com": "Medium",
    "stackoverflow.com": "Stack Overflow",
    "twitch.tv": "Twitch",
    "discord.com": "Discord"
  };

  if (knownBrands[host]) {
    return knownBrands[host];
  }

  // Remove common subdomains (www, m, mobile, api, web)
  const cleanHost = host.replace(/^(www\.|m\.|mobile\.|app\.|web\.)/, "");
  const parts = cleanHost.split(".");
  let namePart = parts[0];
  if (parts.length >= 2 && parts[0] !== "co" && parts[0] !== "com") {
    namePart = parts[0];
  }

  return namePart.charAt(0).toUpperCase() + namePart.slice(1);
}

async function repaintFetchCssFromUrl(url) {
  if (!url || !/^https?:\/\//i.test(url)) {
    throw new Error("Invalid URL. Must begin with http:// or https://");
  }
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`HTTP Error ${response.status} (${response.statusText})`);
  }
  const text = await response.text();
  if (!text || !text.trim()) {
    throw new Error("The fetched stylesheet was empty.");
  }
  return text;
}

if (typeof module !== "undefined") {
  module.exports = {
    REPAINT_DEFAULT_PROFILES,
    repaintNormalizeHostname,
    repaintCleanDomainKey,
    repaintFindMatchingProfile,
    repaintGetSuggestedProfileName,
    repaintFetchCssFromUrl
  };
}


