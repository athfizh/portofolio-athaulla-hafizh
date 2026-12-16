import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { resolveAsset } from '../utils/assets';
import { ArrowIcon } from './ArrowIcon';

const NUMERIC = /^(\d+)([.,]\d+)?(\+)?$/;
const COUNT_DURATION = 1600;

function StatValue({ value, appReady }: { value: string; appReady: boolean }) {
  const [display, setDisplay] = useState(value);
  const elRef = useRef<HTMLParagraphElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    startedRef.current = false;
    setDisplay(value);
  }, [value]);

  useEffect(() => {
    if (!appReady) return;
    const el = elRef.current;
    const match = value.match(NUMERIC);
    if (!el || !match) return;

    const target = Number(match[1] + (match[2] || '').replace(',', '.'));
    const places = match[2] ? match[2].length - 1 : 0;
    const decSep = match[2] ? match[2][0] : '.';
    const plus = match[3] || '';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 600 : COUNT_DURATION;

    let rafId = 0;
    let settleTimer = 0;

    const runAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      const start = performance.now();
      let finished = false;

      const render = (v: number) => {
        setDisplay(
          places ? v.toFixed(places).replace('.', decSep) + plus : String(Math.round(v)) + plus
        );
      };

      const settle = () => {
        if (finished) return;
        finished = true;
        setDisplay(value);
      };

      render(0);

      const tick = (now: number) => {
        if (finished) return;
        const t = Math.min(Math.max((now - start) / duration, 0), 1);
        const eased = 1 - Math.pow(1 - t, 3);
        render(target * eased);
        if (t < 1) rafId = requestAnimationFrame(tick);
        else settle();
      };

      rafId = requestAnimationFrame(tick);
      settleTimer = window.setTimeout(settle, duration + 200);
    };

    if (!('IntersectionObserver' in window)) {
      runAnimation();
      return () => {
        cancelAnimationFrame(rafId);
        clearTimeout(settleTimer);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          runAnimation();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);

    const fallbackTimer = window.setTimeout(runAnimation, 900);

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      clearTimeout(rafId);
      clearTimeout(fallbackTimer);
    };
  }, [value, appReady]);

  return (
    <p ref={elRef} className="stat-value">
      {display}
    </p>
  );
}

export function About() {
  const { lang, copyEmail, appReady } = useApp();
  const { profile, about, panel, impact, languages, ui } = portfolioData;

  const pLang = profile[lang];
  const aLang = about[lang];
  const uLang = ui[lang];
  const panelData = panel[lang];
  const impactItems = impact[lang];

  const resumeHref =
    typeof profile.resume === 'string' ? profile.resume : profile.resume[lang] || profile.resume.en;

  const heroLines =
    lang === 'id'
      ? ['Saya rencanakan.', 'Lalu saya pastikan terkirim.']
      : ['I plan the work.', 'Then I check it shipped.'];

  const socialLinks = [
    { label: 'LinkedIn', href: profile.social.linkedin },
    { label: 'GitHub', href: profile.social.github },
    { label: 'Instagram', href: profile.social.instagram },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  return (
    <section id="about">
      <div className="container-xl">
        <div className="hero-grid">
          <div id="about-content" className="hero-copy">
            <p className="hero-kicker" data-reveal>
              <span className="dot" aria-hidden="true" />
              <span>{pLang.role}</span>
            </p>

            <h1 className="hero-title" data-reveal data-reveal-delay="80">
              {heroLines.map((line, i) => (
                <span className="hero-line" key={line}>
                  <span className={i === 1 ? 'dim' : undefined}>{line}</span>
                </span>
              ))}
            </h1>

            <p className="hero-lede" data-reveal data-reveal-delay="160">
              {pLang.tagline}
            </p>

            <div className="hero-actions" data-reveal data-reveal-delay="240">
              {resumeHref && (
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid"
                >
                  {uLang.actions.cv} <ArrowIcon />
                </a>
              )}
              <a href="#case-studies" className="link-quiet">
                {uLang.sections.caseLabel} <ArrowIcon />
              </a>
              <a href={`mailto:${profile.email}`} className="link-quiet">
                {profile.email}
              </a>
            </div>

            <p className="hero-status" data-reveal data-reveal-delay="320">
              {pLang.availability}
            </p>
          </div>

          <div id="about-panel" className="hero-panel" data-reveal>
            <div className="panel-head">
              <span className="panel-title">{panelData.title}</span>
              <span className="panel-status">{panelData.status}</span>
            </div>
            <div className="panel-body">
              {panelData.rows.map((r, i) => (
                <div
                  key={r.key}
                  className="panel-row"
                  data-panel-row
                  style={{ '--row': i } as React.CSSProperties}
                >
                  <span className="panel-key">{r.key}</span>
                  <span className="panel-val">{r.val}</span>
                </div>
              ))}
            </div>
            {panelData.foot && <div className="panel-foot">{panelData.foot}</div>}
          </div>
        </div>

        <div id="impact-list" className="stat-row">
          {impactItems.map((stat, i) => (
            <div key={stat.label} className="stat-cell" data-reveal data-reveal-delay={i * 70}>
              <StatValue value={stat.value} appReady={appReady} />
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="profile-grid">
          <figure className="profile-figure" data-reveal>
            <img
              id="about-photo"
              src={resolveAsset(profile.photo)}
              alt={profile.name}
              width={720}
              height={900}
              decoding="async"
              {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
            />
          </figure>

          <div id="about-bio" className="profile-body">
            <div className="bio-paragraphs" data-reveal>
              {aLang.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div data-reveal data-reveal-delay="60">
              <p className="philosophy">&ldquo;{about.philosophy}&rdquo;</p>
              <p className="philosophy-note">{aLang.philosophyTranslation}</p>
            </div>

            <div className="meta-grid" data-reveal data-reveal-delay="120">
              <div>
                <p className="meta-label">{uLang.sections.education}</p>
                <p className="meta-strong">{aLang.education.institution}</p>
                <p className="meta-line">{aLang.education.degree}</p>
                <p className="meta-sub">
                  {uLang.sections.gpa} {aLang.education.gpa} &middot; {aLang.education.period}
                </p>
              </div>

              <div>
                <p className="meta-label">{uLang.sections.currently}</p>
                <ul className="meta-list">
                  {aLang.currentFocus.map((focus) => (
                    <li key={focus}>{focus}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="meta-label">{uLang.sections.languages}</p>
                {languages.map((item) => (
                  <div key={item.name.en} className="lang-row">
                    <span>{item.name[lang]}</span>
                    <span>{item.level[lang]}</span>
                  </div>
                ))}
                <div className="lang-row lang-row-email">
                  <span>{uLang.actions.copyEmail}</span>
                  <button
                    type="button"
                    onClick={() => copyEmail(profile.email)}
                    className="btn-copy-email link-quiet btn-inline-email"
                  >
                    {profile.email}
                  </button>
                </div>
              </div>
            </div>

            <div className="hero-actions" data-reveal data-reveal-delay="180">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet"
                >
                  {link.label} <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
