import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    // Aktualizuje stan, aby render wyświetlał fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Loguje błąd i szczegóły do konsoli (możesz dodać wysyłanie do serwera błędów)
    console.error("Błąd app w ErrorBoundary:", error);
    console.error("Szczegóły app błędu:", errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: "green", padding: "20px", border: "1px solid red" }}>
          <h2>Oops, alfa monitoring ErrorBoundary!</h2>
          <p>{this.state.error?.message}</p> {/* Opcjonalnie szczegóły błędu */}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
