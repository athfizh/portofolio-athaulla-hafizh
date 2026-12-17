import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { revealPendingWithin } from '../hooks/useScrollReveal';
import type { ProjectCategory } from '../types/portfolio';
import { resolveAsset } from '../utils/assets';
import { readQueryEnum, syncQueryParam } from '../utils/urlQuery';
import { ArrowIcon } from './ArrowIcon';

type ProjectFilter = 'all' | ProjectCategory;
const PROJECT_FILTERS: readonly ProjectCategory[] = ['web', 'mobile', 'desktop'];

export function SkillsAndProjects() {
  const { lang, openLightbox, requestedProjectId, clearRequestedProject } = useApp();
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>(
    () => readQueryEnum('project', PROJECT_FILTERS) ?? 'all'
  );
  const projectsListRef = useRef<HTMLDivElement | null>(null);

  const uLang = portfolioData.ui[lang];
  const s = uLang.sections;
  const f = uLang.filters;

  const filterOptions = useMemo(
    () => [
      { key: 'all' as const, label: f.all, count: portfolioData.projects.length },
      {
        key: 'web' as const,
        label: f.web,
        count: portfolioData.projects.filter((p) => p.category === 'web').length,
      },
      {
        key: 'mobile' as const,
        label: f.mobile,
        count: portfolioData.projects.filter((p) => p.category === 'mobile').length,
      },
      {
        key: 'desktop' as const,
        label: f.desktop,
        count: portfolioData.projects.filter((p) => p.category === 'desktop').length,
      },
    ],
    [f]
  );

  const visibleProjects = useMemo(
    () =>
      projectFilter === 'all'
        ? portfolioData.projects
        : portfolioData.projects.filter((p) => p.category === projectFilter),
    [projectFilter]
  );

  useEffect(() => {
    revealPendingWithin(projectsListRef.current);
  }, [projectFilter, lang]);

  useEffect(() => {
    if (!requestedProjectId) return;
    const target = portfolioData.projects.find((p) => p.id === requestedProjectId);
    if (target) {
      if (projectFilter !== 'all' && projectFilter !== target.category) {
        setProjectFilter('all');
        syncQueryParam('project', null);
      }
      window.setTimeout(() => {
        document
          .getElementById(`project-${requestedProjectId}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
    clearRequestedProject();
  }, [requestedProjectId, projectFilter, clearRequestedProject]);

  const earnedCerts = portfolioData.certifications.filter((c) => c.status !== 'planned');
  const plannedCerts = portfolioData.certifications.filter((c) => c.status === 'planned');

  return (
    <section id="skills">
      <div className="container-xl section">
        <div className="section-head" data-reveal>
          <p id="skills-label" className="eyebrow">
            {s.skillsLabel}
          </p>
          <h2 id="skills-title" className="section-title">
            {s.skillsTitle}
          </h2>
        </div>

        <div id="capabilities-list" className="capability-matrix">
          {portfolioData.capabilities.map((group, i) => (
            <div
              key={group.key}
              className="capability-group"
              data-reveal
              data-reveal-delay={i * 70}
            >
              <p className="capability-title">{group.area[lang]}</p>
              <div className="tag-row">
                {group.items.map((item) => (
                  <span key={item} className="tag-badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="evidence-block">
          {portfolioData.inProgress.length > 0 && (
            <div className="inprogress-block">
              <p id="inprogress-label" className="eyebrow">
                {s.inProgressWork}
              </p>
              <div id="inprogress-list" className="inprogress-list">
                {portfolioData.inProgress.map((item) => {
                  const data = lang === 'id' ? item.idLang : item.en;
                  return (
                    <div key={item.title} className="inprogress-row">
                      <div>
                        <p className="evidence-title">
                          {item.title}{' '}
                          <span className="cert-meta cert-meta-inline">{item.status[lang]}</span>
                        </p>
                        <p className="evidence-desc">{data.description}</p>
                        <div className="evidence-tags">
                          {item.tech.map((t) => (
                            <span key={t} className="tag-badge">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <p id="projects-label" className="eyebrow">
            {s.projectsLabel}
          </p>
          <h3 id="projects-title" className="sub-title">
            {s.projectsTitle}
          </h3>

          <div className="filter-bar filter-bar-compact" role="group" aria-label={f.projectLabel}>
            {filterOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`filter-btn${projectFilter === opt.key ? ' active' : ''}`}
                aria-pressed={projectFilter === opt.key}
                onClick={() => {
                  setProjectFilter(opt.key);
                  syncQueryParam('project', opt.key === 'all' ? null : opt.key);
                }}
              >
                <span>{opt.label}</span>
                <span className="filter-count">({opt.count})</span>
              </button>
            ))}
          </div>

          <div ref={projectsListRef} id="projects-list" className="evidence-list">
            {visibleProjects.length === 0 ? (
              <p className="filter-empty">{f.empty}</p>
            ) : (
              visibleProjects.map((project, i) => {
                const data = lang === 'id' ? project.idLang : project.en;
                const status = project.status[lang];
                const images = project.images || [];

                return (
                  <div
                    key={project.id}
                    id={`project-${project.id}`}
                    className="evidence-row"
                    data-reveal
                    data-reveal-delay={Math.min(i * 50, 150)}
                  >
                    <div>
                      <p className="evidence-title">
                        {project.title}{' '}
                        <span className="cert-meta cert-meta-inline">
                          {project.year} &middot; {status}
                        </span>
                      </p>
                      <p className="evidence-desc">{data.description}</p>
                      <div className="evidence-tags">
                        {project.tech.map((t) => (
                          <span key={t} className="tag-badge">
                            {t}
                          </span>
                        ))}
                      </div>

                      {images.length > 0 && (
                        <div className="exp-gallery">
                          {images.map((img) => {
                            const url = resolveAsset(img.src);
                            if (!url) return null;
                            const caption = img.caption[lang] || project.title;
                            return (
                              <button
                                key={img.src}
                                type="button"
                                className="doc-thumb-btn doc-thumb-sm"
                                onClick={() => openLightbox(url, caption)}
                                aria-label={`${uLang.actions.preview}: ${caption}`}
                                title={`${uLang.actions.preview}: ${caption}`}
                              >
                                <img
                                  src={url}
                                  alt={caption}
                                  width={120}
                                  height={76}
                                  loading="lazy"
                                  decoding="async"
                                />
                                <span className="doc-thumb-tag">{uLang.actions.preview}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="evidence-links">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-quiet link-xs"
                        >
                          {uLang.actions.viewLive} <ArrowIcon />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-quiet link-xs"
                        >
                          {uLang.actions.viewCode} <ArrowIcon />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="cert-block">
          <h3 id="certifications-header" className="sub-title">
            {s.certifications}
          </h3>
          <div id="certifications-list" className="cert-list">
            {earnedCerts.map((cert) => (
              <div key={cert.title} className="cert-row">
                <div>
                  <p className="cert-title">{cert.title}</p>
                  <p className="cert-meta">
                    {cert.issuer} &middot; {cert.year}
                    {cert.credentialId && (
                      <>
                        {' '}
                        &middot; <span className="cert-id">{cert.credentialId}</span>
                      </>
                    )}
                  </p>
                </div>
                {cert.verify && (
                  <a
                    href={cert.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-quiet link-verify"
                  >
                    {uLang.actions.verify} <ArrowIcon />
                  </a>
                )}
              </div>
            ))}

            {plannedCerts.length > 0 && (
              <>
                <p className="eyebrow eyebrow-nextup">{s.nextUp}</p>
                {plannedCerts.map((cert) => (
                  <div key={cert.title} className="cert-row cert-row-planned">
                    <div>
                      <p className="cert-title">{cert.title}</p>
                      <p className="cert-meta">
                        {cert.issuer} &middot; {cert.year}
                      </p>
                    </div>
                    <span className="cert-status">{s.inProgress}</span>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
