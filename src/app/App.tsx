// packages
import { useState } from 'react';
// contexts
import { useApp } from './contexts/app.context';
// api
import { getActiveTab, getSelection, parsePage, toggleFloating } from './api/extension-api';

type AppProps = {
	mode: 'popup' | 'sidepanel' | 'floating';
};

export default function App({ mode }: AppProps) {
	// hooks
	const { value, setValue } = useApp();
	// states
	const [result, setResult] = useState<unknown>(null);

	const show = async (action: () => Promise<unknown>) => {
		try {
			setResult(await action());
		} catch (error) {
			setResult({ ok: false, error: String(error) });
		}
	};

	return (
		<main className={`app app--${mode}`}>
			<h1>Extension Starter</h1>
			<p>Current interface: {mode}</p>

			<label>
				Example app state
				<input value={value} onChange={(event) => setValue(event.target.value)} placeholder='Type something' />
			</label>

			<div className='actions'>
				<button onClick={() => show(() => parsePage({ includeText: false }))}>Parse page</button>
				<button onClick={() => show(getSelection)}>Get selection</button>
				<button onClick={() => show(getActiveTab)}>Get tab</button>
				<button onClick={() => show(toggleFloating)}>{mode === 'floating' ? 'Close' : 'Floating app'}</button>
			</div>

			{result !== null && <pre>{JSON.stringify(result, null, 2)}</pre>}
		</main>
	);
}
