/* ================================================================
   Aspire Plus — script.js (shared by every page)
   Every feature checks that its elements exist first, so this one
   file is safe to include everywhere.
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Header: shadow once the page is scrolled ---------- */
  const header = document.getElementById('site-header');
  const toTop = document.getElementById('to-top');

  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 700);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toTop) {
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- 2. Mobile nav (off-canvas panel) ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    const setMenu = (open) => {
      navLinks.classList.toggle('open', open);
      navToggle.classList.toggle('open', open);
      overlay.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
    overlay.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });

    // Close the panel when a real link is tapped (not the Services toggle)
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  }

  /* ---------- 3. Services dropdown ---------- */
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownToggle = document.querySelector('.dropdown-toggle');

  if (dropdown && dropdownToggle) {
    const setDropdown = (open) => {
      dropdown.classList.toggle('open', open);
      dropdownToggle.setAttribute('aria-expanded', String(open));
    };

    dropdownToggle.addEventListener('click', (e) => {
      e.preventDefault();
      setDropdown(!dropdown.classList.contains('open'));
    });

    document.addEventListener('click', (e) => { if (!dropdown.contains(e.target)) setDropdown(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { setDropdown(false); }
    });
  }

  /* ---------- 4. Reveal on scroll (once, with a light stagger) ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  if (revealEls.length) {
    // stagger siblings that sit in the same grid/list
    revealEls.forEach((el) => {
      const siblings = Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'));
      const i = siblings.indexOf(el);
      if (i > 0) el.style.setProperty('--d', `${Math.min(i, 5) * 90}ms`);
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ---------- 5. Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 6. Contact form (Netlify Forms) ---------- */
  const form = document.getElementById('contact-form');

  if (form) {
    const submitBtn = document.getElementById('submit-btn');
    const messageEl = document.getElementById('form-message');
    const btnHTML = submitBtn ? submitBtn.innerHTML : '';

    const show = (text, type) => {
      if (!messageEl) return;
      messageEl.textContent = text;
      messageEl.className = 'form-message ' + (type || '');
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const body = new URLSearchParams(new FormData(form)).toString();

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending...'; }
      show('', '');

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
        .then((res) => {
          if (!res.ok) throw new Error('Request failed: ' + res.status);
          show("Thank you, your message is in. We'll get back to you within 24 hours.", 'success');
          form.reset();
        })
        .catch(() => {
          show('Something went wrong sending that. Please try again or email info@aspire-plus.com.', 'error');
        })
        .finally(() => {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = btnHTML; }
        });
    });
  }

  /* ---------- 7. Podcast playlist (data-driven) ----------
     Add an episode by adding one object here. Set `src` to the audio
     file (e.g. 'audio/episode-12.mp3') and the player appears; until
     then the row shows an "Audio coming soon" tag. */
  const playlistTracks = [
    { title: 'Episode 12: Building High-Performing Teams from Day One', src: '' },
    { title: 'Episode 11: The Real Cost of a Bad Hire', src: '' },
    { title: 'Episode 10: Coaching Managers Who Avoid Conflict', src: '' },
    { title: 'Episode 09: What Fresh Graduates Wish They Knew', src: '' },
    { title: 'Episode 08: Pay Structures That Retain Talent', src: '' },
    { title: 'Episode 07: Onboarding Without the Overwhelm', src: '' },
  ];

  const playlist = document.getElementById('playlist-cards');

  if (playlist) {
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    playlist.innerHTML = playlistTracks.map((t, i) => `
      <div class="track-card">
        <span class="track-num">${String(i + 1).padStart(2, '0')}</span>
        <div class="track-info">
          <h4>${esc(t.title)}</h4>
          ${t.src
            ? `<audio controls preload="none" src="${esc(t.src)}"></audio>`
            : '<span class="track-soon">Audio coming soon</span>'}
        </div>
      </div>`).join('');
  }
});
