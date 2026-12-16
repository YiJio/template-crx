// functions
import { sendMessage } from '../../extension/messaging';

export type ExtensionResponse<T> = {
	ok: boolean;
	data?: T;
	error?: string;
};

export function getStorage<T = unknown>(key: string) {
	return sendMessage({
		type: 'GET_STORAGE',
		key
	}) as Promise<ExtensionResponse<T>>;
}


export function setStorage(key: string, value: unknown) {
	return sendMessage({
		type: 'SET_STORAGE',
		key,
		value
	}) as Promise<ExtensionResponse<void>>;
}

export function getActiveTab() {
	return sendMessage({
		type: 'GET_ACTIVE_TAB'
	});
}

export function parsePage(options?: { includeText?: boolean }) {
	return sendMessage({
		type: 'PARSE_PAGE',
		options
	});
}

export function getSelection() {
	return sendMessage({
		type: 'GET_SELECTION'
	});
}

export function toggleFloating() {
	return sendMessage({
		type: 'TOGGLE_FLOATING'
	});
}
