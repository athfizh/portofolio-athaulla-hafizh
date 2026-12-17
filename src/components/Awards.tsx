import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { resolveAsset } from '../utils/assets';

export function Awards() {
  const { lang, openLightbox } = useApp();
  const uLang = portfolioData.ui[lang];

  return (
    <section id="awards">
      <div className="container-xl section">
        <div className="section-head" data-reveal>
          <p id="awards-label" className="eyebrow">
            {uLang.sections.awardsLabel}
          </p>
          <h2 id="awards-title" className="section-title">
            {uLang.sections.awardsTitle}
          </h2>
        </div>

        <div id="awards-list" className="award-list">
          {portfolioData.awards.map((award, i) => {
            const data = lang === 'id' ? award.idLang : award.en;
            const date = award.date[lang];
            const images = award.images || [];

            return (
              <div
                key={award.event}
                className="award-card"
                data-reveal
                data-reveal-delay={i * 80}
              >
                <span className="award-badge">{award.event}</span>
                <h3 className="award-title">{data.title}</h3>
                <p className="award-meta">
                  {award.issuer} &middot; {date}
                </p>
                <p className="award-desc">{data.description}</p>

                {images.length > 0 && (
                  <div className="exp-gallery">
                    {images.map((img) => {
                      const url = resolveAsset(img.src);
                      if (!url) return null;
                      const caption = img.caption[lang] || `${data.title} (${award.event})`;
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
