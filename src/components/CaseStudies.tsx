import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { ArrowIcon } from './ArrowIcon';

export function CaseStudies() {
  const { lang } = useApp();
  const uLang = portfolioData.ui[lang];
  const s = uLang.sections;

  const renderPoints = (heading: string, items: string[], cls: string) =>
    items.length > 0 ? (
      <div className="case-block">
        <p className="case-block-title">{heading}</p>
        <ul className={cls}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    ) : null;

  return (
    <section id="case-studies">
      <div className="container-xl section">
        <div className="section-head" data-reveal>
          <p id="case-label" className="eyebrow">
            {s.caseLabel}
          </p>
          <h2 id="case-title" className="section-title">
            {s.caseTitle}
          </h2>
        </div>

        <div id="case-list" className="case-list">
          {portfolioData.caseStudies.map((cs, index) => {
            const data = lang === 'id' ? cs.idLang : cs.en;
            const period = cs.period[lang];
            const role = cs.role[lang];

            return (
              <article
                key={cs.slug}
                className="case-card"
                data-reveal
                data-reveal-delay={Math.min(index * 60, 120)}
              >
                <div className="case-head">
                  <span className="case-index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="case-title">{data.title}</h3>
                    <p className="case-meta">
                      {role} &middot; {period}
                    </p>
                  </div>
                </div>

                <div className="case-tags">
                  {cs.focus.map((tag) => (
                    <span key={tag} className="tag-badge">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="case-grid">
                  <div className="case-block">
                    <p className="case-block-title">{s.context}</p>
                    <p className="case-text">{data.context}</p>
                  </div>
                  <div className="case-block">
                    <p className="case-block-title">{s.scope}</p>
                    <p className="case-text">{data.scope}</p>
                  </div>

                  {renderPoints(s.approach, data.approach, 'case-points')}
                  {renderPoints(s.risks, data.risks, 'case-points case-points-risk')}

                  {data.artifacts.length > 0 && (
                    <div className="case-block case-block-summary">
                      <p className="case-block-title">{s.artifacts}</p>
                      <ul className="case-points">
                        {data.artifacts.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {data.results.length > 0 && (
                    <div className="case-block case-block-summary">
                      <p className="case-block-title">{s.results}</p>
                      <ul className="case-points case-points-result">
                        {data.results.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {cs.link && (
                  <div className="case-foot">
                    <a
                      href={cs.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-quiet link-xs"
                    >
                      {cs.link.includes('github.com') ? uLang.actions.viewCode : uLang.actions.viewLive}{' '}
                      <ArrowIcon />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
