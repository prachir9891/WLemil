import { useId } from "react";
export default function CollectionControls({ collection, label }) {
  const id = useId();
  return (
    <div className="collection-toolbar">
      <div className="collection-search">
        <label htmlFor={`${id}-search`}>Search {label}</label>
        <input
          id={`${id}-search`}
          type="search"
          placeholder={`Search ${label}…`}
          value={collection.query}
          onChange={(event) => collection.setQuery(event.target.value)}
        />
      </div>
      {collection.categories.length > 0 && (
        <div className="collection-filter">
          <label htmlFor={`${id}-category`}>Category</label>
          <select
            id={`${id}-category`}
            value={collection.category}
            onChange={(event) => collection.setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {collection.categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>
      )}
      <div className="collection-results" role="status" aria-live="polite">
        {collection.total} {label}
        {(collection.query || collection.category) && (
          <button type="button" onClick={collection.reset}>
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
