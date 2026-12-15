export default function CaseStudyCard({ study }) {
  return (
    <article className="cs-card" id={study.id}>
      <div className="cs-logo">
        <img
          src={study.image}
          alt={study.title}
          width="679"
          height="459"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="cs-card-inner">
        <h3 className="cs-name">{study.title}</h3>
        <p className="cs-desc">{study.description}</p>
        <span className="cs-btn">Read Case Study</span>
      </div>
    </article>
  );
}
