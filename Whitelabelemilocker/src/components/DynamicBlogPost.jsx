import parse from "html-react-parser";
import { useSiteData } from "../context/SiteDataContext.jsx";

export default function DynamicBlogPost({ blog }) {
  const { blogs } = useSiteData();
  const related = blogs.filter((item) => item.slug !== blog.slug).slice(0, 4);
  const contentHtml = blog.long || `<p>${blog.description || ""}</p>`;

  return (
    <main id="main-content">
      <div className="blog-page-wrapper" style={{ paddingTop: "80px" }}>
        <section className="blog-hero" aria-label="Article hero">
          <div className="blog-hero-inner" style={{ maxWidth: "860px" }}>
            <div className="blog-hero-badge">
              {"📰 "}
              {blog.category || "Blog"}
            </div>
            <h1 className="blog-hero-title">{blog.title}</h1>
            {blog.description && <p className="blog-hero-sub">{blog.description}</p>}
            <div className="blog-detail-meta">
              {blog.date && (
                <span className="blog-detail-date">
                  {"🗓 "}
                  {blog.date}
                </span>
              )}
              <span className="blog-detail-author">
                {"✍️ "}
                {blog.author || "Devolyt Technologies"}
              </span>
            </div>
            <div className="blog-hero-crumb" aria-label="Breadcrumb" style={{ marginTop: "14px" }}>
              <a href="/">Home</a>
              <span aria-hidden="true">{" / "}</span>
              <a href="/blog">Blog &amp; News</a>
              <span aria-hidden="true">{" / "}</span>
              <span>{blog.category || "Article"}</span>
            </div>
          </div>
        </section>

        <section className="blog-detail-body" aria-label="Article content">
          <div className="blog-detail-container">
            <article className="blog-detail-article">
              <div className="blog-detail-prose">{parse(contentHtml)}</div>

              {blog.faqs?.length > 0 && (
                <div style={{ marginTop: "32px" }}>
                  <h2>Frequently Asked Questions</h2>
                  <div className="faq-grid" style={{ marginTop: "16px", gridTemplateColumns: "1fr" }}>
                    {blog.faqs.map((item, idx) => (
                      <details key={item.id || idx}>
                        <summary>{item.q}</summary>
                        <p>{item.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              {blog.tags?.length > 0 && (
                <div style={{ marginTop: "24px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {blog.tags.map((tag) => (
                    <span key={tag} className="blog-cover-tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </article>

            <div className="blog-detail-right-rail">
              {(blog.coverImage || blog.image) && (
                <div className="blog-detail-cover-card">
                  <img
                    src={blog.coverImage || blog.image}
                    alt={blog.coverAlt || blog.imageAlt || blog.title}
                    width="679"
                    height="459"
                    decoding="async"
                  />
                  <div className="blog-detail-cover-caption">
                    <span className="blog-cover-tag">{blog.category || "Article"}</span>
                    {blog.date && (
                      <>
                        <span className="blog-cover-dot">•</span>
                        <span className="blog-cover-date">{blog.date}</span>
                      </>
                    )}
                  </div>
                </div>
              )}

              {related.length > 0 && (
                <aside className="blog-detail-sidebar" aria-label="Related articles">
                  <h3 className="blog-sidebar-title">More Articles</h3>
                  <div className="blog-sidebar-list">
                    {related.map((item) => (
                      <a key={item.id} className="blog-sidebar-card" href={item.href}>
                        <img src={item.image} alt={item.title} loading="lazy" />
                        <div className="blog-sidebar-card-body">
                          <span
                            className="blogz-tag"
                            style={{ position: "static", display: "inline-block", marginBottom: "6px" }}
                          >
                            {item.category}
                          </span>
                          <p className="blog-sidebar-card-title">{item.title}</p>
                          <span className="blogz-date">{item.date}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                </aside>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
