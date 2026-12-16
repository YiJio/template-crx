// packages
import ReactDOM from 'react-dom/client';
// contexts
import { AppProvider } from '../app/contexts/app.context';
// components
import App from '../app/App';
// content
import { createFloating } from '../content/floating.js';
// styles
import css from '../app/styles/root.css?inline';

let mounted: { host: HTMLElement; unmount: () => void } | null = null;

// opens or closes the floating app, returns whether it is now open
export function toggleFloating() {
	if (mounted) {
		mounted.unmount();
		mounted.host.remove();
		mounted = null;
		return false;
	}

	const { host, root } = createFloating(css);
	const reactRoot = ReactDOM.createRoot(root);
	reactRoot.render(
		<AppProvider>
			<App mode='floating' />
		</AppProvider>
	);
	mounted = { host, unmount: () => reactRoot.unmount() };
	return true;
}
