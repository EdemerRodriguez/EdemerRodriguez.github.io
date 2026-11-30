const riceScreens = [
  {
    src: 'assets/images/rice/01-login.jpg',
    title: 'Rice Retail Master — Login',
    caption: 'Login — Secured authentication backed by Supabase Auth'
  },
  {
    src: 'assets/images/rice/02-stock-release.jpg',
    title: 'Rice Retail Master — Stock Release',
    caption: 'Stock Release — Fast sacks (50kg) to kilograms dispensing flow'
  },
  {
    src: 'assets/images/rice/03-delivery-log.jpg',
    title: 'Rice Retail Master — Delivery Log',
    caption: 'Delivery Log — Supplier restock recording with unit toggle'
  },
  {
    src: 'assets/images/rice/04-quick-lookup.jpg',
    title: 'Rice Retail Master — Quick-Check Lookup',
    caption: 'Quick-Check Lookup — Instant variety search with critical stock badges'
  },
  {
    src: 'assets/images/rice/05-live-dashboard.jpg',
    title: 'Rice Retail Master — Live Dashboard',
    caption: 'Live Dashboard — Real-time inventory overview & stock distribution'
  },
  {
    src: 'assets/images/rice/06-low-stock-alerts.jpg',
    title: 'Rice Retail Master — Low-Stock Alerts',
    caption: 'Low-Stock Alerts — Threshold-triggered critical restocking notifications'
  },
  {
    src: 'assets/images/rice/07-movement-history.jpg',
    title: 'Rice Retail Master — Movement History',
    caption: 'Movement History — Chronological daily stock ledger & net summary'
  }
];

const taskScreens = [
  {
    src: 'assets/images/task/01-home.jpg',
    url: '127.0.0.1:5500/index.html#home',
    title: 'Task Management System — Home',
    caption: 'Home Dashboard — Quick navigation & task overview'
  },
  {
    src: 'assets/images/task/02-task-list.jpg',
    url: '127.0.0.1:5500/index.html#task-list',
    title: 'Task Management System — Task List',
    caption: 'Task List — Priority-coded cards with instant Edit & Delete actions'
  },
  {
    src: 'assets/images/task/04-create-task.jpg',
    url: '127.0.0.1:5500/index.html#create-task',
    title: 'Task Management System — Create Task',
    caption: 'Create Task — Validated task entry form connected to POST /api/tasks'
  },
  {
    src: 'assets/images/task/03-update-task.jpg',
    url: '127.0.0.1:5500/index.html#update-task',
    title: 'Task Management System — Update Task',
    caption: 'Update Task — Pre-populated edit form connected to PUT /api/tasks/{id}'
  },
  {
    src: 'assets/images/task/05-swagger-api.jpg',
    url: 'localhost:7289/swagger/index.html',
    title: 'TaskManagerAPI — Swagger OpenAPI Docs',
    caption: 'Swagger UI — ASP.NET Core REST API endpoints & TaskItem schema'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initNavigation();
  initScrollReveal();
  initRiceCarousel();
  initTaskShowcase();
  initCreativeFilters();
  initLightbox();
  initContactActions();
});

function initNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        links.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => spy.observe(section));
}

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function initRiceCarousel() {
  const imgEl = document.getElementById('riceActiveImg');
  const captionEl = document.getElementById('riceCaption');
  const pills = document.querySelectorAll('#riceSwitcher .switch-pill');
  const prevBtn = document.getElementById('ricePrev');
  const nextBtn = document.getElementById('riceNext');
  if (!imgEl || !captionEl) return;

  let current = 4;

  function render(index) {
    current = (index + riceScreens.length) % riceScreens.length;
    const item = riceScreens[current];
    imgEl.src = item.src;
    imgEl.alt = item.title;
    captionEl.textContent = item.caption;
    pills.forEach((pill, i) => pill.classList.toggle('active', i === current));
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => render(Number(pill.dataset.index)));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => render(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => render(current + 1));

  imgEl.addEventListener('click', () => {
    const item = riceScreens[current];
    openImageLightbox(item.src, item.title, item.caption);
  });
}

