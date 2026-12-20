/* Minimal, dependency-free enhancements. Page remains readable without JavaScript. */
(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const THEME_KEY = 'ashish-portfolio-theme';
  const themeButton = $('#theme-switch');
  let preferredTheme = null;
  try { preferredTheme = localStorage.getItem(THEME_KEY); } catch (_) {}
  const mediaPrefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    themeButton?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton?.setAttribute('title', theme === 'dark' ? 'Use light theme' : 'Use dark theme');
    const color = $('meta[name="theme-color"]');
    if (color) color.setAttribute('content', theme === 'dark' ? '#111f25' : '#f5f5f0');
  };
  setTheme(preferredTheme === 'dark' || preferredTheme === 'light' ? preferredTheme : (mediaPrefersDark ? 'dark' : 'light'));
  themeButton?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
  });

  const menuToggle = $('.menu-toggle');
  const siteNav = $('#site-nav');
  const closeMenu = () => {
    siteNav?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
  };
  menuToggle?.addEventListener('click', () => {
    const open = siteNav?.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(!!open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  $$('#site-nav a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  window.matchMedia?.('(min-width: 801px)').addEventListener?.('change', closeMenu);

  const filterButtons = $$('[data-filter]');
  const projectCards = $$('.project-card');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    projectCards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.category !== selected; });
  }));

  const details = {
    historicnation: {
      label: 'TECHNICAL SEO / PUBLISHING + AUTOMATION',
      title: 'HistoricNation: one project, multiple capabilities',
      summary: 'A biography publishing platform rebuilt from WordPress to a custom PHP-backed system, including SEO automation to support writers and publishing workflows.',
      bullets: [
        'Migrated publishing from WordPress into a custom PHP-backed platform.',
        'Worked on content structure, templates, internal linking and technical SEO considerations.',
        'Used LLMs and APIs for repeatable drafting of page titles, meta descriptions and other SEO-related publishing steps.',
        'Human review is part of the workflow; AI-assisted development and automation do not imply fully autonomous SEO.',
        'See both the publishing-platform and SEO-automation videos for complementary demonstrations of the same project.'
      ]
    },
    repohandoff: {
      label: 'OPEN SOURCE / DEVELOPER PRODUCTIVITY',
      title: 'RepoHandoff: project context, ready to hand over',
      summary: 'An independent, local-first desktop project that packages selected code and notes for manual handoff to an AI coding assistant.',
      bullets: [
        'Scan a local project folder, respect supported ignore rules and review eligible or blocked files.',
        'Suggest relevant files with Smart Selection and measure a rendered package against a token budget.',
        'Optionally include local Git working-tree context; review and export Markdown or JSON without silently truncating the source.',
        'The core is designed to operate offline without an AI API key. Credential detection is heuristic, so exported content still needs review.',
        'Public MIT-licensed source; the documented development candidate still has validation and release work pending.'
      ]
    }
  };
  const videoPreviews = {
    publishing: { title: 'HistoricNation — publishing platform', src: 'assets/videos/publishing-platform.mp4', note: 'The platform and migration work within the HistoricNation project.' },
    automation: { title: 'HistoricNation — SEO automation', src: 'assets/videos/seo-automation.mp4', note: 'AI-assisted SEO workflows are part of the HistoricNation project, not a separate project.' },
    ollarstudios: { title: 'Ollar Studios — design demonstration', src: 'assets/videos/ollar-studios.mp4', note: 'An earlier web design portfolio demonstration.' },
    repohandoff: { title: 'RepoHandoff — project context packaging', src: 'assets/videos/repohandoff-demo.mp4', note: 'A short demonstration of local project selection, Smart Selection, token-budget review and saving a context package.' },
    tindog: { title: 'TinDog — responsive layout demonstration', src: 'assets/videos/tindog.mp4', note: 'An earlier front-end layout demonstration.' }
  };
  const dialog = $('#project-dialog');
  const dialogClose = $('.dialog-close');
  const dialogContent = $('#dialog-content');
  const openDialog = (title, label, summary) => {
    $('#dialog-title').textContent = title;
    $('#dialog-label').textContent = label;
    $('#dialog-description').textContent = summary;
    dialogContent.replaceChildren();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };
  $$('[data-details]').forEach(button => button.addEventListener('click', () => {
    const project = details[button.dataset.details];
    if (!project) return;
    openDialog(project.title, project.label, project.summary);
    const ul = document.createElement('ul');
    for (const bullet of project.bullets) { const li = document.createElement('li'); li.textContent = bullet; ul.append(li); }
    dialogContent.append(ul);
  }));
  $$('[data-video]').forEach(button => button.addEventListener('click', () => {
    const preview = videoPreviews[button.dataset.video];
    if (!preview) return;
    openDialog(preview.title, 'PROJECT VIDEO', preview.note);
    const video = document.createElement('video');
    video.className = 'dialog-media dialog-video';
    video.controls = true;
    video.preload = 'metadata';
    video.playsInline = true;
    video.setAttribute('aria-label', preview.title);
    const source = document.createElement('source');
    source.src = preview.src;
    source.type = 'video/mp4';
    video.append(source);
    const notice = document.createElement('p');
    notice.className = 'media-caption';
    notice.textContent = 'Local MP4 · Plays on demand.';
    video.addEventListener('error', () => {
      notice.textContent = 'Video unavailable. Add ' + preview.src + ' to this project directory, then reload the page.';
    }, true);
    const sourceLink = document.createElement('a');
    sourceLink.className = 'dialog-link';
    sourceLink.href = preview.src;
    sourceLink.textContent = 'Open the MP4 file ↗';
    sourceLink.target = '_blank';
    sourceLink.rel = 'noopener noreferrer';
    dialogContent.append(video, notice, sourceLink);
    video.load();
  }));
  const closeDialog = () => { if (dialog?.open) dialog.close(); else dialog?.removeAttribute('open'); };
  dialogClose?.addEventListener('click', closeDialog);
  dialog?.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
  dialog?.addEventListener('close', () => {
    const video = $('video.dialog-media', dialog);
    if (video) { video.pause(); video.removeAttribute('src'); video.querySelectorAll('source').forEach(source => source.removeAttribute('src')); video.load(); }
    dialogContent.replaceChildren();
  });

  // The footer link always returns to document start, even with a sticky header
  // or global scroll-padding. Its native #top anchor remains the no-JS fallback.
  $('#back-to-top')?.addEventListener('click', event => {
    event.preventDefault();
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  });

  const emailCopy = $('#copy-email');
  const copyMessage = $('#copy-message');
  emailCopy?.addEventListener('click', async () => {
    const email = 'ashish.salunke0123@gmail.com';
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(email);
      else {
        const field = document.createElement('textarea'); field.value = email; field.style.position = 'fixed'; field.style.opacity = '0'; document.body.append(field); field.select();
        if (!document.execCommand('copy')) throw new Error('Copy unsupported');
        field.remove();
      }
      copyMessage.textContent = 'Email address copied.';
    } catch (_) { copyMessage.textContent = 'Copy unavailable here — ' + email; }
  });
})();
