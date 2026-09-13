// packages
import React from 'react';
import ReactDOM from 'react-dom/client';
// components
import App from '../app/App';
// styles
import '../app/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<App mode='sidepanel' />
	</React.StrictMode>
);