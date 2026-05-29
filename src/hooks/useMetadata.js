import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';

export function useMetadata() {
  const [jobTitles, setJobTitles] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [titles, countryList] = await Promise.all([
        api.getJobTitles(),
        api.getCountries(),
      ]);
      setJobTitles(titles);
      setCountries(countryList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const jobTitleMap = Object.fromEntries(
    jobTitles.map((j) => [j.id, j.title])
  );
  const countryMap = Object.fromEntries(
    countries.map((c) => [c.id, c.name])
  );

  return {
    jobTitles,
    countries,
    jobTitleMap,
    countryMap,
    loading,
    error,
    reload: load,
  };
}
