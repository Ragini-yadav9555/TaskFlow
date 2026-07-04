import React from "react";

export const SimpleApp = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "system-ui" }}>
      <h1>TaskFlow - Application Loaded!</h1>
      <p>If you see this message, React is working correctly.</p>
      <p>Current time: {new Date().toLocaleTimeString()}</p>
    </div>
  );
};
