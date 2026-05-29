import { useState } from 'react';
import { api } from '../api/client';
import { useMetadata } from '../hooks/useMetadata';

export default function SalaryStatsPage() {
  const { jobTitles, countries, loading: metaLoading, error: metaError } = useMetadata();
  const [jobTitle, setJobTitle] = useState('');
  const [country, setCountry] = useState('');
  const [fetchMax, setFetchMax] = useState(true);
  const [fetchMin, setFetchMin] = useState(true);
  const [maxSalary, setMaxSalary] = useState(null);
  const [minSalary, setMinSalary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filterError, setFilterError] = useState('');
  const [fetchError, setFetchError] = useState('');

  function buildFilters() {
    const filters = {};
    if (jobTitle) filters.jobTitle = jobTitle;
    if (country) filters.country = country;
    return filters;
  }

  async function handleFetch() {
    setFilterError('');
    setFetchError('');
    setMaxSalary(null);
    setMinSalary(null);

    if (!fetchMax && !fetchMin) {
      setFilterError('Select at least one: Maximum salary or Minimum salary.');
      return;
    }

    const filters = buildFilters();
    setLoading(true);
    try {
      const requests = [];
      if (fetchMax) requests.push(api.getMaxSalary(filters).then((r) => ({ type: 'max', value: r.maxSalary })));
      if (fetchMin) requests.push(api.getMinSalary(filters).then((r) => ({ type: 'min', value: r.minSalary })));

      const results = await Promise.all(requests);
      for (const result of results) {
        if (result.type === 'max') setMaxSalary(result.value);
        if (result.type === 'min') setMinSalary(result.value);
      }
    } catch (err) {
      setFetchError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function clearAll() {
    setJobTitle('');
    setCountry('');
    setFetchMax(true);
    setFetchMin(true);
    setMaxSalary(null);
    setMinSalary(null);
    setFilterError('');
    setFetchError('');
  }

  if (metaLoading) return <p className="muted">Loading metadata…</p>;
  if (metaError) return <div className="alert alert-error">{metaError}</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h2>Salary statistics</h2>
        <p className="muted">Optional filters. Choose max, min, or both.</p>
      </div>

      <section className="card stats-card">
        <h3>Filters (optional)</h3>
        <p className="hint">Leave job title and country empty to include all employees.</p>

        <div className="filters-row">
          <div className="field">
            <label htmlFor="filterJob">Job title</label>
            <select id="filterJob" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)}>
              <option value="">All job titles</option>
              {jobTitles.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filterCountry">Country</label>
            <select id="filterCountry" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">All countries</option>
              {countries.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="stat-type-row">
          <span className="stat-type-label">Show</span>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={fetchMax}
              onChange={(e) => {
                setFetchMax(e.target.checked);
                setFilterError('');
              }}
            />
            Maximum salary
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={fetchMin}
              onChange={(e) => {
                setFetchMin(e.target.checked);
                setFilterError('');
              }}
            />
            Minimum salary
          </label>
        </div>

        {filterError && <div className="alert alert-error">{filterError}</div>}
        {fetchError && <div className="alert alert-error">{fetchError}</div>}

        <div className="actions-row">
          <button type="button" className="btn btn-primary" onClick={handleFetch} disabled={loading}>
            {loading ? 'Loading…' : 'Get salary stats'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={clearAll}>
            Clear
          </button>
        </div>
      </section>

      {(maxSalary !== null || minSalary !== null) && (
        <div className={`stats-results ${fetchMax && fetchMin ? '' : 'stats-results-single'}`}>
          {maxSalary !== null && (
            <div className="stat-box stat-max">
              <span className="stat-label">Maximum salary</span>
              <span className="stat-value">{Number(maxSalary).toLocaleString()}</span>
            </div>
          )}
          {minSalary !== null && (
            <div className="stat-box stat-min">
              <span className="stat-label">Minimum salary</span>
              <span className="stat-value">{Number(minSalary).toLocaleString()}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
