import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { revealPendingWithin } from '../hooks/useScrollReveal';
import type { CaseCategory } from '../types/portfolio';
import { readQueryEnum, syncQueryParam } from '../utils/urlQuery';
import { ArrowIcon } from './ArrowIcon';
import { CaseDiagram } from './CaseDiagram';

type CaseFilter = 'all' | CaseCategory;
const CASE_FILTERS: readonly CaseCategory[] = ['coordination', 'engineering'];
const CASE_SLUGS = portfolioData.caseStudies.map((cs) => cs.slug);

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`case-chevron${expanded ? ' is-rotated' : ''}`}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function CaseStudies() {
  const { lang, requestedStudy, clearRequestedStudy } = useApp();
  const initialStudyRef = useRef<string | null>(readQueryEnum('study', CASE_SLUGS));
  const [filter, setFilter] = useState<CaseFilter>(() => {
    const fromUrl = readQueryEnum('case', CASE_FILTERS);
    if (initialStudyRef.current && fromUrl) {
      const target = portfolioData.caseStudies.find((c) => c.slug === initialStudyRef.current);
      if (target && target.category !== fromUrl) return 'all';
    }
    return fromUrl ?? 'all';
  });
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>(() =>
    initialStudyRef.current ? { [initialStudyRef.current]: true } : {}
  );
  const listRef = useRef<HTMLDivElement | null>(null);

  const uLang = portfolioData.ui[lang];
  const s = uLang.sections;
  const f = uLang.filters;
  const a = uLang.actions;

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

  const allVisibleExpanded =
    visibleCases.length > 0 && visibleCases.every((cs) => Boolean(expandedSlugs[cs.slug]));

  const toggleCard = (slug: string) => {
    setExpandedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const toggleAllVisible = () => {
    const nextState = !allVisibleExpanded;
    setExpandedSlugs((prev) => {
      const updated = { ...prev };
      for (const cs of visibleCases) {
        updated[cs.slug] = nextState;
      }
      return updated;
    });
  };

  useEffect(() => {
    revealPendingWithin(listRef.current);
  }, [filter, lang, expandedSlugs]);

  useEffect(() => {
    const slug = initialStudyRef.current;
    if (!slug) return;
    initialStudyRef.current = null;
    const timer = window.setTimeout(() => {
      document.getElementById(`case-card-${slug}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!requestedStudy) return;
    const target = portfolioData.caseStudies.find((c) => c.slug === requestedStudy);
    if (target) {
      if (filter !== 'all' && filter !== target.category) {
        setFilter('all');
        syncQueryParam('case', null);
      }
      setExpandedSlugs((prev) => ({ ...prev, [requestedStudy]: true }));
      syncQueryParam('study', requestedStudy);
      window.setTimeout(() => {
        document
          .getElementById(`case-card-${requestedStudy}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
    clearRequestedStudy();
  }, [requestedStudy, filter, clearRequestedStudy]);

  useEffect(() => {
    const onBeforePrint = () => {
      setExpandedSlugs((prev) => {
        const next = { ...prev };
        for (const cs of visibleCases) {
          next[cs.slug] = true;
        }
        return next;
      });
    };
    window.addEventListener('beforeprint', onBeforePrint);
    return () => window.removeEventListener('beforeprint', onBeforePrint);
  }, [visibleCases]);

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

        <div className="case-toolbar">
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

          {visibleCases.length > 0 && (
            <button
              type="button"
              className="case-expand-all-btn"
              onClick={toggleAllVisible}
              aria-pressed={allVisibleExpanded}
            >
              <span>{allVisibleExpanded ? a.collapseAll : a.expandAll}</span>
              <ChevronIcon expanded={allVisibleExpanded} />
            </button>
          )}
        </div>

        <div ref={listRef} id="case-list" className="case-list">
          {visibleCases.length === 0 ? (
            <p className="filter-empty">{f.empty}</p>
          ) : (
            visibleCases.map((cs, index) => {
              const data = lang === 'id' ? cs.idLang : cs.en;
              const period = cs.period[lang];
              const role = cs.role[lang];
              const isExpanded = Boolean(expandedSlugs[cs.slug]);
              const panelId = `case-panel-${cs.slug}`;

              return (
                <article
                  key={cs.slug}
                  id={`case-card-${cs.slug}`}
                  className="case-card"
                  data-expanded={isExpanded ? 'true' : 'false'}
                  data-reveal
                  data-reveal-delay={Math.min(index * 60, 120)}
                >
                  <div className="case-head">
                    <span className="case-index">{String(index + 1).padStart(2, '0')}</span>
                    <div className="case-head-main">
                      <div className="case-head-top">
                        <div>
                          <h3 className="case-title">{data.title}</h3>
                          <p className="case-meta">
                            {role} &middot; {period}
                          </p>
                        </div>
                        <span className="case-outcome-pill">{data.outcomeHighlight}</span>
                      </div>
                    </div>
                  </div>

                  <div className="case-summary-wrap">
                    <p className="case-summary">{data.summary}</p>
                    <div className="case-tags">
                      {cs.focus.map((tag) => (
                        <span key={tag} className="tag-badge">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {isExpanded && (
                    <div id={panelId} className="case-panel">
                      {cs.diagram && <CaseDiagram diagram={cs.diagram} lang={lang} />}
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
                    </div>
                  )}

                  <div className="case-foot">
                    <div className="case-foot-left">
                      {cs.link && (
                        <a
                          href={cs.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-quiet link-xs"
                        >
                          {cs.link.includes('github.com') ? a.viewCode : a.viewLive} <ArrowIcon />
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      className="case-toggle-btn"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => toggleCard(cs.slug)}
                    >
                      <span>{isExpanded ? a.collapseCase : a.expandCase}</span>
                      <ChevronIcon expanded={isExpanded} />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
