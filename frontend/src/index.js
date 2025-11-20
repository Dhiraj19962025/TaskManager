// frontend/src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Import your main App component

// Create the root container, referencing the 'root' ID in public/index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the application
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);