/* ============================================================
   PORTFOLIO — SCRIPT UTAMA
   Daftar isi:
   1. Navbar: efek scroll & toggle menu mobile
   2. Smooth scroll untuk tautan internal
   3. Reveal animasi saat scroll (Intersection Observer)
   4. Counter animasi untuk kartu statistik
   5. Efek sentuh pada kartu tautan (mobile)
   6. Tombol "kembali ke atas"
   7. Tahun otomatis di footer
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. NAVBAR: SCROLL & MOBILE TOGGLE ---------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.navbar__links');

  // Tambah background solid pada navbar setelah scroll melewati hero
  const handleNavbarScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // Buka/tutup menu mobile
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  // Tutup menu mobile otomatis saat salah satu tautan diklik
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });

  /* ---------- 2. SMOOTH SCROLL UNTUK TAUTAN INTERNAL ---------- */
  // (CSS scroll-behavior:smooth sudah menangani sebagian besar kasus,
  // tapi kita pastikan juga bekerja di browser yang belum mendukungnya penuh)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- 3. REVEAL ANIMASI SAAT SCROLL ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Beri sedikit delay berurutan agar grid terasa "mengalir"
          const delay = (entry.target.dataset.revealIndex || 0) * 70;
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  // Beri index per-grid supaya animasi muncul bertahap (stagger)
  const grids = document.querySelectorAll('.about__grid, .links__grid, .stats__grid');
  grids.forEach((grid) => {
    Array.from(grid.children).forEach((child, index) => {
      child.dataset.revealIndex = index;
    });
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ---------- 4. COUNTER ANIMASI STATISTIK ---------- */
  const statNumbers = document.querySelectorAll('.stat-card__number');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1400; // ms
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // easeOutExpo untuk kesan angka yang "berhenti tegas", cocok dgn nuansa brutalism
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.round(eased * target);
      el.textContent = current + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  statNumbers.forEach((el) => statObserver.observe(el));

  /* ---------- 5. EFEK SENTUH PADA KARTU TAUTAN (MOBILE) ---------- */
  const linkCards = document.querySelectorAll('.link-card');
  linkCards.forEach((card) => {
    card.addEventListener('touchstart', () => {
      card.classList.add('is-touched');
    }, { passive: true });

    card.addEventListener('touchend', () => {
      // Lepas efek sedikit setelah sentuhan agar terasa seperti "klik fisik"
      setTimeout(() => card.classList.remove('is-touched'), 150);
    });
  });

  /* ---------- 6. TOMBOL KEMBALI KE ATAS ---------- */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 480) {
      backToTop.classList.add('is-visible');
    } else {
      backToTop.classList.remove('is-visible');
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 7. TAHUN OTOMATIS DI FOOTER ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
