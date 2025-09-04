// client/src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Optional: global styles
import "./index.css"; // Make sure this file exists or remove this line

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);