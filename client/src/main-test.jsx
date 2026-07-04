import React from "react";
import ReactDOM from "react-dom/client";
import { SimpleApp } from "./SimpleApp";

try {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <SimpleApp />
    </React.StrictMode>,
  );
} catch (error) {
  console.error("Failed to render React application:", error);
  document.getElementById("root").innerHTML = `
    <div style="
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: #f3f4f6;
      font-family: system-ui, -apple-system, sans-serif;
    ">
      <div style="
        background: white;
        padding: 2rem;
        border-radius: 0.5rem;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        max-width: 500px;
        text-align: center;
      ">
        <h1 style="color: #dc2626; font-size: 1.875rem; margin-bottom: 1rem;">
          Application Error
        </h1>
        <p style="color: #666; margin-bottom: 1rem;">
          Failed to initialize the application. Please refresh the page.
        </p>
        <pre style="
          background: #f9fafb;
          padding: 1rem;
          border-radius: 0.25rem;
          overflow-x: auto;
          text-align: left;
          color: #dc2626;
          font-size: 0.875rem;
        ">${error.message}</pre>
      </div>
    </div>
  `;
}
