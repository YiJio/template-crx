// functions
import { onMessage } from '../extension/messaging.js';
import { MESSAGE_TYPES } from '../extension/messages.js';
import { toggleFloating } from '../injected/main.tsx';
import { getSelectedText, getSelectionPosition, highlightSelection } from './interaction.js';

onMessage((message) => {
	switch (message?.type) {
		case MESSAGE_TYPES.GET_SELECTION:
			return { text: getSelectedText(), position: getSelectionPosition() };
		case MESSAGE_TYPES.HIGHLIGHT_SELECTION:
			return { ok: highlightSelection(message.options) };
		case MESSAGE_TYPES.TOGGLE_FLOATING:
			return { open: toggleFloating() };
		default:
			return undefined;
	}
});
