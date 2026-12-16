import { baseManifest } from './manifest.base.js';
import { withChromium } from './manifest.chromium.js';
import { withFirefox } from './manifest.firefox.js';

export function createManifest(target) {
	const manifest = structuredClone(baseManifest);
	return target === 'firefox' ? withFirefox(manifest) : withChromium(manifest);
}
