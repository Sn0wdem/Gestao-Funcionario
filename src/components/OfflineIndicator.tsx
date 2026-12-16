import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import styles from './OfflineIndicator.module.css';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div className={styles.indicator} role="status" aria-live="polite">
      <WifiOff size={15} className={styles.icon} aria-hidden="true" />
      <span>Modo offline — usando dados em cache</span>
    </div>
  );
}
