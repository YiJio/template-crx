// messaging bridge: every handler replies with { ok, data?, error? }

// config
import { ext } from './browser.js';

export function sendMessage(message) {
	return ext.runtime.sendMessage(message);
}

export function sendTabMessage(tabId, message) {
	return ext.tabs.sendMessage(tabId, message);
}

// `handler` may be async. returning undefined means "not my message"
export function onMessage(handler) {
	ext.runtime.onMessage.addListener((message, sender, sendResponse) => {
		const result = handler(message, sender);
		if (result === undefined) return false;
		Promise.resolve(result).then(sendResponse, (error) => sendResponse({ ok: false, error: String(error?.message ?? error) }));
		// keeps the channel open for the async reply
		return true;
	});
}
