import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ErrorState } from '../../components/ErrorState';
import { Header } from '../../components/Header';
import { UserAvatar } from '../../components/UserAvatar';
import { UserDetailsContent } from '../../components/UserDetailsContent';
import { fetchUserById } from '../../services/api';
import type { User } from '../../types/user';
import { formatGender, getFullName } from '../../utils/formatters';
import styles from './UserDetailPage.module.css';

const DEFAULT_ERROR_MESSAGE =
  'Não foi possível carregar os dados. Tente novamente mais tarde.';

interface UserDetailLocationState {
  user?: User;
}

interface FetchState {
  id: number;
  user: User | null;
  error: string | null;
  done: boolean;
}

export function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const stateUser = (location.state as UserDetailLocationState | null)?.user;

  const numericId = Number(id);
  const validId = Number.isInteger(numericId) && numericId > 0;
  const initialUser =
    stateUser && stateUser.id === numericId ? stateUser : null;

  const [reloadCount, setReloadCount] = useState(0);
  const [fetchState, setFetchState] = useState<FetchState>({
    id: numericId,
    user: null,
    error: null,
    done: false,
  });

  const refetch = useCallback(() => {
    setReloadCount((prev) => prev + 1);
  }, []);

  const shouldFetch = validId && (!initialUser || reloadCount > 0);

  useEffect(() => {
    if (!shouldFetch) {
      return;
    }

    const controller = new AbortController();

    async function loadUser() {
      try {
        const data = await fetchUserById(numericId, controller.signal);
        if (!controller.signal.aborted) {
          setFetchState({
            id: numericId,
            user: data,
            error: null,
            done: true,
          });
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (!controller.signal.aborted) {
          setFetchState({
            id: numericId,
            user: null,
            error: DEFAULT_ERROR_MESSAGE,
            done: true,
          });
        }
      }
    }

    void loadUser();

    return () => {
      controller.abort();
    };
  }, [numericId, reloadCount, shouldFetch]);

  const isCurrentFetch = fetchState.id === numericId && fetchState.done;
  const user =
    initialUser && reloadCount === 0
      ? initialUser
      : isCurrentFetch
        ? fetchState.user
        : null;
  const loading = shouldFetch && !isCurrentFetch;
  const error = !validId
    ? DEFAULT_ERROR_MESSAGE
    : shouldFetch && isCurrentFetch
      ? fetchState.error
      : null;

  const fullName = user ? getFullName(user) : '';
  const isMale = user?.gender === 'male';

  return (
    <>
      <Header />

      <main className={styles.main}>
        <div className={styles.topBar}>
          <Link to="/dashboard" className={styles.backLink}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Voltar para o Dashboard</span>
          </Link>
        </div>

        {loading && (
          <section className={styles.skeletonCard} aria-label="Carregando detalhes">
            <div className={styles.skeletonHeader} />
            <div className={styles.skeletonLine} />
            <div className={styles.skeletonLineShort} />
          </section>
        )}

        {!loading && error && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && user && (
          <article className={styles.card}>
            <header className={styles.profileHeader}>
              <UserAvatar src={user.image} name={fullName} size="lg" />
              <div className={styles.profileText}>
                <h1 className={styles.name}>{fullName}</h1>
                <p className={styles.roleLine}>
                  {user.company.title} · {user.company.name}
                </p>
                <div className={styles.metaStrip}>
                  <span>@{user.username}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={isMale ? styles.metaMale : styles.metaFemale}
                  >
                    {formatGender(user.gender)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{user.age} anos</span>
                </div>
              </div>
            </header>

            <div className={styles.body}>
              <UserDetailsContent user={user} />
            </div>
          </article>
        )}
      </main>
    </>
  );
}
