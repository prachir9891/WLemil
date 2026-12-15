import parse from "html-react-parser";

export default function DynamicCmsPage({ page, kind = "Page" }) {
  const title = page.name || page.title || "White Label EMI Locker";
  const bodyHtml = page.description || "";

  return (
    <main id="main-content">
      <div className="blog-page-wrapper" style={{ paddingTop: "80px" }}>
        <section className="blog-hero" aria-label={title}>
          <div className="blog-hero-inner" style={{ maxWidth: "860px" }}>
            <div className="blog-hero-badge">{kind}</div>
            <h1 className="blog-hero-title">{title}</h1>
            {page.metaDescription && <p className="blog-hero-sub">{page.metaDescription}</p>}
            <div className="blog-hero-crumb" aria-label="Breadcrumb" style={{ marginTop: "14px" }}>
              <a href="/">Home</a>
              <span aria-hidden="true">{" / "}</span>
              <span>{title}</span>
            </div>
          </div>
        </section>

        <section style={{ padding: "56px 20px", maxWidth: "1080px", margin: "0 auto" }}>
          {page.image && (
            <div style={{ marginBottom: "28px", textAlign: "center" }}>
              <img
                src={page.image}
                alt={title}
                style={{ maxWidth: "100%", maxHeight: "420px", borderRadius: "16px", objectFit: "cover" }}
              />
            </div>
          )}
          <div className="blog-detail-prose">
            {bodyHtml ? parse(bodyHtml) : <p>{page.metaDescription || "Content managed from Admin Panel."}</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
