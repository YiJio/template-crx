export function onSelectionChange(listener) {
	document.addEventListener("selectionchange", listener);
	return () => document.removeEventListener("selectionchange", listener);
}