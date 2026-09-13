// functions
import { getAppData, setAppData } from './storage';
import { getFromCloud, setToCloud } from './cloud';

export async function hydrate<T>(key: string) {
	const local = await getAppData<T>(key);

	if (local !== null) return local;

	const cloud = await getFromCloud<T>(key);

	if (cloud !== null) {
		await setAppData(cloud, key);
	}

	return cloud;
}

export async function saveAndSync<T>(key: string, value: T) {
	await setAppData(value, key);
	await setToCloud(key, value);
}
