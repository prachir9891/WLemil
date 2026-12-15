import { useSiteData } from "../../context/SiteDataContext.jsx";

export default function BlogCard({ article }) {
  const { trackClick } = useSiteData();
  const slug = article.slug || String(article.href || "").replace(/^\/blog\//, "");

  return (
    <article id={article.id} className="blogz-card">
      <a
        aria-label={`Read: ${article.title}`}
        className="blogz-media"
        href={article.href}
        onClick={() => trackClick(slug)}
      >
        <img
          src={article.image}
          alt={article.imageAlt || article.title}
          width="679"
          height="459"
          loading="lazy"
          decoding="async"
        />
        <span className="blogz-tag">{article.category}</span>
      </a>
      <div className="blogz-body">
        <span className="blogz-date">{article.date}</span>
        <h3 className="blogz-h">{article.title}</h3>
        <p className="blogz-d">{article.description}</p>
        <a className="blogz-btn" href={article.href} onClick={() => trackClick(slug)}>
          Read More
          <svg
            aria-hidden="true"
            viewBox="0 0 256 512"
            width="10"
            height="10"
            fill="currentColor"
          >
            <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z" />
          </svg>
        </a>
      </div>
    </article>
  );
}
