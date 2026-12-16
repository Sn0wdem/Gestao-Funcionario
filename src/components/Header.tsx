import { LogOut, Moon, Sun } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import logoImg from '../assets/logo.jpeg';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { PWAInstallButton } from './PWAInstallButton';
import { UserAvatar } from './UserAvatar';
import styles from './Header.module.css';

export function Header() {
  const { userEmail, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/dashboard" className={styles.brand}>
          <span className={styles.brandIcon}>
            <img
              src={logoImg}
              alt="Logo Gestão de Funcionários"
              className={styles.brandLogo}
            />
          </span>
          <span className={styles.brandTitle}>Gestão de Funcionários</span>
        </Link>

        <div className={styles.actions}>
          {userEmail && (
            <div className={styles.accountInfo} title={userEmail}>
              <UserAvatar name={userEmail} size="sm" />
              <span className={styles.userEmail}>{userEmail}</span>
            </div>
          )}

          <PWAInstallButton />

          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleTheme}
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
          >
            {isDark ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className={styles.logoutButton}
            onClick={handleLogout}
            aria-label="Sair da conta"
          >
            <LogOut size={16} aria-hidden="true" />
            <span className={styles.logoutLabel}>Sair</span>
          </button>
        </div>
      </div>
    </header>
  );
}
