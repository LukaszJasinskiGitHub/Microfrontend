import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const rootElement = document.querySelector("#root");

let root;
if (rootElement) {
  root = root || ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}