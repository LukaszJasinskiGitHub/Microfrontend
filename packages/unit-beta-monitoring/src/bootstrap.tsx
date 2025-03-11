import React from "react";
import ReactDOM from "react-dom/client";

import App, { AppProps } from "./App";
import ErrorBoundary from "./utils/ErrorBoundary";

let rootInstance: ReactDOM.Root | null = null;

export const mount = (el: Element | null, props: AppProps = { isReversedData: false, simulateError: false }) => {
  if (!el) return;

  if (!rootInstance || !el.hasChildNodes()) {
    rootInstance = ReactDOM.createRoot(el);
  }

  rootInstance.render(
    <ErrorBoundary>
      <App {...props} />
    </ErrorBoundary>
  );
};

export const unmount = () => {
  if (rootInstance) {
    rootInstance.unmount();
    rootInstance = null;
  }
};

if (process.env.NODE_ENV === "development") {
  const devRoot = document.querySelector("#_unit-beta-monitoring-dev-root");

  if (devRoot) {
    mount(devRoot, { simulateError: false });
  }
}
