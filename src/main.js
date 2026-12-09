/**
 * Application entry point and module orchestrator.
 */
import './style.css';
import { portfolioData } from './data/portfolioData.js';

// Views
import { renderNavbar, initNavbar, initMobileMenu } from './components/navbar.js';
import { renderAbout } from './components/about.js';
import { renderImpact } from './components/impact.js';
import { renderExperience } from './components/experience.js';
import { renderCaseStudies } from './components/caseStudies.js';
import { renderAwards } from './components/awards.js';
import { renderProjects } from './components/projects.js';
import { renderSkills } from './components/skills.js';
import { renderContact } from './components/contact.js';
import { renderFooter } from './components/footer.js';
import { initLightbox, initGalleryListeners } from './components/lightbox.js';
import { initCommandPalette } from './components/commandPalette.js';
import { initPreloader } from './components/preloader.js';

// Controllers
import { initCopyListeners } from './utils/clipboard.js';
import { initThemeToggle } from './utils/theme.js';
import { initLangToggle, getLang, onLangChange } from './utils/i18n.js';
import { initBackToTop, initScrollProgress, initScrollReveal, refreshReveal } from './utils/scroll.js';
import { initCursor } from './utils/cursor.js';

const META_DESC = {
  en: 'Project coordinator and Informatics Engineering student at Polinema, Chairman of HMTI 2026/2027. Runs delivery for 10 programs across 5 departments and 60+ members, and builds the modules behind them. Open for Project Coordinator and PM internship roles.',
  id: 'Koordinator proyek dan mahasiswa Teknik Informatika Polinema, Ketua Umum HMTI 2026/2027. Menjalankan delivery 10 program kerja di 5 departemen dengan 60+ anggota, sekaligus membangun modulnya. Terbuka untuk posisi Project Coordinator dan magang Manajemen Proyek.',
};

function renderAll(lang = getLang()) {
  const {
    profile, ui, about, panel, languages, impact, experiences,
    caseStudies, awards, projects, inProgress, capabilities, certifications,
  } = portfolioData;

  const navItems = ui[lang]?.nav || ui.en.nav;

  renderNavbar(profile.name, navItems);
  renderAbout({ profile, about, panel, languages, ui, lang });
  renderImpact(impact, ui, lang);
  renderExperience(experiences, ui, lang);
  renderCaseStudies(caseStudies, ui, lang);
  renderProjects(projects, inProgress, ui, lang);
  renderSkills(capabilities, certifications, ui, lang);
  renderAwards(awards, ui, lang);
  renderContact(profile, ui, lang);
  renderFooter(profile, lang);
}

function bootstrap() {
  const { profile } = portfolioData;
  const initialLang = getLang();

  document.documentElement.setAttribute('lang', initialLang);
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = META_DESC[initialLang] || META_DESC.en;

  renderAll(initialLang);

  initPreloader();
  initNavbar();
  initMobileMenu();
  initBackToTop();
  initScrollProgress();
  initLightbox();
  initThemeToggle();
  initLangToggle();
  initCommandPalette(portfolioData);

  initGalleryListeners();
  initCopyListeners(profile.email);

  onLangChange((newLang) => {
    renderAll(newLang);
    document.documentElement.setAttribute('lang', newLang);
    if (metaDesc) metaDesc.content = META_DESC[newLang] || META_DESC.en;
    requestAnimationFrame(refreshReveal);
  });

  requestAnimationFrame(() => {
    initCursor();
    setTimeout(initScrollReveal, 60);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
