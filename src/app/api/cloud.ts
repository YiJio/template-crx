// Provider-neutral cloud API placeholders.
// Implement these per project using your own backend or a public SDK.
// Never ship private server credentials in an extension bundle.

// does nothing until VITE_API_URL is set
const API_URL = import.meta.env.VITE_API_URL;

export async function getFromCloud<T>(key: string): Promise<T | null> {
	if (!API_URL) return null;
	const response = await fetch(`${API_URL}/data/${key}`, { credentials: 'include' });
	return response.ok ? response.json() : null;
}

export async function setToCloud<T>(key: string, value: T): Promise<void> {
	if (!API_URL) return;
	const response = await fetch(`${API_URL}/data/${key}`, {
		method: 'PUT',
		credentials: 'include',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ value })
	});
	if (!response.ok) throw new Error('Unable to sync data.');
}
