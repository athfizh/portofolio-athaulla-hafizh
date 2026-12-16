import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { revealPendingWithin } from '../hooks/useScrollReveal';
import type { CaseCategory } from '../types/portfolio';
import { resolveAsset } from '../utils/assets';
import { readQueryEnum, syncQueryParam } from '../utils/urlQuery';
import { ArrowIcon } from './ArrowIcon';

type CaseFilter = 'all' | CaseCategory;
const CASE_FILTERS: readonly CaseCategory[] = ['coordination', 'engineering'];

export function CaseStudies() {
  const { lang, openLightbox } = useApp();
  const [filter, setFilter] = useState<CaseFilter>(
    () => readQueryEnum('case', CASE_FILTERS) ?? 'all'
  );
  const listRef = useRef<HTMLDivElement | null>(null);

  const uLang = portfolioData.ui[lang];
  const s = uLang.sections;
  const f = uLang.filters;

  const filterOptions = useMemo(
    () => [
      { key: 'all' as const, label: f.all, count: portfolioData.caseStudies.length },
      {
        key: 'coordination' as const,
        label: f.coordination,
        count: portfolioData.caseStudies.filter((c) => c.category === 'coordination').length,
      },
      {
        key: 'engineering' as const,
        label: f.engineering,
        count: portfolioData.caseStudies.filter((c) => c.category === 'engineering').length,
      },
    ],
    [f]
  );

  const visibleCases = useMemo(
    () =>
      filter === 'all'
        ? portfolioData.caseStudies
        : portfolioData.caseStudies.filter((c) => c.category === filter),
    [filter]
  );

  useEffect(() => {
    revealPendingWithin(listRef.current);
  }, [filter, lang]);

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

        <div className="filter-bar" role="group" aria-label={f.caseLabel}>
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`filter-btn${filter === opt.key ? ' active' : ''}`}
              aria-pressed={filter === opt.key}
              onClick={() => {
                setFilter(opt.key);
                syncQueryParam('case', opt.key === 'all' ? null : opt.key);
              }}
            >
              <span>{opt.label}</span>
              <span className="filter-count">({opt.count})</span>
            </button>
          ))}
        </div>

        <div ref={listRef} id="case-list" className="case-list">
          {visibleCases.length === 0 ? (
            <p className="filter-empty">{f.empty}</p>
          ) : (
            visibleCases.map((cs, index) => {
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

                  {(cs.preview || cs.link) && (
                    <div className="case-foot">
                      {cs.preview && (
                        <button
                          type="button"
                          className="doc-thumb-btn doc-thumb-sm"
                          onClick={() =>
                            openLightbox(
                              resolveAsset(cs.preview!.src),
                              cs.preview!.caption[lang] || data.title
                            )
                          }
                          aria-label={`${uLang.actions.preview}: ${cs.preview.caption[lang] || data.title}`}
                          title={`${uLang.actions.preview}: ${cs.preview.caption[lang] || data.title}`}
                        >
                          <img
                            src={resolveAsset(cs.preview.src)}
                            alt={cs.preview.caption[lang] || data.title}
                            width={112}
                            height={68}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="doc-thumb-tag">{uLang.actions.preview}</span>
                        </button>
                      )}
                      {cs.link && (
                        <a
                          href={cs.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-quiet link-xs case-foot-link"
                        >
                          {cs.link.includes('github.com') ? uLang.actions.viewCode : uLang.actions.viewLive}{' '}
                          <ArrowIcon />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
