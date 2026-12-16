import { useEffect, useState } from 'react';

/**
 * Atrasa a atualização de um valor enquanto o usuário ainda está digitando,
 * evitando refiltrar a lista a cada tecla pressionada.
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      window.clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
