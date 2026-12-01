import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import '../style.css';
import './preview.css';
createRoot(document.getElementById('app')).render(<App/>);
