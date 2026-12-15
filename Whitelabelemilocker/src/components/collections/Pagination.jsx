export default function Pagination({ collection, label, anchor }) {
  if (collection.pageCount < 2) return null;
  const change = (page) => {
    collection.setPage(page);
    document
      .getElementById(anchor)
      ?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
  };
  const pages = [
    ...new Set([
      1,
      ...Array.from({ length: 5 }, (_, index) => collection.page + index - 2),
      collection.pageCount,
    ]),
  ]
    .filter((page) => page >= 1 && page <= collection.pageCount)
    .sort((a, b) => a - b);
  return (
    <nav className="collection-pagination" aria-label={`${label} pages`}>
      <button
        type="button"
        disabled={collection.page === 1}
        onClick={() => change(collection.page - 1)}
      >
        Previous
      </button>
      <div className="collection-page-numbers">
        {pages.map((page, index) => (
          <span key={page}>
            {index > 0 && page > pages[index - 1] + 1 && (
              <span className="pagination-gap" aria-hidden="true">
                …
              </span>
            )}
            <button
              type="button"
              aria-label={`Page ${page}`}
              aria-current={page === collection.page ? "page" : undefined}
              onClick={() => change(page)}
            >
              {page}
            </button>
          </span>
        ))}
      </div>
      <button
        type="button"
        disabled={collection.page === collection.pageCount}
        onClick={() => change(collection.page + 1)}
      >
        Next
      </button>
    </nav>
  );
}
