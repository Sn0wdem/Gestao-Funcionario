import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import styles from './ErrorBoundary.module.css';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

function parseFriendlyError(error: Error): string {
  return error.message || 'Ocorreu um erro inesperado na aplicação.';
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: parseFriendlyError(error),
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className={styles.wrapper} role="alert">
          <section className={styles.card}>
            <span className={styles.icon} aria-hidden="true">
              <AlertTriangle size={26} />
            </span>
            <h1 className={styles.title}>Algo deu errado</h1>
            <p className={styles.message}>{this.state.message}</p>
            <button
              type="button"
              className={styles.button}
              onClick={this.handleReload}
            >
              <RefreshCw size={16} aria-hidden="true" />
              <span>Recarregar aplicação</span>
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
