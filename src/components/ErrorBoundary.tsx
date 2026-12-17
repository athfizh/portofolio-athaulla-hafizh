import { Component, type ReactNode } from 'react';
import { portfolioData } from '../data/portfolioData';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isId =
      typeof document !== 'undefined' && document.documentElement.getAttribute('lang') === 'id';
    const { email, social } = portfolioData.profile;

    return (
      <main className="error-fallback" role="alert">
        <p className="eyebrow">{portfolioData.profile.name}</p>
        <h1 className="error-fallback-title">
          {isId
            ? 'Halaman mengalami kendala saat dimuat.'
            : 'Something went wrong while rendering this page.'}
        </h1>
        <p className="error-fallback-copy">
          {isId
            ? 'Silakan muat ulang halaman atau hubungi langsung melalui email dan tautan profil di bawah.'
            : 'Try reloading the page, or reach out directly via email and the profile links below.'}
        </p>
        <div className="error-fallback-actions">
          <button
            type="button"
            className="btn-solid"
            onClick={() => window.location.reload()}
          >
            {isId ? 'Muat Ulang' : 'Reload Page'}
          </button>
          <a href={`mailto:${email}`} className="link-quiet">
            {email}
          </a>
          <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="link-quiet">
            LinkedIn
          </a>
          <a href={social.github} target="_blank" rel="noopener noreferrer" className="link-quiet">
            GitHub
          </a>
        </div>
      </main>
    );
  }
}
