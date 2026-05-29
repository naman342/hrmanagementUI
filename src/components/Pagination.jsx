export default function Pagination({ page, limit, hasNext, onPageChange, onLimitChange }) {
  const limits = [5, 10, 20, 50];

  return (
    <div className="pagination">
      <div className="pagination-limit">
        <label htmlFor="pageLimit">Per page</label>
        <select
          id="pageLimit"
          value={limit}
          onChange={(e) => onLimitChange(Number(e.target.value))}
        >
          {limits.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className="pagination-nav">
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </button>
        <span className="pagination-page">Page {page}</span>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          disabled={!hasNext}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
