const floatSticky = document.getElementById('float-sticky');
const header = document.getElementById('header');
const hero = document.getElementById('products');
const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');

let lastY = window.scrollY;

function updateSticky() {
  const threshold = hero ? hero.offsetHeight * 0.8 : 500;
  const y = window.scrollY;
  const show = y > threshold && y > lastY;

  floatSticky.classList.toggle('show', show);
  header.classList.toggle('shifted', show);
  floatSticky.setAttribute('aria-hidden', show ? 'false' : 'true');
  lastY = y;
}

window.addEventListener('scroll', updateSticky, { passive: true });
window.addEventListener('resize', updateSticky);
updateSticky();

menuBtn?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

const heroTrack = document.getElementById('hero-track');
const heroTrackWrap = document.getElementById('hero-track-wrap');
const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
const heroPrev = document.getElementById('hero-prev');
const heroNext = document.getElementById('hero-next');
const thumbs = Array.from(document.querySelectorAll('.thumb'));
const zoomPanel = document.getElementById('img-zoom');
let heroIndex = 0;

function renderHero() {
  if (!heroTrack || !heroTrackWrap || heroSlides.length === 0) {
    return;
  }

  const width = heroTrackWrap.clientWidth;
  heroTrack.style.transform = `translateX(-${heroIndex * width}px)`;

  heroSlides.forEach((slide, index) => {
    slide.classList.toggle('is-active', index === heroIndex);
  });

  thumbs.forEach((thumb, index) => {
    thumb.classList.toggle('active', index === heroIndex || (heroIndex === 0 && index >= 4));
  });

  const img = heroSlides[heroIndex].querySelector('img');
  zoomPanel.style.backgroundImage = `url(${img.src})`;
  zoomPanel.style.backgroundPosition = '50% 50%';
}

function stepHero(direction) {
  const count = heroSlides.length;
  heroIndex = (heroIndex + direction + count) % count;
  renderHero();
}

heroPrev?.addEventListener('click', () => stepHero(-1));
heroNext?.addEventListener('click', () => stepHero(1));
window.addEventListener('resize', renderHero);

thumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    heroIndex = index % heroSlides.length;
    renderHero();
  });
});

heroSlides.forEach((slide) => {
  const image = slide.querySelector('img');

  image.addEventListener('mouseenter', () => {
    zoomPanel.classList.add('show');
    zoomPanel.style.backgroundImage = `url(${image.src})`;
  });

  image.addEventListener('mousemove', (event) => {
    const rect = image.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    zoomPanel.style.backgroundPosition = `${x}% ${y}%`;
  });

  image.addEventListener('mouseleave', () => {
    zoomPanel.classList.remove('show');
    zoomPanel.style.backgroundPosition = '50% 50%';
  });
});

const appsTrack = document.getElementById('apps-track');
const appsViewport = document.getElementById('apps-viewport');
const appPrev = document.getElementById('app-prev');
const appNext = document.getElementById('app-next');
const appCards = Array.from(document.querySelectorAll('.app-card'));
let appIndex = 0;

function getAppVisibleCount() {
  if (window.innerWidth <= 800) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 4;
}

function renderApps() {
  if (!appsTrack || appCards.length === 0 || !appsViewport) {
    return;
  }

  const visible = getAppVisibleCount();
  const maxIndex = Math.max(0, appCards.length - visible);
  appIndex = Math.min(appIndex, maxIndex);

  const step = appsViewport.clientWidth / visible;
  appsTrack.style.transform = `translateX(-${appIndex * step}px)`;
}

appPrev?.addEventListener('click', () => {
  appIndex = Math.max(0, appIndex - 1);
  renderApps();
});

appNext?.addEventListener('click', () => {
  const visible = getAppVisibleCount();
  const maxIndex = Math.max(0, appCards.length - visible);
  appIndex = Math.min(maxIndex, appIndex + 1);
  renderApps();
});

