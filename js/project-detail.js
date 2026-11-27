/**
 * Aadil Solar Energy - Individual Project Detail Page & Lightbox Gallery
 * Loads project details dynamically via ?id=<slug> from window.ASE_PROJECTS.
 */

document.addEventListener('DOMContentLoaded', () => {
  const projects = window.ASE_PROJECTS || [];
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');

  const project = projects.find((p) => p.id === projectId) || projects[0];
  if (!project) return;

  const projectTitle = `${project.name} | Aadil Solar Energy Projects`;
  const projectDescription = `${project.name} solar installation in ${project.location}, delivered by Aadil Solar Energy.`;
  const projectUrl = new URL('https://www.aadilsolarenergy.com/project.html');
  projectUrl.searchParams.set('id', project.id);
  const projectImageUrl = new URL(project.image, 'https://www.aadilsolarenergy.com/').href;

  document.title = projectTitle;
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', projectUrl.href);
  document.querySelector('meta[name="description"]')?.setAttribute('content', projectDescription);
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', projectUrl.href);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', projectTitle);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', projectDescription);
  document.querySelector('meta[property="og:image"]')?.setAttribute('content', projectImageUrl);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', projectTitle);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', projectDescription);
  document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', projectImageUrl);

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText('project-breadcrumb-name', project.name);
  setText('project-detail-category', project.categoryLabel);
  setText('project-detail-title', project.name);
  setText('project-detail-location', project.location);
  setText('project-detail-desc', project.description);
  setText('project-spec-district', project.districtLabel);
  setText('project-spec-scope', project.scope);
  setText('project-spec-capacity', project.capacity);
  setText('project-spec-coordnote', project.coordNote);

  const heroImg = document.getElementById('project-banner-img');
  if (heroImg) {
    heroImg.src = project.image;
    heroImg.alt = `${project.name} Solar Installation`;
  }

  const mainPhoto = document.getElementById('project-main-photo');
  if (mainPhoto) {
    mainPhoto.src = project.image;
    mainPhoto.alt = `${project.name} Solar Installation`;
  }

  // Render gallery thumbnails
  const galleryGrid = document.getElementById('project-gallery-grid');
  const gallery = project.gallery || [{ src: project.image, alt: project.name }];

  if (galleryGrid) {
    galleryGrid.innerHTML = gallery.map((item, idx) => `
      <button type="button" class="gallery-thumb" data-gallery-index="${idx}" aria-label="Enlarge image ${idx + 1}: ${item.alt}">
        <img src="${item.src}" alt="${item.alt}" loading="lazy">
      </button>
    `).join('');
  }

  // Lightbox Modal Controls
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  let currentIdx = 0;

  const showImage = (index) => {
    currentIdx = (index + gallery.length) % gallery.length;
    const item = gallery[currentIdx];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = `${item.alt} (${currentIdx + 1} / ${gallery.length})`;
    }
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    showImage(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryGrid?.addEventListener('click', (e) => {
    const thumb = e.target.closest('.gallery-thumb');
    if (!thumb) return;
    const idx = parseInt(thumb.getAttribute('data-gallery-index') || '0', 10);
    openLightbox(idx);
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => showImage(currentIdx - 1));
  nextBtn?.addEventListener('click', () => showImage(currentIdx + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentIdx - 1);
    if (e.key === 'ArrowRight') showImage(currentIdx + 1);
  });

  // Render mini Leaflet map on detail page if available
  const detailMapEl = document.getElementById('project-detail-map');
  if (detailMapEl && typeof window.L !== 'undefined') {
    const dMap = window.L.map('project-detail-map', { scrollWheelZoom: false }).setView(project.coords, 11);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(dMap);
    window.L.marker(project.coords).addTo(dMap)
      .bindPopup(`<strong>${project.name}</strong><br>${project.location}`)
      .openPopup();
    setTimeout(() => dMap.invalidateSize(), 250);
    window.addEventListener('resize', () => dMap.invalidateSize());
  }
});
