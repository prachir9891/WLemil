import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export function useCollection(
  items,
  { pageSize = 9, categorized = false } = {},
) {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "",
    category = categorized ? params.get("category") || "" : "";
  const categories = useMemo(
    () => [...new Set(items.map((item) => item.category).filter(Boolean))],
    [items],
  );
  const filtered = useMemo(() => {
    const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    return items.filter(
      (item) =>
        (!category || item.category === category) &&
        terms.every((term) =>
          `${item.title} ${item.description} ${item.category || ""}`
            .toLocaleLowerCase()
            .includes(term),
        ),
    );
  }, [items, query, category]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(
    pageCount,
    Math.max(1, Number.parseInt(params.get("page"), 10) || 1),
  );
  const update = (key, value) => {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value) next.set(key, String(value));
        else next.delete(key);
        if (key !== "page") next.delete("page");
        return next;
      },
      { replace: key === "q" },
    );
  };
  return {
    query,
    category,
    categories,
    page,
    pageCount,
    total: filtered.length,
    items: filtered.slice((page - 1) * pageSize, page * pageSize),
    setQuery: (value) => update("q", value),
    setCategory: (value) => update("category", value),
    setPage: (value) => update("page", value),
    reset: () => setParams({}),
  };
}
