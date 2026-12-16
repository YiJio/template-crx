// Chrome and Edge only settings
export const withChromium = (manifest) => ({
	...manifest,
	permissions: [...manifest.permissions, 'sidePanel'],
	background: { service_worker: 'src/background/index.js', type: 'module' },
	side_panel: { default_path: 'src/sidepanel/index.html' }
});