const processData = {
  'Raw Material': {
    title: 'High-Grade Raw Material Selection',
    copy: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
    points: ['PE100 grade material', 'Optimal molecular weight distribution'],
    image: 'https://images.unsplash.com/photo-1530076886461-ce58ea8abe24?auto=format&fit=crop&w=1100&q=80'
  },
  Extrusion: {
    title: 'Precision Extrusion Control',
    copy: 'Advanced extrusion ensures consistent melt flow and dimensional consistency for every production run.',
    points: ['Closed-loop temperature control', 'Uniform wall thickness profile'],
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1100&q=80'
  },
  Cooling: {
    title: 'Controlled Cooling & Stabilization',
    copy: 'Calibrated cooling baths preserve geometry and mechanical strength as pipes move through the line.',
    points: ['Optimized cooling stages', 'Stress reduction in final product'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=80'
  },
  Sizing: {
    title: 'Accurate Pipe Sizing',
    copy: 'Sizing units hold precise tolerances across diameters to meet global application standards.',
    points: ['High roundness accuracy', 'Tight tolerance compliance'],
    image: 'https://images.unsplash.com/photo-1581092919535-7146ff1a5906?auto=format&fit=crop&w=1100&q=80'
  },
  'Quality Control': {
    title: 'Rigorous Quality Verification',
    copy: 'Every lot is validated through pressure, dimension, and material tests before dispatch.',
    points: ['In-line and end-line testing', 'Traceability documentation'],
    image: 'https://images.unsplash.com/photo-1581092921461-39b9d08a9b4b?auto=format&fit=crop&w=1100&q=80'
  },
  Marking: {
    title: 'Permanent Product Marking',
    copy: 'Clear markings ensure batch traceability, standards compliance, and field identification.',
    points: ['Durable inkjet marking', 'Readable coding format'],
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1100&q=80'
  },
  Cutting: {
    title: 'Precision Length Cutting',
    copy: 'Automated cutting systems deliver exact lengths while maintaining clean and safe edges.',
    points: ['Programmable cut lengths', 'Minimal material waste'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=80'
  },
  Packaging: {
    title: 'Secure Packaging & Dispatch',
    copy: 'Products are packed for safe transit with clear labeling and dispatch records.',
    points: ['Damage-resistant bundling', 'Fast outbound logistics'],
    image: 'https://images.unsplash.com/photo-1551281044-8b6df44b35f4?auto=format&fit=crop&w=1100&q=80'
  }
};

const processTabs = Array.from(document.querySelectorAll('.tab'));
const processTitle = document.getElementById('process-title');
const processCopy = document.getElementById('process-copy');
const processPoints = document.getElementById('process-points');
const processImage = document.getElementById('process-image');

function updateProcess(name) {
  const data = processData[name];
  if (!data) {
    return;
  }

  processTitle.textContent = data.title;
  processCopy.textContent = data.copy;
  processImage.src = data.image;
  processPoints.innerHTML = data.points.map((point) => `<li>${point}</li>`).join('');

  processTabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.tab === name);
  });
}

processTabs.forEach((tab) => {
  tab.addEventListener('click', () => updateProcess(tab.dataset.tab));
});

const miniForm = document.getElementById('mini-form');
miniForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('mini-email');
  if (email.value.trim()) {
    miniForm.reset();
  }
});

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(contactForm);
  const fullName = String(data.get('fullName') || '').trim();
  const company = String(data.get('company') || '').trim();
  const email = String(data.get('email') || '').trim();
  const phone = String(data.get('phone') || '').trim();

  if (!fullName || !company || !email || !phone) {
    formStatus.textContent = 'Please fill all required fields.';
    formStatus.style.color = '#ffb7b7';
    return;
  }

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!validEmail) {
    formStatus.textContent = 'Please enter a valid email address.';
    formStatus.style.color = '#ffb7b7';
    return;
  }

  formStatus.textContent = 'Thanks! Your quote request has been submitted.';
  formStatus.style.color = '#ccf3c6';
  contactForm.reset();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    stepHero(-1);
  }
  if (event.key === 'ArrowRight') {
    stepHero(1);
  }
});

window.addEventListener('resize', () => {
  renderHero();
  renderApps();
});

renderHero();
renderApps();
updateProcess('Raw Material');
