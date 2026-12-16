// functions
import { sendTabMessage } from '../../extension/messaging.js';
import { getActiveTabId } from './tabs.js';

// forwards a request to the content script of the current tab
export async function sendToPage(sender, message) {
	return sendTabMessage(await getActiveTabId(sender), message);
}
