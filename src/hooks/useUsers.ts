import { useCallback, useEffect, useState } from 'react';
import { fetchAllUsers } from '../services/api';
import type { User } from '../types/user';

const DEFAULT_ERROR_MESSAGE =
  'Não foi possível carregar os dados. Tente novamente mais tarde.';

export interface UseUsersResult {
  users: User[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useUsers(): UseUsersResult {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState<number>(0);

  const refetch = useCallback(() => {
    setReloadCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchAllUsers(controller.signal);
        setUsers(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setError(DEFAULT_ERROR_MESSAGE);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadUsers();

    return () => {
      controller.abort();
    };
  }, [reloadCount]);

  return {
    users,
    loading,
    error,
    refetch,
  };
}
