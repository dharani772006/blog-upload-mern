import React from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ToastDemo = () => {
  const showSuccess = () => toast.success("✅ Post updated successfully!");
  const showError = () => toast.error("❌ Something went wrong.");
  const showInfo = () => toast.info("ℹ️ This is an info message.");
  const showWarning = () => toast.warn("⚠️ This is a warning.");

  return (
    <div className="container mt-4">
      <h4>Toastify Demo</h4>
      <button className="btn btn-success me-2" onClick={showSuccess}>
        Show Success
      </button>
      <button className="btn btn-danger me-2" onClick={showError}>
        Show Error
      </button>
      <button className="btn btn-info me-2" onClick={showInfo}>
        Show Info
      </button>
      <button className="btn btn-warning" onClick={showWarning}>
        Show Warning
      </button>
    </div>
  );
};

export default ToastDemo;