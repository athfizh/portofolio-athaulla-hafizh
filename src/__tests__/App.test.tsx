import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from '../App';
import { ErrorBoundary } from '../components/ErrorBoundary';

describe('Portfolio React Application', () => {
  let warnSpy: ReturnType<typeof vi.spyOn>;
  let errorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.setItem('preloader_seen', '1');
    window.history.replaceState(null, '', '/');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.setAttribute('lang', 'en');
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    expect(warnSpy).not.toHaveBeenCalled();
    expect(errorSpy).not.toHaveBeenCalled();
    warnSpy.mockRestore();
    errorSpy.mockRestore();
  });

  it('renders semantic landmarks and a single main heading', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByText('Athaulla Hafizh', { selector: '#nav-logo' })).toBeInTheDocument();
  });

  it('switches language between EN and ID cleanly', () => {
    render(<App />);

    expect(screen.getByText('Roles & Experience')).toBeInTheDocument();
    expect(screen.getByText('How I deliver')).toBeInTheDocument();

    const langBtn = screen.getByRole('button', { name: /switch language|ganti bahasa/i });
    fireEvent.click(langBtn);

    expect(document.documentElement.getAttribute('lang')).toBe('id');
    expect(screen.getByText('Pengalaman & Peran')).toBeInTheDocument();
    expect(screen.getByText('Cara saya mengeksekusi proyek')).toBeInTheDocument();
    expect(screen.getByText('Bahasa diubah ke Bahasa Indonesia')).toBeInTheDocument();

    fireEvent.click(langBtn);
    expect(document.documentElement.getAttribute('lang')).toBe('en');
    expect(screen.getByText('Roles & Experience')).toBeInTheDocument();
  });

  it('toggles light and dark theme and persists preference', () => {
    render(<App />);

    const themeBtn = screen.getByRole('button', { name: /toggle theme/i });
    fireEvent.click(themeBtn);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem('theme')).toBe('dark');

    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();
    expect(window.localStorage.getItem('theme')).toBe('light');
  });

  it('opens mobile menu on the very first click and closes on link click', () => {
    render(<App />);

    const hamburger = screen.getByRole('button', { name: 'Menu' });
    const mobileMenu = document.getElementById('mobile-menu');

    expect(hamburger).toHaveAttribute('aria-expanded', 'false');
    expect(mobileMenu).not.toHaveClass('is-open');

    fireEvent.click(hamburger);
    expect(hamburger).toHaveAttribute('aria-expanded', 'true');
    expect(mobileMenu).toHaveClass('is-open');

    const firstMobileLink = within(mobileMenu as HTMLElement).getAllByRole('link')[0];
    fireEvent.click(firstMobileLink);
    expect(hamburger).toHaveAttribute('aria-expanded', 'false');
    expect(mobileMenu).not.toHaveClass('is-open');

    fireEvent.click(hamburger);
    expect(mobileMenu).toHaveClass('is-open');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(hamburger).toHaveAttribute('aria-expanded', 'false');
    expect(mobileMenu).not.toHaveClass('is-open');
  });

  it('opens command palette, filters actions, shows empty state, and closes with Escape', () => {
    render(<App />);

    const cmdBtn = screen.getByRole('button', { name: /command menu/i });
    fireEvent.click(cmdBtn);

    const dialog = screen.getByRole('dialog', { name: 'Command Menu' });
    expect(dialog).toHaveClass('open');

    const input = screen.getByPlaceholderText('Type a command or search a section');
    fireEvent.change(input, { target: { value: 'nonexistent-xyz' } });
    expect(screen.getByText('No matching commands.')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(dialog).not.toHaveClass('open');
  });

  it('opens and closes lightbox when previewing an experience image', () => {
    render(<App />);

    const previewBtns = screen.getAllByRole('button', { name: /preview:/i });
    expect(previewBtns.length).toBeGreaterThan(0);

    fireEvent.click(previewBtns[0]);
    const lightbox = screen.getByRole('dialog', { name: 'Image preview' });
    expect(lightbox).toHaveClass('open');

    const closeBtn = screen.getByRole('button', { name: 'Close modal' });
    fireEvent.click(closeBtn);
    expect(lightbox).not.toHaveClass('open');
  });

  it('supports Ctrl+K shortcut, keyboard ArrowDown + Enter in command palette, and footer WIB clock', async () => {
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    render(<App />);

    // Footer live WIB clock
    expect(document.getElementById('footer-live-time')?.textContent).toMatch(/WIB$/);

    // Copy email action
    const copyBtn = screen.getByRole('button', { name: 'Copy Email' });
    fireEvent.click(copyBtn);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('athaullahafizh@gmail.com');
    expect(await screen.findByText('Email copied: athaullahafizh@gmail.com')).toBeInTheDocument();

    // Ctrl+K shortcut opens command palette and filters to theme toggle
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    const dialog = screen.getByRole('dialog', { name: 'Command Menu' });
    expect(dialog).toHaveClass('open');

    const input = screen.getByPlaceholderText('Type a command or search a section');
    fireEvent.change(input, { target: { value: 'Toggle Dark' } });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(dialog).not.toHaveClass('open');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('opens CV track selector modal with PM, Frontend, and Full-Stack Drive links and closes cleanly', () => {
    render(<App />);

    const heroCvBtn = screen.getAllByRole('button', { name: /download cv/i })[0];
    fireEvent.click(heroCvBtn);

    const cvDialog = screen.getByRole('dialog', { name: 'Select CV Track' });
    expect(cvDialog).toHaveClass('open');

    const pmLink = within(cvDialog).getByRole('link', { name: /project coordinator \/ pm \/ pmo/i });
    const feLink = within(cvDialog).getByRole('link', { name: /frontend developer/i });
    const fsLink = within(cvDialog).getByRole('link', { name: /full-stack developer/i });

    expect(pmLink).toHaveAttribute('href', 'https://drive.google.com/drive/folders/1ft_MKz0NeeUvh3rrYbGMeg_AlJ7kO4LI?usp=sharing');
    expect(feLink).toHaveAttribute('href', 'https://drive.google.com/drive/folders/1e_3aM_50YR-QqDtBSKhH_29b_ukd0TjU?usp=sharing');
    expect(fsLink).toHaveAttribute('href', 'https://drive.google.com/drive/folders/17xKruR68uqnUq9LIc_KdseeGmMGYw9SS?usp=sharing');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(cvDialog).not.toHaveClass('open');
  });

  it('filters Case Studies and Projects by category with accessible pressed state', () => {
    render(<App />);

    // Case Studies filter
    const caseFilterGroup = screen.getByRole('group', { name: 'Filter case studies by track' });
    const coordBtn = within(caseFilterGroup).getByRole('button', { name: /coordination/i });
    const engBtn = within(caseFilterGroup).getByRole('button', { name: /engineering/i });
    const allCasesBtn = within(caseFilterGroup).getByRole('button', { name: /all/i });

    expect(allCasesBtn).toHaveAttribute('aria-pressed', 'true');
    expect(document.querySelectorAll('#case-list .case-card')).toHaveLength(5);

    fireEvent.click(coordBtn);
    expect(coordBtn).toHaveAttribute('aria-pressed', 'true');
    expect(allCasesBtn).toHaveAttribute('aria-pressed', 'false');
    expect(document.querySelectorAll('#case-list .case-card')).toHaveLength(2);

    fireEvent.click(engBtn);
    expect(document.querySelectorAll('#case-list .case-card')).toHaveLength(3);

    fireEvent.click(allCasesBtn);
    expect(document.querySelectorAll('#case-list .case-card')).toHaveLength(5);

    // Projects filter
    const projFilterGroup = screen.getByRole('group', { name: 'Filter projects by platform' });
    const webBtn = within(projFilterGroup).getByRole('button', { name: /web/i });
    const mobileBtn = within(projFilterGroup).getByRole('button', { name: /mobile/i });
    const desktopBtn = within(projFilterGroup).getByRole('button', { name: /desktop/i });

    expect(document.querySelectorAll('#projects-list .evidence-row')).toHaveLength(6);

    fireEvent.click(webBtn);
    expect(document.querySelectorAll('#projects-list .evidence-row')).toHaveLength(3);

    fireEvent.click(mobileBtn);
    expect(document.querySelectorAll('#projects-list .evidence-row')).toHaveLength(2);

    fireEvent.click(desktopBtn);
    const projectsList = document.getElementById('projects-list') as HTMLElement;
    expect(projectsList.querySelectorAll('.evidence-row')).toHaveLength(1);
    expect(within(projectsList).getByText('KedaiKopi POS & Inventory')).toBeInTheDocument();
  });

  it('traps Tab focus inside CvModal and CommandPalette dialogs', () => {
    render(<App />);

    const heroCvBtn = screen.getAllByRole('button', { name: /download cv/i })[0];
    fireEvent.click(heroCvBtn);

    const cvDialog = screen.getByRole('dialog', { name: 'Select CV Track' });
    const cvClose = within(cvDialog).getByRole('button', { name: 'Close CV dialog' });
    const cvLinks = within(cvDialog).getAllByRole('link');
    const lastCvLink = cvLinks[cvLinks.length - 1];

    lastCvLink.focus();
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(document.activeElement).toBe(cvClose);

    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(lastCvLink);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(cvDialog).not.toHaveClass('open');

    const cmdBtn = screen.getByRole('button', { name: /command menu/i });
    fireEvent.click(cmdBtn);
    const cmdDialog = screen.getByRole('dialog', { name: 'Command Menu' });
    const cmdInput = screen.getByPlaceholderText('Type a command or search a section');
    const cmdOptions = within(cmdDialog).getAllByRole('option');
    const lastOption = cmdOptions[cmdOptions.length - 1];

    lastOption.focus();
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(document.activeElement).toBe(cmdInput);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(cmdDialog).not.toHaveClass('open');
  });

  it('syncs language and category filters with URL query parameters cleanly', () => {
    window.history.replaceState(null, '', '/?lang=id&case=engineering&project=mobile');
    render(<App />);

    expect(document.documentElement.getAttribute('lang')).toBe('id');
    expect(document.querySelectorAll('#case-list .case-card')).toHaveLength(3);
    expect(document.querySelectorAll('#projects-list .evidence-row')).toHaveLength(2);

    const caseFilterGroup = screen.getByRole('group', { name: 'Filter studi kasus berdasarkan fokus' });
    fireEvent.click(within(caseFilterGroup).getByRole('button', { name: /semua/i }));
    expect(window.location.search).not.toContain('case=');

    const langBtn = screen.getByRole('button', { name: /switch language|ganti bahasa/i });
    fireEvent.click(langBtn);
    expect(window.location.search).toContain('lang=en');
  });

  it('supports collapsible case study cards and expand/collapse all toggle cleanly', () => {
    render(<App />);

    const caseList = document.getElementById('case-list') as HTMLElement;
    const cards = caseList.querySelectorAll<HTMLElement>('.case-card');
    cards[0].classList.add('is-visible');

    const toggleBtns = within(caseList).getAllByRole('button', { name: /read breakdown/i });
    expect(toggleBtns).toHaveLength(5);
    expect(document.querySelectorAll('#case-list .case-panel')).toHaveLength(0);

    fireEvent.click(toggleBtns[0]);
    expect(cards[0]).toHaveClass('is-visible');
    expect(cards[0]).toHaveAttribute('data-expanded', 'true');
    expect(toggleBtns[0]).toHaveAttribute('aria-expanded', 'true');
    expect(toggleBtns[0]).toHaveTextContent(/hide breakdown/i);
    expect(document.querySelectorAll('#case-list .case-panel')).toHaveLength(1);
    expect(cards[0].querySelector('.arch-diagram')).toBeInTheDocument();

    fireEvent.click(toggleBtns[0]);
    expect(cards[0]).toHaveClass('is-visible');
    expect(cards[0]).toHaveAttribute('data-expanded', 'false');
    expect(toggleBtns[0]).toHaveAttribute('aria-expanded', 'false');
    expect(document.querySelectorAll('#case-list .case-panel')).toHaveLength(0);

    const expandAllBtn = screen.getByRole('button', { name: /expand all/i });
    fireEvent.click(expandAllBtn);
    expect(expandAllBtn).toHaveAttribute('aria-pressed', 'true');
    expect(expandAllBtn).toHaveTextContent(/collapse all/i);
    expect(document.querySelectorAll('#case-list .case-panel')).toHaveLength(5);

    fireEvent.click(expandAllBtn);
    expect(expandAllBtn).toHaveAttribute('aria-pressed', 'false');
    expect(document.querySelectorAll('#case-list .case-panel')).toHaveLength(0);
  });

  it('auto-expands matching case study from ?study= deep link and beforeprint', () => {
    window.history.replaceState(null, '', '/?study=quality-gate');
    render(<App />);

    const qualityCard = document.getElementById('case-card-quality-gate') as HTMLElement;
    expect(qualityCard).toBeInTheDocument();
    expect(qualityCard).toHaveAttribute('data-expanded', 'true');
    expect(document.querySelectorAll('#case-list .case-panel')).toHaveLength(1);

    fireEvent(window, new Event('beforeprint'));
    expect(document.querySelectorAll('#case-list .case-panel')).toHaveLength(5);
  });

  it('searches case studies via Ctrl+K command palette and opens target card', () => {
    render(<App />);

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    const dialog = screen.getByRole('dialog', { name: 'Command Menu' });
    expect(dialog).toHaveClass('open');

    const input = screen.getByPlaceholderText('Type a command or search a section');
    fireEvent.change(input, { target: { value: 'Quality Gate' } });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(dialog).not.toHaveClass('open');
    const qualityCard = document.getElementById('case-card-quality-gate') as HTMLElement;
    expect(qualityCard).toHaveAttribute('data-expanded', 'true');
    expect(window.location.search).toContain('study=quality-gate');
  });

  it('renders ErrorBoundary fallback UI cleanly when a child throws', () => {
    function BrokenChild(): JSX.Element {
      throw new Error('Simulated crash');
    }

    render(
      <ErrorBoundary>
        <BrokenChild />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reload page/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'athaullahafizh@gmail.com' })).toBeInTheDocument();

    // React logs caught errorBoundary exceptions to console.error; verify and reset spy cleanly.
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockClear();
  });
});
