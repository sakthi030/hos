import React from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import './index.css'
import App from './App.jsx'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px 20px',
          color: '#334155',
          background: '#e8f5e9',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          <h1 style={{ color: '#dc2626', marginBottom: '16px' }}>Snapshot Error Captured</h1>
          <p style={{ marginBottom: '24px', fontWeight: '500' }}>The application encountered an unexpected issue.</p>

          <div style={{
            width: '100%',
            maxWidth: '600px',
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
            textAlign: 'left'
          }}>
            <h3 style={{ marginBottom: '12px', fontSize: '16px', color: '#dc2626' }}>Error Details:</h3>
            <div style={{
              background: '#f8fafc',
              padding: '16px',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '13px',
              overflowX: 'auto',
              marginBottom: '20px',
              border: '1px solid #e2e8f0'
            }}>
              {this.state.error && this.state.error.toString()}
            </div>

            <h3 style={{ marginBottom: '12px', fontSize: '16px' }}>Component Stack:</h3>
            <div style={{
              background: '#f8fafc',
              padding: '16px',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '11px',
              overflowX: 'auto',
              maxHeight: '300px',
              border: '1px solid #e2e8f0'
            }}>
              {this.state.errorInfo && this.state.errorInfo.componentStack}
            </div>
          </div>

          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '32px',
              padding: '12px 24px',
              background: '#10b981',
              color: 'white',
              borderRadius: '12px',
              fontWeight: '700',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)'
            }}
          >
            Reload Application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <AuthProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </AuthProvider>
  </ErrorBoundary>,
)
