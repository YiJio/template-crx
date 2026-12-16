// packages
import React from 'react';
import ReactDOM from 'react-dom/client';
// contexts
import { AppProvider } from '../app/contexts/app.context';
// components
import App from '../app/App';
// styles
import '../app/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<AppProvider>
			<App mode='sidepanel' />
		</AppProvider>
	</React.StrictMode>
);
