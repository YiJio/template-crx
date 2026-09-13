export const baseManifest = {
  manifest_version: 3,
  name: "Browser Extension Starter",
  version: "1.0.0",
  description: "Reusable cross-browser extension starter.",
  icons: {
    "16": "icons/icon16.png",
    "32": "icons/icon32.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  permissions: ["storage", "activeTab", "scripting", "tabs"],
  host_permissions: ["<all_urls>"],
  background: {
    service_worker: "src/background/index.js",
    type: "module"
  },
  action: {
    default_title: "Open extension",
    default_popup: "src/popup/index.html"
  },
  side_panel: {
    default_path: "src/sidepanel/index.html"
  },
  content_scripts: [
    {
      matches: ["<all_urls>"],
      js: ["src/content/index.js"],
      run_at: "document_idle"
    }
  ],
  web_accessible_resources: [
    {
      resources: ["src/injected/main.tsx"],
      matches: ["<all_urls>"]
    }
  ]
};