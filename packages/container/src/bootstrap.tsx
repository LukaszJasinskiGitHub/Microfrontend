import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import SimulationFirst from "./components/SimulationFirst";
import ErrorBoundary from "./utils/ErrorBoundary";

// Select the root DOM element where the app will be mounted
const rootElement = document.querySelector("#root");

// Check if rootElement exists, then initialize or reuse the root
let root;
if (rootElement) {
  root = root || ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      {/* <ErrorBoundary> */}
      <App />
      {/* </ErrorBoundary> */}
    </React.StrictMode>
  );
}