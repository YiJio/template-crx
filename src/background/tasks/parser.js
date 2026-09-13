import { ext } from '../../extension/browser.js';

export async function parsePage(options = {}) {
	const tabs = await ext.tabs.query({
		active: true,
		lastFocusedWindow: true
	});

	const tab = tabs[0];

	if (!tab?.id) {
		throw new Error('No active tab is available.');
	}

	const results = await ext.scripting.executeScript({
		target: { tabId: tab.id },
		func: ({ includeText }) => ({
			title: document.title,
			url: location.href,
			text: includeText ? document.body?.innerText ?? '' : undefined
		}),
		args: [{ includeText: Boolean(options.includeText) }]
	});

	return results[0]?.result ?? null;
}