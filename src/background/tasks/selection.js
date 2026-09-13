// functions
import { sendTabMessage } from '../../extension/messaging.js';

export async function getFromSender(sender) {
	const tabId = sender?.tab?.id;

	if (!tabId) {
		throw new Error('The request did not originate from a tab.');
	}

	return sendTabMessage(tabId, { type: 'GET_SELECTION' });
}