function initTaskShowcase() {
  const imgEl = document.getElementById('taskActiveImg');
  const urlEl = document.getElementById('taskUrl');
  const captionEl = document.getElementById('taskCaption');
  const pills = document.querySelectorAll('#taskSwitcher .switch-pill');
  if (!imgEl || !captionEl) return;

  let current = 0;

  function render(index) {
    current = index;
    const item = taskScreens[current];
    imgEl.src = item.src;
    imgEl.alt = item.title;
    if (urlEl) urlEl.textContent = item.url;
    captionEl.textContent = item.caption;
    pills.forEach((pill, i) => pill.classList.toggle('active', i === current));
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => render(Number(pill.dataset.index)));
  });

  imgEl.addEventListener('click', () => {
    const item = taskScreens[current];
    openImageLightbox(item.src, item.title, item.caption);
  });
}

function initCreativeFilters() {
  const buttons = document.querySelectorAll('#creativeFilters .filter-btn');
  const cards = document.querySelectorAll('#creativeGrid .work-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });
}

let lightboxEl;
let lightboxMediaEl;
let lightboxTitleEl;
let lightboxDescEl;

function initLightbox() {
  lightboxEl = document.getElementById('lightbox');
  lightboxMediaEl = document.getElementById('lightboxMedia');
  lightboxTitleEl = document.getElementById('lightboxTitle');
  lightboxDescEl = document.getElementById('lightboxDesc');
  const closeBtn = document.getElementById('lightboxClose');
  const backdrop = document.getElementById('lightboxBackdrop');

  if (!lightboxEl) return;

  document.querySelectorAll('[data-lightbox-image]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openImageLightbox(
        trigger.dataset.lightboxImage,
        trigger.dataset.lightboxTitle || '',
        trigger.dataset.lightboxDesc || ''
      );
    });
  });

  document.querySelectorAll('[data-lightbox-video]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openVideoLightbox(
        trigger.dataset.lightboxVideo,
        trigger.dataset.lightboxPoster || '',
        trigger.dataset.lightboxTitle || '',
        trigger.dataset.lightboxDesc || ''
      );
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxEl.classList.contains('open')) {
      closeLightbox();
    }
  });
}

function openImageLightbox(src, title, desc) {
  lightboxMediaEl.innerHTML = '';
  const img = document.createElement('img');
  img.src = src;
  img.alt = title;
  lightboxMediaEl.appendChild(img);

  lightboxTitleEl.textContent = title;
  lightboxDescEl.textContent = desc;
  lightboxEl.classList.add('open');
  lightboxEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function openVideoLightbox(src, poster, title, desc) {
  lightboxMediaEl.innerHTML = '';
  const video = document.createElement('video');
  video.controls = true;
  video.autoplay = true;
  video.playsInline = true;
  if (poster) video.poster = poster;

  const source = document.createElement('source');
  source.src = src;
  source.type = 'video/mp4';
  video.appendChild(source);

  video.addEventListener('error', () => {
    lightboxMediaEl.innerHTML = '';
    if (poster) {
      const img = document.createElement('img');
      img.src = poster;
      img.alt = title;
      lightboxMediaEl.appendChild(img);
    }
    const note = document.createElement('div');
    note.className = 'video-fallback-note';
    note.textContent = `Local video file not yet placed in ${src}. Copy the MP4 file into assets/videos/ (see VIDEO_SETUP.txt) to enable playback.`;
    lightboxMediaEl.appendChild(note);
  }, true);

  lightboxMediaEl.appendChild(video);
  lightboxTitleEl.textContent = title;
  lightboxDescEl.textContent = desc;
  lightboxEl.classList.add('open');
  lightboxEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightboxEl.classList.remove('open');
  lightboxEl.setAttribute('aria-hidden', 'true');
  lightboxMediaEl.innerHTML = '';
  document.body.style.overflow = '';
}

function initContactActions() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = copyBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Email copied to clipboard');
      } catch {
        showToast('rodriguezedemer14@gmail.com');
      }
    });
  }

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}
Email: ${email}

${message}`);
      window.location.href = `mailto:rodriguezedemer14@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client...');
      form.reset();
    });
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2800);
}
