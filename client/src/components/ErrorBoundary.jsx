import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error Boundary caught an error:", error, errorInfo);
    this.setState({
      error: error.toString(),
      errorInfo: errorInfo.componentStack,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-md">
            <h1 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
              ⚠️ Application Error
            </h1>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Sorry, something went wrong. Please refresh the page.
            </p>
            {process.env.NODE_ENV === "development" && (
              <details className="mt-4 text-sm">
                <summary className="cursor-pointer text-gray-600 dark:text-gray-400 mb-2">
                  Error Details
                </summary>
                <pre className="bg-gray-100 dark:bg-gray-700 p-3 rounded overflow-auto text-xs text-red-600 dark:text-red-400 max-h-64">
                  {this.state.error}
                  {"\n\n"}
                  {this.state.errorInfo}
                </pre>
              </details>
            )}
            <button
              onClick={() => window.location.reload()}
              className="mt-6 w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
