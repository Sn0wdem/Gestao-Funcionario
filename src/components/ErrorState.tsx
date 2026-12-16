import { AlertCircle, RefreshCw } from 'lucide-react';
import styles from './ErrorState.module.css';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <section className={styles.box} role="alert">
      <span className={styles.icon} aria-hidden="true">
        <AlertCircle size={24} />
      </span>
      <h2 className={styles.title}>Erro ao carregar os dados</h2>
      <p className={styles.message}>{message}</p>
      <button type="button" className={styles.retryButton} onClick={onRetry}>
        <RefreshCw size={16} aria-hidden="true" />
        <span>Tentar novamente</span>
      </button>
    </section>
  );
}
