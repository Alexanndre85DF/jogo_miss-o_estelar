import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    min-height: 100vh;
    width: 100%;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Arial', sans-serif;
    overflow-x: hidden;
  }

  #root {
    background: inherit;
  }

  button {
    font-family: 'Arial', sans-serif;
  }
`;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <GlobalStyle />
    <App />
  </React.StrictMode>
); 