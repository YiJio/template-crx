// tasks
import { storageTask, parserTask, tabTask, selectionTask } from './tasks/index.js';
// types
import { MESSAGE_TYPES } from '../extension/messages.js';

export async function routeMessage(message, sender) {
	try {
		switch (message?.type) {
			case MESSAGE_TYPES.GET_STORAGE:
				return { ok: true, data: await storageTask.get(message.key) };
			case MESSAGE_TYPES.SET_STORAGE:
				await storageTask.set(message.key, message.value);
				return { ok: true };
			case MESSAGE_TYPES.REMOVE_STORAGE:
				await storageTask.remove(message.key);
				return { ok: true };
			case MESSAGE_TYPES.GET_ACTIVE_TAB:
				return { ok: true, data: await tabTask.getActive() };
			case MESSAGE_TYPES.PARSE_PAGE:
				return { ok: true, data: await parserTask.parsePage(message.options) };
			case MESSAGE_TYPES.GET_SELECTION:
			case MESSAGE_TYPES.HIGHLIGHT_SELECTION:
			case MESSAGE_TYPES.TOGGLE_FLOATING:
				return { ok: true, data: await selectionTask.sendToPage(sender, message) };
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
