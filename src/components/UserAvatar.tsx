import { useState } from 'react';
import styles from './UserAvatar.module.css';

interface UserAvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'F';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function UserAvatar({
  src,
  name,
  size = 'md',
  className = '',
}: UserAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src && src.trim() !== '' && failedSrc !== src);

  if (showImage) {
    return (
      <img
        src={src}
        alt={`Foto de ${name}`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailedSrc(src ?? null)}
        className={`${styles.avatar} ${styles[size]} ${className}`}
      />
    );
  }

  return (
    <span
      className={`${styles.fallback} ${styles[size]} ${className}`}
      aria-label={`Iniciais de ${name}`}
      role="img"
    >
      {getInitials(name)}
    </span>
  );
}
