import { useState, useEffect } from 'react';
import { rymApi } from '../api/rymApi';

/**
 * Hook para obtener personajes de la API (ejemplo reutilizable)
 */
export function useCharacters(page = 1) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    rymApi
      .getCharacters(page)
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [page]);

  return { data, loading, error };
}
