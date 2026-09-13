// tasks
import { storageTask, parserTask, tabTask, selectionTask } from './tasks';
// types
import { MESSAGE_TYPES } from '../extension/messages.js';

export async function routeMessage(message, sender) {
	try {
		switch (message?.type) {
			case MESSAGE_TYPES.GET_STORAGE:
				return { ok: true, data: await storage.get(message.key) };
			case MESSAGE_TYPES.SET_STORAGE:
				await storage.set(message.key, message.value);
				return { ok: true };
			case MESSAGE_TYPES.REMOVE_STORAGE:
				await storage.remove(message.key);
				return { ok: true };
			case MESSAGE_TYPES.GET_ACTIVE_TAB:
				return { ok: true, data: await tabs.getActive() };
			case MESSAGE_TYPES.PARSE_PAGE:
				return { ok: true, data: await parser.parsePage(message.options) };
			case MESSAGE_TYPES.GET_SELECTION:
				return { ok: true, data: await selection.getFromSender(sender) };
			case MESSAGE_TYPES.PING:
				return { ok: true, data: 'pong' };
			default:
				return { ok: false, error: 'Unknown message type.' };
		}
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : String(error)
		};
	}
}