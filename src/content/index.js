import { ext } from '../extension/browser.js';
import { createFloating } from './floating.js';
import { getSelectedText, getSelectionPosition, highlightSelection } from './interaction.js';

const root = createFloating();

ext.runtime.onMessage.addListener((message) => {
  if (message?.type === 'GET_SELECTION') {
    return Promise.resolve({
      text: getSelectedText(),
      position: getSelectionPosition()
    });
  }

  if (message?.type === 'HIGHLIGHT_SELECTION') {
    return Promise.resolve({
      ok: highlightSelection(message.options)
    });
  }

  return undefined;
});

// The root is intentionally created but not populated by default.
// The injected React entry can be added by a project when needed.
void root;