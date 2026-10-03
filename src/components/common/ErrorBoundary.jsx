import React from 'react';
import Button from './Button';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an unhandled error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '60vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-8)',
            textAlign: 'center',
          }}
          role="alert"
        >
          <div
            style={{
              fontSize: '4rem',
              marginBottom: 'var(--space-4)',
            }}
          >
            📖⚡
          </div>
          <h1 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-2)' }}>
            Something went wrong
          </h1>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              maxWidth: '500px',
              marginBottom: 'var(--space-6)',
            }}
          >
            We encountered an unexpected issue while rendering this page. Our library
            archivists have been notified.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button
              variant="secondary"
              onClick={() => this.setState({ hasError: false, error: null })}
            >
              Retry Action
            </Button>
            <Button variant="primary" onClick={this.handleReset}>
              Return to Catalog
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
