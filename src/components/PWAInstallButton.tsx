import { useEffect, useState } from 'react';
import { Download, PlusSquare, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import styles from './PWAInstallButton.module.css';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowIOSGuide(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showIOSGuide]);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        className={styles.installButton}
        onClick={() => {
          void install();
        }}
        aria-label="Instalar aplicativo"
        title="Instalar aplicativo no dispositivo"
      >
        <Download size={16} aria-hidden="true" />
        <span className={styles.installLabel}>Instalar app</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          className={styles.installButton}
          onClick={() => setShowIOSGuide(true)}
          aria-label="Instalar no iPhone ou iPad"
          title="Instalar na tela inicial do iOS"
        >
          <Download size={16} aria-hidden="true" />
          <span className={styles.installLabel}>Instalar app</span>
        </button>

        {showIOSGuide && (
          <div
            className={styles.backdrop}
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setShowIOSGuide(false);
              }
            }}
          >
            <div
              className={styles.modal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="ios-install-title"
            >
              <div className={styles.modalHeader}>
                <h3 id="ios-install-title" className={styles.modalTitle}>
                  Instalar no iPhone / iPad
                </h3>
                <button
                  type="button"
                  className={styles.closeIconButton}
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Fechar instruções de instalação"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <ol className={styles.stepsList}>
                <li className={styles.stepItem}>
                  <span className={styles.stepBadge}>1</span>
                  <span>
                    Toque no botão <strong>Compartilhar</strong>{' '}
                    <Share
                      size={14}
                      className={styles.inlineIcon}
                      aria-hidden="true"
                    />{' '}
                    na barra do Safari.
                  </span>
                </li>
                <li className={styles.stepItem}>
                  <span className={styles.stepBadge}>2</span>
                  <span>
                    Role as opções e toque em{' '}
                    <strong>Adicionar à Tela de Início</strong>{' '}
                    <PlusSquare
                      size={14}
                      className={styles.inlineIcon}
                      aria-hidden="true"
                    />
                    .
                  </span>
                </li>
              </ol>

              <button
                type="button"
                className={styles.closeButton}
                onClick={() => setShowIOSGuide(false)}
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
