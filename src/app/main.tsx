// Optional shared React entry point.
// Popup and side panel use their own entries because browsers open them
// as separate extension documents.

// packages
import React from 'react';
import ReactDOM from 'react-dom/client';
// contexts
import { AppProvider } from './contexts/app.context';
// components
import App from './App';
// styles
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<AppProvider>
			<App mode='popup' />
		</AppProvider>
	</React.StrictMode>
);