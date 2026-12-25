import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

// Catches render-time errors in any page so one broken component shows a
// recoverable message instead of a blank screen. Note: this does NOT catch
// errors at module-import time (e.g. a bad named import from a package) --
// only errors thrown while a component is actually rendering. A bad import
// has to be fixed at the source, an error boundary can't paper over it.
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(error: unknown) {
    return { hasError: true, message: error instanceof Error ? error.message : String(error) };
  }

  componentDidCatch(error: unknown) {
    console.error("Unhandled error in page:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong on this page</h2>
          <p>{this.state.message}</p>
          <a href="/">Back to Documents</a>
        </div>
      );
    }
    return this.props.children;
  }
}
