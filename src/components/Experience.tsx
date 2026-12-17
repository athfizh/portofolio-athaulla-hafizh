import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { resolveAsset } from '../utils/assets';

export function Experience() {
  const { lang, openLightbox } = useApp();
  const uLang = portfolioData.ui[lang];

  return (
    <section id="experience">
      <div className="container-xl section">
        <div className="section-head" data-reveal>
          <p id="experience-label" className="eyebrow">
            {uLang.sections.experienceLabel}
          </p>
          <h2 id="experience-title" className="section-title">
            {uLang.sections.experienceTitle}
          </h2>
        </div>

        <div id="experience-list" className="exp-list">
          {portfolioData.experiences.map((exp, i) => {
            const data = lang === 'id' ? exp.idLang : exp.en;
            const period = exp.period[lang];
            const category = exp.category[lang];
            const points = data.highlights || [];
            const images = exp.images || [];

            return (
              <div
                key={exp.id}
                className="exp-row"
                data-reveal
                data-reveal-delay={Math.min(i * 40, 160)}
              >
                <div>
                  <p className="exp-cat">{category}</p>
                  <h3 className="exp-role">{data.role}</h3>
                  <p className="exp-org">{data.organization}</p>
                  <p className="exp-period">{period}</p>
                </div>

                <div>
                  <p className="exp-desc">{data.description}</p>

                  {points.length > 0 && (
                    <ul className="exp-points">
                      {points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}

                  {images.length > 0 && (
                    <div className="exp-gallery">
                      {images.map((img) => {
                        const url = resolveAsset(img.src);
                        if (!url) return null;
                        const caption = img.caption[lang] || `${data.role}, ${data.organization}`;
                        return (
                          <button
                            key={img.src}
                            type="button"
                            className="doc-thumb-btn"
                            onClick={() => openLightbox(url, caption)}
                            aria-label={`${uLang.actions.preview}: ${caption}`}
                            title={`${uLang.actions.preview}: ${caption}`}
                          >
                            <img
                              src={url}
                              alt={caption}
                              width={132}
                              height={84}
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
