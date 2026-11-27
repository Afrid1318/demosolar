/**
 * Aadil Solar Energy - Projects Portfolio, Interactive Leaflet Map & Filtering
 * Renders all 15 brochure projects from window.ASE_PROJECTS, connects cards to map markers,
 * and filters both cards and map markers by district.
 */

document.addEventListener('DOMContentLoaded', () => {
  const projects = window.ASE_PROJECTS || [];
  const gridEl = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCountEl = document.getElementById('project-visible-count');
  const mapEl = document.getElementById('projects-map');
  const projectDialog = document.getElementById('project-details-dialog');

  if (!gridEl || !projects.length) return;

  const setDialogText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  const openProjectDialog = (project) => {
    if (!projectDialog) return;

    setDialogText('project-dialog-category', project.categoryLabel);
    setDialogText('project-dialog-title', project.name);
    setDialogText('project-dialog-location', project.location);
    setDialogText('project-dialog-description', project.description);
    setDialogText('project-dialog-district', project.districtLabel);
    setDialogText('project-dialog-scope', project.scope);
    setDialogText('project-dialog-capacity', project.capacity);
    setDialogText('project-dialog-coordnote', project.coordNote);

    const image = document.getElementById('project-dialog-image');
    if (image) {
      image.src = project.image;
      image.alt = `${project.name} solar project`;
    }

    const fullPageLink = document.getElementById('project-dialog-full-page');
    if (fullPageLink) {
      fullPageLink.href = `project.html?id=${encodeURIComponent(project.id)}`;
    }

    projectDialog.showModal();
  };

  // Render project cards without photos; each card opens its details dialog.
  gridEl.innerHTML = projects.map((proj) => `
    <article class="project-card" id="card-${proj.id}" data-id="${proj.id}" data-category="${proj.category}" data-district="${proj.district}">
      <button type="button" class="project-card-open" data-project-id="${proj.id}" aria-haspopup="dialog" aria-controls="project-details-dialog">
        <span class="project-body">
          <span class="project-title" role="heading" aria-level="3">${proj.name}</span>
          <span class="project-location">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${proj.location}</span>
          </span>
          <span class="project-desc">${proj.description}</span>
          <span class="project-open-hint">View project details <span aria-hidden="true">&rarr;</span></span>
        </span>
      </button>
      <div class="project-card-actions">
        <button type="button" class="btn btn-outline-navy btn-sm btn-locate-map" data-project-id="${proj.id}">Locate on Map</button>
      </div>
    </article>
  `).join('');

  // Initialize Leaflet Map if library loaded
  let map = null;
  const markersById = {};
  let markerGroup = null;

  if (mapEl && typeof window.L !== 'undefined') {
    map = window.L.map('projects-map', {
      scrollWheelZoom: false
    }).setView([10.65, 78.75], 7);

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);

    markerGroup = window.L.layerGroup().addTo(map);

    const solarMarkerIcon = window.L.divIcon({
      className: 'ase-map-pin',
      html: '<div style="width:18px;height:18px;border-radius:50%;background:#16866A;border:3px solid #D6B36A;box-shadow:0 3px 8px rgba(18,60,50,0.45);"></div>',
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -10]
    });

    projects.forEach((proj) => {
      const marker = window.L.marker(proj.coords, { icon: solarMarkerIcon });
      const popupHtml = `
        <div style="min-width:210px;font-family:Inter,sans-serif;">
          <img src="${proj.image}" alt="${proj.name}" style="width:100%;height:96px;object-fit:cover;border-radius:8px;margin-bottom:8px;">
          <strong style="display:block;font-size:14px;color:#123C32;margin-bottom:2px;">${proj.name}</strong>
          <div style="font-size:12px;color:#16866A;font-weight:700;margin-bottom:4px;">${proj.location}</div>
          <p style="font-size:12px;color:#52636B;margin:0 0 6px;line-height:1.4;">${proj.description}</p>
          <div style="font-size:11px;color:#768891;margin-bottom:8px;">${proj.coordNote}</div>
          <a href="project.html?id=${encodeURIComponent(proj.id)}" style="display:inline-block;padding:6px 12px;border-radius:999px;background:#123C32;color:#FFFFFF;font-size:12px;font-weight:700;text-decoration:none;">View Project &rarr;</a>
        </div>
      `;
      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        document.querySelectorAll('.project-card').forEach(c => c.classList.remove('is-highlighted'));
        const card = document.getElementById(`card-${proj.id}`);
        if (card) card.classList.add('is-highlighted');
      });
      marker.addTo(markerGroup);
      markersById[proj.id] = marker;
    });

    const allBounds = projects.map(p => p.coords);
    if (allBounds.length) {
      map.fitBounds(allBounds, { padding: [36, 36] });
    }
    setTimeout(() => map.invalidateSize(), 250);
    window.addEventListener('resize', () => map.invalidateSize());
  } else if (mapEl) {
    mapEl.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:2rem;text-align:center;color:#27343A;">Interactive map requires internet access to load OpenStreetMap tiles. All 15 project records remain accessible below.</div>';
  }

  // Locate on Map button handler
  gridEl.addEventListener('click', (e) => {
    const locateBtn = e.target.closest('.btn-locate-map');
    if (!locateBtn) {
      const card = e.target.closest('.project-card');
      if (!card) return;

      const project = projects.find((item) => item.id === card.dataset.id);
      if (project) openProjectDialog(project);
      return;
    }

    const projectId = locateBtn.getAttribute('data-project-id');
    const marker = markersById[projectId];
    const proj = projects.find(p => p.id === projectId);

    document.querySelectorAll('.project-card').forEach(c => c.classList.remove('is-highlighted'));
    document.getElementById(`card-${projectId}`)?.classList.add('is-highlighted');

    if (map && marker && proj) {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      map.setView(proj.coords, 12, { animate: true });
      setTimeout(() => marker.openPopup(), 350);
    }
  });

  const closeDialogButton = document.getElementById('project-dialog-close');
  closeDialogButton?.addEventListener('click', () => projectDialog?.close());
  projectDialog?.addEventListener('click', (e) => {
    if (e.target === projectDialog) projectDialog.close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectDialog?.open) {
      e.preventDefault();
      projectDialog.close();
    }
  });

  // District Filtering (updates both cards & map markers)
  const updateVisibleCount = () => {
    const visibleCount = gridEl.querySelectorAll('.project-card:not([hidden])').length;
    if (projectCountEl) {
      projectCountEl.textContent = `Showing ${visibleCount} of ${projects.length} verified project records`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filterValue = btn.getAttribute('data-filter') || 'all';
      const visibleBounds = [];

      projects.forEach((proj) => {
        const card = document.getElementById(`card-${proj.id}`);
        const marker = markersById[proj.id];
        const matches = filterValue === 'all' || proj.category === filterValue || proj.district === filterValue;

        if (card) {
          if (matches) {
            card.removeAttribute('hidden');
            card.style.display = 'flex';
          } else {
            card.setAttribute('hidden', 'true');
            card.style.display = 'none';
          }
        }

        if (map && markerGroup && marker) {
          if (matches) {
            if (!markerGroup.hasLayer(marker)) marker.addTo(markerGroup);
            visibleBounds.push(proj.coords);
          } else if (markerGroup.hasLayer(marker)) {
            markerGroup.removeLayer(marker);
          }
        }
      });

      if (map && visibleBounds.length > 0) {
        if (visibleBounds.length === 1) {
          map.setView(visibleBounds[0], 12);
        } else {
          map.fitBounds(visibleBounds, { padding: [36, 36] });
        }
      }

      updateVisibleCount();
    });
  });

  updateVisibleCount();
});
