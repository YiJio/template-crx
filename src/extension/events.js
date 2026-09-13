import { ext } from './browser.js';

// Small place for reusable browser event subscriptions.
// Add feature-specific listeners in background/content modules instead
// of putting product logic here.
export function onTabActivated(listener) {
  ext.tabs.onActivated.addListener(listener);
  return () => ext.tabs.onActivated.removeListener(listener);
}

export function onTabUpdated(listener) {
  ext.tabs.onUpdated.addListener(listener);
  return () => ext.tabs.onUpdated.removeListener(listener);
}