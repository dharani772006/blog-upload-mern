// client/src/main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// 🌐 Contexts
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";

// 🍞 Toastify (optional)
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// 🎬 AOS Animations (optional)
import AOS from "aos";
import "aos/dist/aos.css";
AOS.init();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <ThemeProvider>
        <App />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </ThemeProvider>
    </LanguageProvider>
  </React.StrictMode>
);