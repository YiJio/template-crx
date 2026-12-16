// Firefox only settings
export const withFirefox = (manifest) => ({
	...manifest,
	// Firefox uses a background script instead of a service worker
	background: { scripts: ['src/background/index.js'], type: 'module' },
	// and a sidebar instead of the side panel
	sidebar_action: { default_title: 'Open extension', default_panel: 'src/sidepanel/index.html' },
	browser_specific_settings: {
		gecko: {
			// change this for every extension
			id: 'extension-starter@example.com',
			strict_min_version: '121.0',
			data_collection_permissions: { required: ['none'] }
		}
	}
});
