/* ================================================================
   Aspire Plus — script.js (shared by every page)
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Header shadow and back-to-top */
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
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 2. Mobile navigation */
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

    navToggle.addEventListener('click', () => {
      setMenu(!navLinks.classList.contains('open'));
    });

    overlay.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) setMenu(false);
    });

    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenu(false));
    });
  }

  /* 3. Services dropdown */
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

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) setDropdown(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setDropdown(false);
    });
  }

  /* 4. Reveal elements on scroll */
  const revealEls = Array.from(document.querySelectorAll('.fade-in'));

  if (revealEls.length) {
    revealEls.forEach((el) => {
      const siblings = Array.from(el.parentElement.children)
        .filter((c) => c.classList.contains('reveal'));
      const i = siblings.indexOf(el);

      if (i > 0) {
        el.style.setProperty('--d', `${Math.min(i, 5) * 90}ms`);
      }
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

  /* 5. Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* 6. Contact form */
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

      const hasFile = form.querySelector('input[type="file"]');
      const body = hasFile
        ? new FormData(form)
        : new URLSearchParams(new FormData(form)).toString();

      const headers = hasFile
        ? {}
        : { 'Content-Type': 'application/x-www-form-urlencoded' };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      show('', '');

      fetch('/', { method: 'POST', headers, body })
        .then((res) => {
          if (!res.ok) throw new Error('Request failed: ' + res.status);

          show(
            hasFile
              ? "Thank you, your CV is in. We'll get back to you within 24 hours."
              : "Thank you, your message is in. We'll get back to you within 24 hours.",
            'success'
          );

          form.reset();
        })
        .catch(() => {
          show(
            'Something went wrong sending that. Please try again or email info@aspire-plus.com.',
            'error'
          );
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = btnHTML;
          }
        });
    });
  }

  /* 7. Podcast playlist */
  const playlistTracks = [
    { title: 'Episode 12: Building High-Performing Teams from Day One', src: '' },
    { title: 'Episode 11: The Real Cost of a Bad Hire', src: '' },
    { title: 'Episode 10: Coaching Managers Who Avoid Conflict', src: '' },
    { title: 'Episode 09: What Fresh Graduates Wish They Knew', src: '' },
    { title: 'Episode 08: Pay Structures That Retain Talent', src: '' },
    { title: 'Episode 07: Onboarding Without the Overwhelm', src: '' }
  ];

  const playlist = document.getElementById('playlist-cards');

  if (playlist) {
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[c]));

    playlist.innerHTML = playlistTracks.map((t, i) => `
      <div class="track-card">
        <span class="track-num">${String(i + 1).padStart(2, '0')}</span>
        <div class="track-info">
          <h4>${esc(t.title)}</h4>
          ${t.src
            ? `<audio controls preload="none" src="${esc(t.src)}"></audio>`
            : '<span class="track-soon">Audio coming soon</span>'}
        </div>
      </div>
    `).join('');
  }

  /* 8. CV upload card */
  const cvInput = document.getElementById('cv');
  const dropBox = document.querySelector('.upload-drop');
  const fileRow = document.getElementById('upload-file');
  const fileName = document.getElementById('file-name');
  const fileRemove = document.getElementById('file-remove');

  if (cvInput && dropBox && fileRow) {
    const MAX_MB = 5;
    const okTypes = ['pdf', 'doc', 'docx'];
    const msg = document.getElementById('form-message');

    const showError = (text) => {
      if (!msg) return;
      msg.textContent = text;
      msg.className = 'form-message ' + (text ? 'error' : '');
    };

    const renderFile = () => {
      const file = cvInput.files[0];
      fileRow.hidden = !file;

      if (file) {
        fileName.textContent =
          file.name + ' (' + (file.size / 1024 / 1024).toFixed(2) + ' MB)';
      }
    };

    cvInput.addEventListener('change', () => {
      const file = cvInput.files[0];
      showError('');

      if (file) {
        const ext = file.name.split('.').pop().toLowerCase();

        if (!okTypes.includes(ext)) {
          showError('Please upload a PDF, DOC or DOCX file.');
          cvInput.value = '';
        } else if (file.size > MAX_MB * 1024 * 1024) {
          showError('That file is over ' + MAX_MB + ' MB. Please upload a smaller one.');
          cvInput.value = '';
        }
      }

      renderFile();
    });

    ['dragenter', 'dragover'].forEach((type) => {
      dropBox.addEventListener(type, () => dropBox.classList.add('is-dragging'));
    });

    ['dragleave', 'drop'].forEach((type) => {
      dropBox.addEventListener(type, () => dropBox.classList.remove('is-dragging'));
    });

    if (fileRemove) {
      fileRemove.addEventListener('click', () => {
        cvInput.value = '';
        showError('');
        renderFile();
      });
    }

    if (form) {
      form.addEventListener('reset', () => setTimeout(renderFile, 0));
    }
  }

  /* 9. Hero rotating phrases */
  const heroPhrases = Array.from(
    document.querySelectorAll('#hero-title .phrase')
  );

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (heroPhrases.length > 1 && !reduceMotion) {
    let current = 0;

    setInterval(() => {
      if (document.hidden) return;

      const next = (current + 1) % heroPhrases.length;

      heroPhrases[current].classList.remove('is-active');
      heroPhrases[current].classList.add('is-leaving');

      heroPhrases[next].classList.remove('is-leaving');
      heroPhrases[next].classList.add('is-active');
      heroPhrases[next].removeAttribute('aria-hidden');

      const old = heroPhrases[current];
      old.setAttribute('aria-hidden', 'true');

      setTimeout(() => old.classList.remove('is-leaving'), 800);
      current = next;
    }, 4500);
  }

  /* 10. Client logo wall: scattered scroll illumination */
  const wall = document.getElementById('logo-wall');

  if (wall) {
    const tiles = Array.from(wall.querySelectorAll('.wall-tile'));

    const reduceWallMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const lightOrder = [
      0, 7, 14, 21, 4, 11, 18, 2,
      9, 16, 23, 6, 13, 20, 3, 10,
      17, 22, 5, 12, 19, 1, 8, 15
    ];

    const illuminate = (progress) => {
      const litCount = Math.ceil(progress * tiles.length);
      const litTiles = new Set(lightOrder.slice(0, litCount));

      tiles.forEach((tile, index) => {
        tile.classList.toggle('is-lit', litTiles.has(index));
      });
    };

    if (reduceWallMotion) {
      illuminate(1);
    } else {
      let ticking = false;

      const updateWall = () => {
        const rect = wall.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const totalTravel = viewportHeight + rect.height;
        const travelled = viewportHeight - rect.top;
        const progress = Math.max(0, Math.min(1, travelled / totalTravel));

        illuminate(progress);
        ticking = false;
      };

      const requestUpdate = () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateWall);
        }
      };

      updateWall();
      window.addEventListener('scroll', requestUpdate, { passive: true });
      window.addEventListener('resize', requestUpdate);
    }
  }

});