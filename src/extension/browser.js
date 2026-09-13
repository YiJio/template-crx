// One browser API reference for all extension code.
// Firefox exposes `browser`; Chromium exposes `chrome`.
export const ext = globalThis.browser ?? globalThis.chrome;

if (!ext) {
	throw new Error('No browser extension API was found.');
}

// Converts either callback-style or Promise-style WebExtension methods
// into a Promise without using a generic Proxy.
export function callBrowser(method, thisArg, args = []) {
	return new Promise((resolve, reject) => {
		let settled = false;

		const finish = (callback) => (value) => {
			if (settled) return;
			settled = true;
			callback(value);
		};

		const onSuccess = finish(resolve);
		const onFailure = finish(reject);

		try {
			const result = method.apply(thisArg, [...args, onSuccess]);

			if (result && typeof result.then === 'function') {
				result.then(onSuccess, onFailure);
			}
		} catch (error) {
			onFailure(error);
		}
	});
}


/*function promisifyChromeAPI(api) {
	return new Proxy(api, {
		get(target, prop) {
			const value = target[prop];
			if (typeof value === 'function') {
				return (...args) => {
					try {
						const result = value.apply(target, args);
						// if firefox (already promise)
						if (result && typeof result.then === 'function') {
							return result;
						}
						// chrome callback-style
						return new Promise((resolve, reject) => {
							value.call(target, ...args, (res) => {
								const err = chrome.runtime?.lastError;
								if (err) reject(err);
								else resolve(res);
							});
						});
					} catch (e) {
						return Promise.reject(e);
					}
				};
			}
			return value;
		}
	});
}

export const ext = typeof browser !== 'undefined' ? browser : promisifyChromeAPI(chrome);*/