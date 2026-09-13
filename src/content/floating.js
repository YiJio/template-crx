// edit

export function createFloating() {
	const existing = document.getElementById("extension-floating-root");
	if (existing) return existing;

	const root = document.createElement("div");
	root.id = "extension-floating-root";
	root.style.position = "fixed";
	root.style.right = "24px";
	root.style.bottom = "24px";
	root.style.zIndex = "999999";
	root.style.pointerEvents = "auto";

	document.documentElement.appendChild(root);
	return root;
}