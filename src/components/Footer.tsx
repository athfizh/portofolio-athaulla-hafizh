import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

function formatWibTime(): string {
  try {
    const timeString = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(new Date());
    return `${timeString} WIB`;
  } catch {
    return 'WIB';
  }
}

export function Footer() {
  const { lang } = useApp();
  const { profile } = portfolioData;
  const [timeText, setTimeText] = useState<string>(formatWibTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeText(formatWibTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const subtext =
    lang === 'id'
      ? 'Koordinasi Proyek · Frontend & Full-Stack · Polinema'
      : 'Project Coordination · Frontend & Full-Stack · Polinema';

  return (
    <footer className="footer-wrap">
      <div className="container-xl footer-inner">
        <div className="footer-id">
          <p className="footer-name">{profile.name}</p>
          <p id="footer-subtext" className="footer-sub">
            {subtext}
          </p>
        </div>

        <div className="footer-clock">
          <span className="clock-dot" aria-hidden="true" />
          <p id="footer-live-time">{timeText}</p>
        </div>

        <a id="footer-email" className="footer-right" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>
    </footer>
  );
}
