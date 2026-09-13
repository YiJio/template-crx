// Provider-neutral cloud API placeholders.
// Implement these per project using your own backend or a public SDK.
// Never ship private server credentials in an extension bundle.

export async function getFromCloud<T>(_key: string): Promise<T | null> {
	// placeholder for future db integration
	return fetch(`/api/data/${_key}`).then(res => res.json());
}

export async function setToCloud<T>(_key: string, _value: T): Promise<void> {
  // Implement per project.
	return fetch(`/api/data/${_key}`, {
		method: 'POST',
		body: JSON.stringify({ _value })
	}).then(res => res.json());
}