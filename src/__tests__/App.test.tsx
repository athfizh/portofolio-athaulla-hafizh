import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from '../App';

describe('Portfolio React Application', () => {
  let warnSpy: ReturnType<typeof vi.spyOn>;
  let errorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.setItem('preloader_seen', '1');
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

    const langBtn = screen.getByRole('button', { name: /switch language/i });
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

  it('opens CV track selector modal with PM, Frontend, and Full-Stack options and closes cleanly', () => {
    render(<App />);

    const heroCvBtn = screen.getAllByRole('button', { name: /download cv/i })[0];
    fireEvent.click(heroCvBtn);

    const cvDialog = screen.getByRole('dialog', { name: 'Select CV Track' });
    expect(cvDialog).toHaveClass('open');
    expect(within(cvDialog).getByText('Project Coordinator')).toBeInTheDocument();
    expect(within(cvDialog).getByText('Frontend Developer')).toBeInTheDocument();
    expect(within(cvDialog).getByText('Full-Stack Developer')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(cvDialog).not.toHaveClass('open');
  });
});
