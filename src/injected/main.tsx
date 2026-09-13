// packages
import React from 'react';
import ReactDOM from 'react-dom/client';
// components
import App from '../app/App';
// styles
import '../app/styles.css';

const root = document.getElementById('extension-floating-root');

if (root) {
	ReactDOM.createRoot(root).render(
		<React.StrictMode>
			<App mode='floating' />
		</React.StrictMode>
	);
}