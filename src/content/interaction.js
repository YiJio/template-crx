export function getSelectedText() {
  return window.getSelection()?.toString() ?? "";
}

export function getSelectionPosition() {
  const selection = window.getSelection();

  if (!selection || selection.rangeCount === 0) return null;

  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();

  return {
    top: rect.top + window.scrollY,
    left: rect.left + window.scrollX,
    width: rect.width,
    height: rect.height,
    viewportTop: rect.top,
    viewportLeft: rect.left
  };
}

export function highlightSelection(options = {}) {
  const selection = window.getSelection();

  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
    return false;
  }

  const range = selection.getRangeAt(0);
  const mark = document.createElement("mark");
  mark.dataset.extensionHighlight = "true";
  mark.style.background = options.background ?? "#ffe58a";

  try {
    range.surroundContents(mark);
    selection.removeAllRanges();
    return true;
  } catch {
    // A selection crossing DOM element boundaries cannot always be wrapped
    // with surroundContents. A real product can use a more advanced annotator.
    return false;
  }
}