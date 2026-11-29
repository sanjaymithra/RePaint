importScripts("themes.js");

async function injectContentScriptsIntoExistingTabs() {
  if (!chrome.scripting || !chrome.tabs) return;
  try {
    const tabs = await chrome.tabs.query({});
    for (const tab of tabs) {
      if (!tab.id || !tab.url) continue;
      if (/^(https?|file):\/\//i.test(tab.url)) {
        try {
          await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ["themes.js", "content.js"]
          });
          console.log("[Repaint background.js] Injected content scripts into tab:", tab.id, tab.url);
        } catch (err) {
          // May fail on restricted chrome webstore pages; ignore
        }
      }
    }
  } catch (err) {
    console.warn("[Repaint background.js] Error during batch script injection:", err);
  }
}

chrome.runtime.onInstalled.addListener(() => {
  console.log("[Repaint background.js] Extension installed/updated.");
  chrome.storage.local.get(["siteProfiles", "masterEnabled"], (store) => {
    const toSet = {};
    if (store.masterEnabled === undefined) {
      toSet.masterEnabled = true;
    }
    if (!store.siteProfiles) {
      toSet.siteProfiles = REPAINT_DEFAULT_PROFILES;
    } else {
      const cleaned = { ...store.siteProfiles };
      let changed = false;
      if (cleaned["news.ycombinator.com"] && cleaned["news.ycombinator.com"].name === "Hacker News Synthwave") {
        delete cleaned["news.ycombinator.com"];
        changed = true;
      }
      if (cleaned["github.com"] && (cleaned["github.com"].name === "GitHub Cyber Neon" || cleaned["github.com"].name === "GitHub Midnight Emerald")) {
        cleaned["github.com"] = REPAINT_DEFAULT_PROFILES["github.com"];
        changed = true;
      }
      if (cleaned["youtube.com"] && (cleaned["youtube.com"].name === "YouTube Midnight Slate" || cleaned["youtube.com"].name === "YouTube Crimson")) {
        cleaned["youtube.com"] = REPAINT_DEFAULT_PROFILES["youtube.com"];
        changed = true;
      }
      if (cleaned["instagram.com"] && (cleaned["instagram.com"].name === "Instagram Obsidian" || cleaned["instagram.com"].name === "Instagram Rainbow" || cleaned["instagram.com"].name === "Instagram Gold")) {
        cleaned["instagram.com"] = REPAINT_DEFAULT_PROFILES["instagram.com"];
        changed = true;
      }
      if (changed) toSet.siteProfiles = cleaned;
    }
    if (Object.keys(toSet).length > 0) {
      chrome.storage.local.set(toSet, () => {
        console.log("[Repaint background.js] Defaults initialized:", toSet);
      });
    }
  });

  injectContentScriptsIntoExistingTabs();
});

function hostnameFromUrl(url) {
  if (!url) return null;
  return typeof repaintNormalizeHostname === "function"
    ? repaintNormalizeHostname(url)
    : null;
}

async function updateBadge(tabId, url) {
  const host = hostnameFromUrl(url);
  if (!host || host === "unknown" || host === "browser-internal") {
    chrome.action.setBadgeText({ tabId, text: "" });
    return;
  }

  chrome.storage.local.get(["siteProfiles", "masterEnabled"], (store) => {
    const masterEnabled = store.masterEnabled !== undefined ? store.masterEnabled : true;
    if (!masterEnabled) {
      chrome.action.setBadgeText({ tabId, text: "" });
      return;
    }

    const siteProfiles = store.siteProfiles || {};
    const match = typeof repaintFindMatchingProfile === "function"
      ? repaintFindMatchingProfile(host, siteProfiles)
      : null;

    const isEnabled = !!(match && match.profile && match.profile.enabled);
    chrome.action.setBadgeText({ tabId, text: isEnabled ? "ON" : "" });
    chrome.action.setBadgeBackgroundColor({ tabId, color: "#2563eb" });
  });
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) updateBadge(tabId, tab.url);
});

chrome.tabs.onActivated.addListener(({ tabId }) => {
  chrome.tabs.get(tabId, (tab) => tab && tab.url && updateBadge(tabId, tab.url));
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && (changes.siteProfiles || changes.masterEnabled)) {
    chrome.tabs.query({ active: true }, (tabs) => {
      tabs.forEach((t) => t.url && updateBadge(t.id, t.url));
    });
  }
});


