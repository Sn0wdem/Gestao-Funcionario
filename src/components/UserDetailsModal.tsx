import { useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useModalAccessibility } from '../hooks/useModalAccessibility';
import type { User } from '../types/user';
import { formatGender, getFullName } from '../utils/formatters';
import { UserAvatar } from './UserAvatar';
import { UserDetailsContent } from './UserDetailsContent';
import styles from './UserDetailsModal.module.css';

interface UserDetailsModalProps {
  user: User | null;
  onClose: () => void;
}

export function UserDetailsModal({ user, onClose }: UserDetailsModalProps) {
  if (!user) return null;
  return (
    <UserDetailsDialog key={`details-${user.id}`} user={user} onClose={onClose} />
  );
}

interface UserDetailsDialogProps {
  user: User;
  onClose: () => void;
}

function UserDetailsDialog({ user, onClose }: UserDetailsDialogProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useModalAccessibility(true, modalRef, onClose);

  const fullName = getFullName(user);
  const isMale = user.gender === 'male';

  return (
    <div className={styles.backdrop} onClick={onClose} role="presentation">
      <div
        ref={modalRef}
        tabIndex={-1}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.dragHandle} aria-hidden="true" />

        <div className={styles.header}>
          <div className={styles.profile}>
            <UserAvatar src={user.image} name={fullName} size="lg" />
            <div className={styles.profileText}>
              <h2 id="user-details-title" className={styles.name}>
                {fullName}
              </h2>
              <p className={styles.roleLine}>
                {user.company.title} · {user.company.name}
              </p>
              <div className={styles.metaStrip}>
                <span>@{user.username}</span>
                <span aria-hidden="true">·</span>
                <span className={isMale ? styles.metaMale : styles.metaFemale}>
                  {formatGender(user.gender)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{user.age} anos</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Fechar detalhes do funcionário"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.body}>
          <UserDetailsContent user={user} />
        </div>

        <div className={styles.footer}>
          <div className={styles.footerActions}>
            <Link
              to={`/users/${user.id}`}
              state={{ user }}
              className={styles.fullPageLink}
              onClick={onClose}
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Abrir página de detalhes</span>
            </Link>

            <button
              type="button"
              className={styles.footerButton}
              onClick={onClose}
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
