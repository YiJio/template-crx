# Extension starter template

A reusable cross-browser browser extension starter built with React, TypeScript, Vite, and CRXJS.

Designed for Chrome, Microsoft Edge, and Firefox support.

> **Starting a new extension?** Try [template-wxt](https://github.com/YiJio/template-wxt) first. It uses WXT, which writes the manifest for each browser, reloads while you code and zips for the stores. This template (CRXJS + Vite, wired by hand) stays for when you want full control of the build.

## Contents

* [Pick Up Where You Left Off](#pick-up-where-you-left-off)
* [Tech Stack](#tech-stack)
* [Instructions](#instructions)
* [Project Structure](#project-structure)
* [Conventions](#conventions)
* [Status](#status)
* [How it Works](#how-it-works)
* [Builds](#builds)

## Pick Up Where You Left Off

```bash
npm install
npm run dev
npm run typecheck
```

* **Status:**
* **Next steps:**
* **Known problems:**

## Tech Stack

* React
* JavaScript for extension infrastructure
* TypeScript for the React application
* Popup + Side Panel + Floating Injected App
* Context API for application state
* Optional cloud database integration
* Vite
* CRXJS (`@crxjs/vite-plugin`)
* Manifest V3

## Instructions

### 1. Prerequisites

Install the following before starting:
* Node.js - use a current LTS version (`node -v`)
* npm - included with Node.js (`npm -v`)
* Git (`git --version`)
* A browser for testing:
  * Google Chrome
  * Microsoft Edge
  * Mozilla Firefox

### 2. Clone respository

```bash
git clone https://github.com/YiJio/template-crx.git .
```
* If you cloned the starter and want your new extension to have its own Git history:

```bash
git remote remove origin
```

**Windows PowerShell**

```powershell
Remove-Item -Recurse -Force .git
```

**macOS / Linux**

```bash
rm -rf .git
```

Initialize

```bash
git init
```

### 3. Update files

Update the following files:

* `package.json`
* `src/manifest/manifest.base.js`
* `src/manifest/manifest.chromium.js`
* `src/manifest/manifest.firefox.js`

Change: Extension name; description; version; package name; Firefox extension ID, if applicable.

Example:

```json
{
  "name": "my-extension",
  "version": "1.0.0",
  "private": true
}
```

### 4. Install dependencies

Run this in the **root of the extension repository**.

```bash
npm install
```

Do not run `npm install` inside `src/app`.

The root `package.json` controls the entire extension project.

### 5. Initial Git commit

```bash
git add .
git commit -m "Initial extension starter setup"
```

Create a new GitHub repository for your extension, then connect it:

```bash
git remote add origin https://github.com/YOUR_USERNAME/my-extension.git
```

Push:

```bash
git branch -M main
git push -u origin main
```

---

## Project Structure

<details>
<summary>The entire project runs from the root directory.</summary>

```text
my-extension/
│
├── package.json
│   # Project metadata, dependencies, and npm scripts.
│
├── package-lock.json
│   # Automatically generated dependency lockfile.
│   # Commit this file to Git.
│
├── vite.config.js
│   # Vite + React + CRXJS configuration.
│   # Defines how the extension is built.
│
├── tsconfig.json
│   # TypeScript compiler configuration for React app code.
│
├── tsconfig.node.json
│   # TypeScript configuration for Vite-related files, if needed.
│
├── .gitignore
│   # Files and folders Git should not track.
│
├── README.md
│   # Instructions for using this starter.
│
├── public/
│   │
│   └── icons/
│       # Extension icons used by the browser.
│       # Example: icon16.png, icon48.png, icon128.png.
│
├── src/
│   │
│   ├── manifest/
│   │   ├── create-manifest.js
│   │   │   # Builds the manifest for the target browser. Firefox settings live here.
│   │   │
│   │   ├── manifest.base.js
│   │   │   # Shared Manifest V3 configuration.
│   │   │   # Permissions, name, version, action, content scripts, etc.
│   │   │
│   │   ├── manifest.chromium.js
│   │   │   # Chrome and Edge manifest configuration.
│   │   │   # Extends the shared manifest.
│   │   │
│   │   └── manifest.firefox.js
│   │       # Firefox manifest configuration.
│   │       # Handles Firefox-specific settings and compatibility.
│   │
│   ├── extension/
│   │   │
│   │   ├── browser.js
│   │   │   # Cross-browser API compatibility wrapper.
│   │   │   # Provides a single browser API object.
│   │   │   # Example: ext.storage, ext.tabs, ext.runtime.
│   │   │
│   │   ├── messaging.js
│   │   │   # Shared extension messaging helpers.
│   │   │   # Sends messages between React, background, and content scripts.
│   │   │
│   │   ├── storage.js
│   │   │   # Browser storage helpers.
│   │   │   # Reads and writes chrome.storage / browser.storage.
│   │   │
│   │   └── events.js
│   │       # Optional shared event helpers.
│   │       # Handles browser events and extension lifecycle events.
│   │
│   ├── background/
│   │   │
│   │   ├── index.js
│   │   │   # Background service worker entry point.
│   │   │   # Registers listeners and starts background functionality.
│   │   │
│   │   ├── router.js
│   │   │   # Central message router.
│   │   │   # Receives messages and calls the correct background task.
│   │   │
│   │   └── tasks/
│   │       │
│   │       ├── storage.js
│   │       │   # Background storage operations.
│   │       │
│   │       ├── tabs.js
│   │       │   # Active tab and browser tab operations.
│   │       │
│   │       ├── parser.js
│   │       │   # Optional page parsing operations.
│   │       │   # Reads page content through content scripts or scripting APIs.
│   │       │
│   │       └── selection.js
│   │           # Optional selected-text operations.
│   │           # Gets selected text and selection-related information.
│   │
│   ├── content/
│   │   │
│   │   ├── index.js
│   │   │   # Content script entry point.
│   │   │   # Runs inside matching webpages.
│   │   │
│   │   ├── floating.js
│   │   │   # Creates the floating app mount point.
│   │   │   # Used for in-page floating extension interfaces.
│   │   │
│   │   ├── interaction.js
│   │   │   # Page interaction helpers.
│   │   │   # Selection, highlighting, position, and DOM operations.
│   │   │
│   │   └── events.js
│   │       # Optional page event listeners.
│   │       # Selection changes, mouse events, scroll, and similar events.
│   │
│   ├── popup/
│   │   │
│   │   ├── index.html
│   │   │   # HTML entry point for the browser popup.
│   │   │   # Loads the popup React entry file.
│   │   │
│   │   └── main.tsx
│   │       # React entry point for the popup.
│   │       # Mounts the shared React application.
│   │
│   ├── sidepanel/
│   │   │
│   │   ├── index.html
│   │   │   # HTML entry point for the side panel.
│   │   │
│   │   └── main.tsx
│   │       # React entry point for the side panel.
│   │
│   ├── injected/
│   │   │
│   │   └── main.tsx
│   │       # React entry point for the floating injected app.
│   │       # Mounts React into the content script's floating root.
│   │
│   └── app/
│       │
│       ├── App.tsx
│       │   # Main React application component.
│       │
│       ├── main.tsx
│       │   # Optional shared app entry point.
│       │
│       ├── api/
│       │   │
│       │   ├── extension-api.ts
│       │   │   # React-facing extension API utilities.
│       │   │   # Calls the browser messaging layer.
│       │   │
│       │   ├── storage.ts
│       │   │   # App-facing storage helpers.
│       │   │   # Uses extension API instead of calling browser APIs directly.
│       │   │
│       │   ├── cloud.ts
│       │   │   # Optional cloud database helpers.
│       │   │   # API requests, authentication, and cloud data operations.
│       │   │
│       │   └── sync.ts
│       │       # Optional local/cloud synchronization helpers.
│       │       # Hydrates app state and synchronizes changes.
│       │
│       ├── contexts/
│       │   │
│       │   ├── app.context.tsx
│       │   │   # Main React Context provider.
│       │   │   # Stores shared application state.
│       │       # Also exports AppProvider, which initializes and supplies state.
│       │
│       ├── components/
│       │   # React UI components.
│       │   # Buttons, forms, cards, layouts, etc.
│       │
│       ├── hooks/
│       │   # React hooks.
│       │   # UI-specific reusable logic.
│       │
│       ├── types/
│       │   # TypeScript types and interfaces for the app.
│       │
│       └── utils/
│           # General app utilities.
│           # Formatting, validation, calculations, and other app logic.
│
└── dist/
    # Generated build output.
    # Created by npm run build:*.
    # Do not manually edit or commit.
```
</details>

> Some files above are optional placeholders. You do not need to implement every feature in every extension. Keep the infrastructure reusable, but only add actual functionality when the extension needs it.

---

## Conventions

* Files and folders: lowercase kebab-case (`create-manifest.js`, `extension-api.ts`), with role suffixes where useful (`app.context.tsx`)
* Components and types: `PascalCase`; functions: `camelCase`; message types: `UPPER_SNAKE_CASE`
* JavaScript for extension infrastructure, TypeScript for the React app
* Imports grouped under comments: `// packages`, `// contexts`, `// api`, `// components`, `// styles`

---

## Status

Checked on 2026-12-15: type check, Chrome and Firefox builds, and in headless Chrome: storage persistence, active tab, page parsing, selection, and the floating app. Edge, Firefox and the side panel have not been tried by hand.

Before publishing: replace the placeholder icons in `public/icons/`, change the Firefox ID in `manifest.firefox.js`, and narrow `permissions` / `host_permissions`.

---

## How it Works

The root of the repository is the Vite project.

```text
my-extension/
  package.json
  vite.config.js
  src/
```

You do not create a separate Vite project inside `src/app`.

Your existing Vite React app becomes part of the extension.

**If You Already Have a React + Vite App**

Suppose you currently have:

```text
my-react-app/
├── package.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx
    ├── App.tsx
    └── components/
```

Move your application code into the extension's `src/app`.

Example:

```text
my-extension/
└── src/
    └── app/
        ├── App.tsx
        ├── components/
        ├── hooks/
        ├── contexts/
        ├── types/
        └── utils/
```

You can also rename the old `main.tsx` or replace it with the entry files described below.

Do not copy the entire old Vite project into `src/app`.

The extension only needs one root `package.json`, one Vite configuration, and the necessary extension entry points.

---

## Popup, Side Panel, and Floating App

The extension can support all three interfaces.

They share the same React application, but each interface has its own entry point.

### Popup

```text
src/popup/index.html
src/popup/main.tsx
src/app/App.tsx
```

The browser opens the popup when the user clicks the extension icon.

`popup/index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Extension Popup</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./main.tsx"></script>
  </body>
</html>
```

`popup/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { AppProvider } from "../app/contexts/app.context";
import App from "../app/App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProvider>
      <App mode="popup" />
    </AppProvider>
  </React.StrictMode>
);
```

### Side Panel

The side panel works similarly to the popup.

```text
src/sidepanel/index.html
src/sidepanel/main.tsx
src/app/App.tsx
```

`sidepanel/index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Extension Side Panel</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./main.tsx"></script>
  </body>
</html>
```

`sidepanel/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { AppProvider } from "../app/contexts/app.context";
import App from "../app/App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProvider>
      <App mode="sidepanel" />
    </AppProvider>
  </React.StrictMode>
);
```

### Floating Injected App

This interface appears directly on a webpage, when the user clicks **Floating app** in the popup or side panel.

```text
popup button
  ↓ TOGGLE_FLOATING
background/router.js
  ↓
content/index.js
  ↓
injected/main.tsx  (toggleFloating)
  ↓
app/App.tsx, inside a shadow root
```

The shadow root keeps the webpage's CSS and the extension's CSS apart. Styles for the floating app go in `src/app/styles/root.css`.

---

## Builds

| Development | Chrome | Edge | Firefox |
| ----------- | ------ | ---- | ------- |
| `npm run dev` | `npm run build:chromium` | `npm run build:chromium` | `npm run build:firefox` |
| - | Output: `dist/chromium/`<br/>1. Open `chrome://extensions`.<br/>2. Enable **Developer mode**.<br/>3. Click **Load unpacked**.<br/>4. Select `dist/chromium`. | Output: `dist/chromium/`<br/>1. Open `edge://extensions`.<br/>2. Enable **Developer mode**.<br/>3. Click **Load unpacked**.<br/>4. Select `dist/chromium`. | Output: `dist/firefox/`<br/>1. Open `about:debugging`.<br/>2. Click **This Firefox**.<br/>3. Click **Load Temporary Add-on**.<br/>4. Select the generated `manifest.json` inside `dist/firefox`. |

Firefox compatibility may require a different manifest or implementation for certain APIs.

---

## State and Context API

The default app state management is React Context API. This is sufficient for most small extensions.

### Recommended Structure

```text
src/app/
├── contexts/
│   ├── app.context.tsx
│   └── theme.context.tsx
│   └── ...
├── api/
│   ├── storage.ts
│   ├── cloud.ts
│   └── sync.ts
└── App.tsx
```

### Initial App Load

The provider can hydrate state from local storage or cloud storage.

Example:

```tsx
useEffect(() => {
  async function initialize() {
    const savedData = await getAppData();
    setState(savedData);
  }
  initialize();
}, []);
```

The actual app should decide:

* Which values it needs.
* Which values are saved.
* Whether cloud sync is enabled.
* What happens when the user is offline.
* How loading and errors are displayed.

---

## Extension API Layer

React should not directly call `chrome.*` or `browser.*`. Instead:

```text
React App
    ↓
src/app/api/extension-api.ts
src/extension/messaging.js
src/background/router.js
    ↓
Browser API
```

This keeps browser functionality separate from application functionality.

**Example**

```tsx
import { getStorage } from "./api/extension-api";

const data = await getStorage("userData");
```

The React app does not need to know whether the browser is Chrome, Edge, or Firefox.

---

## Adding New Features

When adding a new extension feature, decide which layer it belongs to.

| Browser / Extension Infrastructure | Application Code |
| ---------------------------------- | ---------------- |
| Put in `src/extension`, `src/background`, or `src/content` | Put in `src/app` |
| <ul><li>Storage API calls</li><li>Tab operations</li><li>Browser runtime messages</li><li>Page DOM interaction</li><li>Selection and highlighting</li><li>Browser event listeners</li><li>Parsing performed in the browser context</li><li>Extension lifecycle behavior</li></ul> | <ul><li>UI</li><li>Forms</li><li>Components</li><li>Context state</li><li>Application-specific data models</li><li>Application-specific business logic</li><li>Cloud database integration</li><li>User-facing loading/error states</li></ul>|


### Examples

**Text Highlighting**
| Browser / Extension Infrastructure | Application Code |
| ---------------------------------- | ---------------- |
| `src/content/interaction.js` | `src/app/components/HighlightPanel.tsx` |

The content script detects the selection and returns the information. The React app decides what to display or do with it.

---

## Optional Cloud Database

The starter supports local browser storage and optional cloud storage.

Recommended structure:

```text
src/app/api/
├── storage.ts
├── cloud.ts
└── sync.ts
```

### Local Storage

Use the extension storage API for local persistence, such as user preferences, settings, small cached data, extension state.

### Cloud Storage

Use `cloud.ts` for application-specific cloud operations.

Possible providers: Firebase, Supabase, custom API, other backend services.

Do not add a database SDK to the starter unless most of your future extensions will use it. Keep the cloud integration optional.

---

## Git Workflow

After creating a new extension:

```bash
git add .
git commit -m "Initial extension setup"
git push
```

After adding a feature:

```bash
git add .
git commit -m "feat: Add feature name"
git push
```

---

## Before Publishing

Check the following:

* [ ] Extension name updated.
* [ ] Description updated.
* [ ] Version updated.
* [ ] Icons added.
* [ ] Correct permissions declared.
* [ ] Chrome build tested.
* [ ] Edge build tested.
* [ ] Firefox build tested.
* [ ] Popup works.
* [ ] Side panel works where supported.
* [ ] Floating app works on supported pages.
* [ ] No app-specific code accidentally added to extension infrastructure.
* [ ] No secrets in source code.
* [ ] No unnecessary host permissions.
* [ ] Production build tested.

---

## Notes

This starter is meant to be reusable. Keep the following separation:

* **Extension Infrastructure** - Handles communication with the browser.
* **Application Layer** - Handles the actual product.
* **React UI** - Handles what the user sees.
* **Cloud Layer** - Handles optional remote data.

The starter should remain minimal enough that it can be used for a small browser utility or expanded into a larger extension product.

When a new feature is needed, add it to the appropriate layer rather than changing the entire starter architecture.

---

## Quick Start

```bash
# Clone
git clone https://github.com/YiJio/template-crx.git .

# Enter project
cd my-extension

# Remove starter Git history
git remote remove origin

# Initialize new repository
git init

# Install dependencies
npm install

# Start development
npm run dev

# Build Chrome / Edge
npm run build:chromium

# Build Firefox
npm run build:firefox

# Commit
git add .
git commit -m "Initial extension setup"

# Push
git remote add origin https://github.com/YOUR_USERNAME/my-extension.git
git branch -M main
git push -u origin main
```

---

## End

This repository is a base for future browser extensions. Each extension should build upon this structure without mixing application-specific code into the browser infrastructure.

* Use the app folder for React and TypeScript.
* Use the extension and browser folders for reusable browser communication and functionality.
* Use the manifest and Vite configuration for browser-specific builds.