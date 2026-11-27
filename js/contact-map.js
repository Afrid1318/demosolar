/**
 * Aadil Solar Energy - Contact Page Interactive Offices Map
 * Displays Registered Office (Nagapattinam), Head Office (Chennai), and Branch Office (Coimbatore).
 */

window.addEventListener('load', () => {
  const mapEl = document.getElementById('offices-map');
  if (!mapEl) return;

  if (typeof window.L === 'undefined') {
    mapEl.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:2rem;text-align:center;color:#27343A;">Interactive map requires internet access to load OpenStreetMap tiles. All office addresses and Google Maps links remain available above.</div>';
    return;
  }

  const offices = [
    {
      id: 'head-office',
      title: 'Corporate Head Office — Chennai',
      address: '8A, 8B, Vardharajapuram, near Kiskindha, Kundrathur Taluk, Kanchipuram District, Chennai – 600132.',
      coords: [12.9968, 80.0955]
    },
    {
      id: 'registered-office',
      title: 'Registered Office — Nagapattinam',
      address: '36A, Main Road, Thittachery, Nagapattinam District – 609703.',
      coords: [10.8580, 79.7860]
    },
    {
      id: 'branch-office',
      title: 'Branch Office — Coimbatore',
      address: 'No. 1103, 11th Floor, Sattava Building, Avinashi Road, Coimbatore.',
      coords: [11.0168, 76.9558]
    }
  ];

  const map = window.L.map('offices-map', { scrollWheelZoom: false }).setView([11.45, 78.6], 7);

  window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);

  const officePin = window.L.divIcon({
    className: 'ase-office-pin',
    html: '<div style="width:20px;height:20px;border-radius:50%;background:#123C32;border:3px solid #D6B36A;box-shadow:0 3px 10px rgba(18,60,50,0.45);"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10]
  });

  const markers = {};
  offices.forEach((office) => {
    const marker = window.L.marker(office.coords, { icon: officePin }).addTo(map);
    marker.bindPopup(`
      <div style="min-width:210px;font-family:Inter,sans-serif;">
        <strong style="display:block;font-size:14px;color:#123C32;margin-bottom:4px;">${office.title}</strong>
        <p style="font-size:12px;color:#52636B;margin:0 0 6px;line-height:1.45;">${office.address}</p>
        <span style="font-size:11px;color:#768891;">Approximate locality pin</span>
      </div>
    `);
    markers[office.id] = marker;
  });

  map.fitBounds(offices.map(o => o.coords), { padding: [45, 45] });
  setTimeout(() => map.invalidateSize(), 250);
  window.addEventListener('resize', () => map.invalidateSize());

  document.querySelectorAll('[data-office-focus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-office-focus');
      const office = offices.find(o => o.id === id);
      const marker = markers[id];
      if (office && marker) {
        mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.setView(office.coords, 12, { animate: true });
        setTimeout(() => marker.openPopup(), 350);
      }
    });
  });
});
