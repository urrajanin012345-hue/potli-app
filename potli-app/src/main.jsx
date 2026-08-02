import React from "react";
import ReactDOM from "react-dom/client";
import Potli from "./Potli.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <div
      style={{
        maxWidth: 430,
        margin: "0 auto",
        minHeight: "100vh",
        boxShadow: "0 0 60px rgba(27,42,74,0.12)",
      }}
    >
      <Potli />
    </div>
  </React.StrictMode>
);
