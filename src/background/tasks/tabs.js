import { ext } from '../../extension/browser.js';

export async function getActiveTabId(sender) {
	// use the sender's tab only when a web page sent it, not one of our own pages
	if (sender?.tab?.id && !sender.url?.startsWith(ext.runtime.getURL(''))) return sender.tab.id;
	const [tab] = await ext.tabs.query({ active: true, lastFocusedWindow: true });
	if (!tab?.id) throw new Error('No active tab is available.');
	return tab.id;
}

export async function getActive() {
	const [tab] = await ext.tabs.query({ active: true, lastFocusedWindow: true });

	if (!tab) return null;

	return {
		id: tab.id ?? null,
		title: tab.title ?? '',
		url: tab.url ?? ''
	};
}
