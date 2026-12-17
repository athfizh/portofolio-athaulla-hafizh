import { Fragment } from 'react';
import type { CaseStudyDiagram, Lang } from '../types/portfolio';

interface CaseDiagramProps {
  diagram: CaseStudyDiagram;
  lang: Lang;
}

export function CaseDiagram({ diagram, lang }: CaseDiagramProps) {
  return (
    <figure className="arch-diagram" aria-label={diagram.label[lang]}>
      <figcaption className="case-block-title">{diagram.label[lang]}</figcaption>
      <div className="arch-flow">
        {diagram.nodes.map((node, i) => (
          <Fragment key={node.title.en}>
            <div className={`arch-node${node.highlight ? ' is-highlight' : ''}`}>
              <p className="arch-node-title">{node.title[lang]}</p>
              <p className="arch-node-detail">{node.detail[lang]}</p>
            </div>
            {i < diagram.nodes.length - 1 && (
              <span className="arch-arrow" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            )}
          </Fragment>
        ))}
      </div>
    </figure>
  );
}
