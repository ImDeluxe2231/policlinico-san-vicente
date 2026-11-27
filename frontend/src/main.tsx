import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './approved/Root';
import {initializeTheme} from './approved/app/useTheme';
import './legacy.css';
import './approved/design.css';
import './approved/integration.css';
import './spacing-refinement.css';
import './visual-refresh.css';
import './theme-contrast.css';
import './home-polish.css';
import './about-details.css';

initializeTheme();

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
