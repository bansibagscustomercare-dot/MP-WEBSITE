import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Remove head tags written by the prerender step; react-helmet-async manages them from here.
document.head.querySelectorAll('[data-rh="true"]').forEach((el) => el.remove());

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
