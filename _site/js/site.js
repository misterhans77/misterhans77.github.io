(() => {
  'use strict';

  // Tahun berjalan di footer
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Menu mobile
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const drawer = document.getElementById('nav-drawer');
  if (header && toggle && drawer) {
    const setOpen = (open) => {
      header.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    };
    toggle.addEventListener('click', () => setOpen(!header.classList.contains('is-open')));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 980 && header.classList.contains('is-open')) setOpen(false);
    });
  }

  // Filter halaman Bukti Karya
  const filterBar = document.querySelector('.filter-bar');
  const buktiGrid = document.getElementById('bukti-grid');
  if (filterBar && buktiGrid) {
    const cards = Array.from(buktiGrid.querySelectorAll('.bukti-card'));
    const buttons = Array.from(filterBar.querySelectorAll('.filter-btn'));
    const count = document.getElementById('bukti-count');
    const empty = document.getElementById('bukti-empty');
    const applyFilter = (key) => {
      let shown = 0;
      cards.forEach((card) => {
        const match = key === 'all' || card.dataset.type === key || card.dataset.subject === key;
        card.classList.toggle('is-hidden', !match);
        if (match) { card.classList.add('is-visible'); shown += 1; }
      });
      buttons.forEach((btn) => {
        const active = btn.dataset.filter === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (count) count.textContent = `Menampilkan ${shown} dari ${cards.length} bukti karya`;
      if (empty) empty.hidden = shown !== 0;
    };
    buttons.forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all')));
  }

  // Video arsip: muat iframe YouTube hanya setelah tombol putar diklik
  document.querySelectorAll('.video-player').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.videoId;
      if (!id) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = btn.dataset.videoTitle || 'Video arsip';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      btn.replaceWith(iframe);
    });
  });

  // Reveal saat scroll — konten tetap terlihat bila JS mati atau gerakan dikurangi
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealEls.length && 'IntersectionObserver' in window && !reduceMotion) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealEls.forEach((el) => io.observe(el));
    // Pengaman: jika observer tidak sempat berjalan, tampilkan semua setelah 2,5 detik.
    window.setTimeout(() => revealEls.forEach((el) => el.classList.add('is-visible')), 2500);
  }
})();
