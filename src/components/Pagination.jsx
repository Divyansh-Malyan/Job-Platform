export default function Pagination({ pagination, onPage }) {
  if (!pagination || pagination.totalPages <= 1) return null;
  const { page, totalPages } = pagination;
  const pages = [...new Set([1, page - 1, page, page + 1, totalPages])]
    .filter(n => n > 0 && n <= totalPages).sort((a, b) => a - b);
  return <nav aria-label="Result pages" className="result-pages">
    <button disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</button>
    {pages.map((n, i) => <span key={n}>
      {i > 0 && n - pages[i - 1] > 1 && <span aria-hidden="true"> … </span>}
      <button aria-current={page === n ? "page" : undefined} onClick={() => onPage(n)}>{n}</button>
    </span>)}
    <button disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next</button>
  </nav>;
}
