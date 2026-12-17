import { describe, expect, it } from 'vitest';
import { portfolioData } from '../data/portfolioData';
import { resolveAsset } from '../utils/assets';

describe('portfolioData integrity & privacy', () => {
  it('does not expose a personal phone number in profile', () => {
    expect('phone' in portfolioData.profile).toBe(false);
    expect(JSON.stringify(portfolioData.profile)).not.toMatch(/\+62\s*896/);
  });

  it('includes React and TypeScript in technical literacy', () => {
    const tech = portfolioData.capabilities.find((c) => c.key === 'technical');
    expect(tech).toBeDefined();
    expect(tech?.items).toContain('React');
    expect(tech?.items).toContain('TypeScript');
  });

  it('has complete bilingual content across core sections', () => {
    expect(portfolioData.ui.en.nav.length).toBe(portfolioData.ui.id.nav.length);
    expect(portfolioData.impact.en.length).toBe(portfolioData.impact.id.length);

    for (const exp of portfolioData.experiences) {
      expect(exp.en.role).toBeTruthy();
      expect(exp.idLang.role).toBeTruthy();
    }

    for (const cs of portfolioData.caseStudies) {
      expect(cs.en.title).toBeTruthy();
      expect(cs.idLang.title).toBeTruthy();
      expect(cs.en.summary).toBeTruthy();
      expect(cs.idLang.summary).toBeTruthy();
      expect(cs.en.outcomeHighlight).toBeTruthy();
      expect(cs.idLang.outcomeHighlight).toBeTruthy();
      expect(cs.en.approach.length).toBeGreaterThan(0);
      expect(cs.idLang.approach.length).toBeGreaterThan(0);
      expect(cs.en.artifacts.length).toBeGreaterThan(0);
      expect(cs.idLang.artifacts.length).toBeGreaterThan(0);
      expect(cs.diagram).toBeDefined();
      expect(cs.diagram?.nodes.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('orders experiences, case studies, and projects from newest to oldest', () => {
    expect(portfolioData.experiences[0].period.en).toContain('Present');
    expect(portfolioData.experiences[portfolioData.experiences.length - 1].period.en).toBe('Aug 2022 to Jan 2024');

    expect(portfolioData.caseStudies[0].period.en).toContain('Present');
    expect(portfolioData.caseStudies[1].period.en).toBe('Dec 2026');
    expect(portfolioData.caseStudies[portfolioData.caseStudies.length - 1].period.en).toBe('Dec 2025');

    expect(portfolioData.projects[0].title).toBe('Kenali Batikmu');
    expect(portfolioData.projects[0].year).toBe('Dec 2026');
    expect(portfolioData.projects[portfolioData.projects.length - 1].year).toBe('Dec 2025');
  });

  it('uses https for all external profile and certification links', () => {
    expect(portfolioData.profile.social.linkedin).toMatch(/^https:\/\//);
    expect(portfolioData.profile.social.github).toMatch(/^https:\/\//);

    for (const cert of portfolioData.certifications) {
      if (cert.verify) {
        expect(cert.verify).toMatch(/^https:\/\//);
      }
    }

    expect(portfolioData.profile.resumes).toHaveLength(3);
    for (const resume of portfolioData.profile.resumes) {
      expect(resume.url).toMatch(/^https:\/\/drive\.google\.com\/drive\/folders\//);
    }
  });

  it('uses .webp format for all local portfolio images and resolves every asset', () => {
    expect(portfolioData.profile.photo).toMatch(/\.webp$/);
    expect(resolveAsset(portfolioData.profile.photo)).toBeTruthy();

    const galleryItems = [
      ...portfolioData.experiences,
      ...portfolioData.projects,
      ...portfolioData.awards,
    ];

    const seenImageSources = new Set<string>([portfolioData.profile.photo]);
    for (const item of galleryItems) {
      for (const img of item.images ?? []) {
        expect(img.src).toMatch(/\.webp$/);
        expect(seenImageSources.has(img.src)).toBe(false);
        seenImageSources.add(img.src);
        const resolved = resolveAsset(img.src);
        expect(resolved).toBeTruthy();
        expect(resolved).not.toBe(resolveAsset(portfolioData.profile.photo));
      }
    }

    expect(resolveAsset('/src/assets/nonexistent-asset.webp')).toBe('');
    expect(resolveAsset('')).toBe('');
  });

  it('matches impact project count and includes completed Kenali Batikmu repo', () => {
    const enCount = portfolioData.impact.en.find((s) => s.label === 'Projects delivered');
    expect(Number(enCount?.value)).toBe(portfolioData.projects.length);

    const batik = portfolioData.projects.find((p) => p.title === 'Kenali Batikmu');
    expect(batik).toBeDefined();
    expect(batik?.status.en).toBe('Completed');
    expect(batik?.github).toBe('https://github.com/Kenali-Batikmu/Kenali-Batikmu-Mobile');
    expect(portfolioData.inProgress).toHaveLength(0);
  });
});
