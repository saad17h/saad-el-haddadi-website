/* ============================================================
   Saad El Haddadi — Property Consultant
   Site interactions
   ============================================================ */

(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const nav = document.getElementById('site-nav');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header shadow on scroll ---------- */
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  function closeMenu() {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  }

  navToggle.addEventListener('click', () => {
    const willOpen = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', willOpen);
    navToggle.setAttribute('aria-expanded', String(willOpen));
    navToggle.setAttribute('aria-label', willOpen ? 'Close menu' : 'Open menu');
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('is-open')) return;
    if (!nav.contains(event.target) && !navToggle.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      navToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  });

  /* ---------- Reveal on scroll ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Active navigation link ---------- */
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- FAQ: keep one answer open at a time ---------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      document.querySelectorAll('.faq-item').forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- Property enquiry: prefill the contact form ---------- */
  document.querySelectorAll('.property-enquire').forEach((link) => {
    link.addEventListener('click', () => {
      const property = link.dataset.property;
      const message = document.getElementById('message');
      const interest = document.getElementById('interest');
      if (property && message) {
        message.value = "Hi Saad, I'd like to know more about: " + property + '. ';
      }
      if (interest) interest.value = 'Buying';
      closeMenu();
    });
  });

/* ---------- Contact form: send enquiry via Formspree ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    status.textContent = 'Sending your enquiry...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.reset();
        status.textContent = 'Thank you \u2014 your enquiry was sent. I will reply soon.';
      } else {
        status.textContent = 'Sorry, sending failed. Please try WhatsApp or email saadelhaddadi@outlook.com directly.';
      }
    } catch (error) {
      status.textContent = 'Sorry, sending failed. Please try WhatsApp or email saadelhaddadi@outlook.com directly.';
    }
  });

  /* ---------- Contact form: compose an email in the visitor's mail app ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const interest = String(data.get('interest') || '').trim();
    const message = String(data.get('message') || '').trim();

    const subject = 'Website enquiry — ' + interest + ' — ' + name;
    const body = [
      'Hi Saad,',
      '',
      message,
      '',
      '---',
      'Name: ' + name,
      'Email: ' + email,
      phone ? 'Phone / WhatsApp: ' + phone : '',
      'Interested in: ' + interest
    ].filter((line) => line !== '').join('\n');

    window.location.href = 'mailto:saadelhaddadi@outlook.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    status.textContent = 'Your email app should open now. If it did not, email saadelhaddadi@outlook.com directly.';
  });

   /* ---------- Property photo sliders ---------- */
  document.querySelectorAll('.property-image').forEach((box) => {
    const photos = Array.from(box.querySelectorAll('img'));
    if (photos.length < 2) return;

    const track = document.createElement('div');
    track.className = 'slider-track';
    photos.forEach((img) => track.appendChild(img));
    box.insertBefore(track, box.firstChild);

    const prev = document.createElement('button');
    prev.className = 'slider-btn prev';
    prev.type = 'button';
    prev.setAttribute('aria-label', 'Previous photo');
    prev.innerHTML = '&#8249;';

    const next = document.createElement('button');
    next.className = 'slider-btn next';
    next.type = 'button';
    next.setAttribute('aria-label', 'Next photo');
    next.innerHTML = '&#8250;';

    const dots = document.createElement('div');
    dots.className = 'slider-dots';
    photos.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Go to photo ' + (i + 1));
      dot.addEventListener('click', () => goTo(i));
      dots.appendChild(dot);
    });

    const count = document.createElement('span');
    count.className = 'slider-count';

    box.append(prev, next, dots, count);

    let index = 0;
    function goTo(i) {
      index = (i + photos.length) % photos.length;
      track.style.transform = 'translateX(-' + index * 100 + '%)';
      Array.from(dots.children).forEach((dot, d) => dot.classList.toggle('active', d === index));
      count.textContent = (index + 1) + ' / ' + photos.length;
    }
    prev.addEventListener('click', () => goTo(index - 1));
    next.addEventListener('click', () => goTo(index + 1));

    let startX = null;
    box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });

    goTo(0);
  });

 /* ---------- Property description: More / Less ---------- */
  document.querySelectorAll('.property-desc').forEach((desc) => {
    if (desc.textContent.trim().length < 180) return;
    desc.classList.add('is-clamped');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'desc-toggle';
    toggle.textContent = 'More';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      const expanded = desc.classList.toggle('is-clamped') === false;
      toggle.textContent = expanded ? 'Less' : 'More';
      toggle.setAttribute('aria-expanded', String(expanded));
    });
    desc.after(toggle);
  });

  /* ---------- Footer year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
