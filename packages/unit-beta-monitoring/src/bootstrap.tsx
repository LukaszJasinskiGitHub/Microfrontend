import React from "react";
import ReactDOM from "react-dom/client";

import App, { AppProps } from "./App";
import ErrorBoundary from "./utils/ErrorBoundary";

let rootInstance: ReactDOM.Root | null = null;

export const mount = (el: Element | null, props: AppProps = { isReversedData: false, simulateError: false }) => {
  if (!el) return;

  // Check if a root instance already exists
  if (!rootInstance || !el.hasChildNodes()) {
    rootInstance = ReactDOM.createRoot(el);
  }

  rootInstance.render(
    <ErrorBoundary>
      <App {...props} />
    </ErrorBoundary>
  );
};

// Clean up the root instance if unmounting is required
export const unmount = () => {
  if (rootInstance) {
    rootInstance.unmount();
    rootInstance = null; // Reset for future remounts
  }
};


if (process.env.NODE_ENV === "development") {
  const devRoot = document.querySelector("#_unit-beta-monitoring-dev-root");

  if (devRoot) {
    mount(devRoot, { simulateError: false });
  }
}
