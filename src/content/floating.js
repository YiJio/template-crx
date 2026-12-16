// creates the floating app mount point inside a shadow root,
// so the page's CSS and ours cannot affect each other
export function createFloating(css = '') {
	const host = document.createElement('div');
	host.id = 'extension-floating-root';
	host.style.cssText = 'position:fixed; right:24px; bottom:24px; z-index:2147483647;';

	const shadow = host.attachShadow({ mode: 'open' });
	const style = document.createElement('style');
	style.textContent = css;
	const root = document.createElement('div');
	root.className = 'floating';
	shadow.append(style, root);

	document.documentElement.appendChild(host);
	return { host, root };
}
