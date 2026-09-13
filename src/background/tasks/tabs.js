import { ext } from '../../extension/browser.js';

export async function getActive() {
	const tabs = await ext.tabs.query({
		active: true,
		lastFocusedWindow: true
	});

	const tab = tabs[0];

	if (!tab) return null;

	return {
		id: tab.id ?? null,
		title: tab.title ?? '',
		url: tab.url ?? ''
	};
}