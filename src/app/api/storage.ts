// functions
import { getStorage, setStorage } from './extension-api';

export async function getAppData<T>(key = 'appData') {
	const response = await getStorage<T>(key);

	if (!response.ok) {
		throw new Error(response.error ?? 'Unable to read app data.');
	}

	return response.data ?? null;
}

export async function setAppData<T>(value: T, key = 'appData') {
	const response = await setStorage(key, value);

	if (!response.ok) {
		throw new Error(response.error ?? 'Unable to save app data.');
	}
}
