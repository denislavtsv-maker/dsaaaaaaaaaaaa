import { jsx as _jsx } from "react/jsx-runtime";
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.js?v=20261206-ui-menu-polish-2';
import { AppErrorBoundary } from './app/ErrorBoundary.js?v=20261206-v10-cpanel-repair-1';
ReactDOM.createRoot(document.getElementById('root')).render(_jsx(React.StrictMode, { children: _jsx(AppErrorBoundary, { children: _jsx(App, {}) }) }));

window.__AUREON_APP_READY__ = true;
const __aureonRoot = document.getElementById("root"); if (__aureonRoot) __aureonRoot.setAttribute("data-aureon-mounted", "true");
requestAnimationFrame(() => {
  const splash = document.getElementById("aureon-splash");
  if (!splash) return;
  splash.classList.add("is-leaving");
  window.setTimeout(() => splash.remove(), 650);
});
