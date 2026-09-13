import { baseManifest } from './manifest.base.js';

export function createManifest(target) {
	const manifest = structuredClone(baseManifest);

	if (target === 'firefox') {
		manifest.browser_specific_settings = {
			gecko: {
				id: 'extension-starter@example.com',
				strict_min_version: '109.0'
			}
		};

		// Firefox does not currently provide the Chromium side_panel API
		// with the same manifest/runtime behavior. The side panel entry remains
		// in the repository for future/browser-specific implementation.
		delete manifest.side_panel;
	}

	return manifest;
}