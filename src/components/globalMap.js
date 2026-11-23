import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FALLBACK_ROAD_ROUTE } from '../data/routeData.js';

// Coordinates
const COORDS = {
  dwi: [0.050536, 99.788774],      // Pasaman Barat, Sumatera Barat
  rafiq: [-6.221298, 106.677317],  // Tangerang, Banten
  centerIndo: [-2.5, 118.0]        // Center of Indonesia
};

let mapInstance = null;
let currentLayer = 'dark';
let tileLayers = {};
let isExploreMode = false;

// Journey Route Bounds (Pasaman Barat ↔ Tangerang)
const ROUTE_BOUNDS = [
  [0.050536, 99.788774],   // Dwi (Pasaman Barat)
  [-6.221298, 106.677317]  // Rafiq (Tangerang)
];

export function fitRouteBounds(animate = false) {
  if (!mapInstance) return;
  const isMobile = window.innerWidth < 768;

  if (isExploreMode) {
    // Mode Peta Penuh: Kartu tertutup, manfaatkan seluruh layar dengan padding rapi
    mapInstance.fitBounds(ROUTE_BOUNDS, {
      paddingTopLeft: isMobile ? [70, 24] : [80, 80],
      paddingBottomRight: isMobile ? [90, 24] : [80, 80],
      animate: animate,
      maxZoom: isMobile ? 6.6 : 7.2
    });
  } else {
    // Mode Default: Ukur kartu hero secara real-time agar Pasaman berada tepat di bawah kartu,
    // Tangerang di atas toolbar, dan kedua marker tidak terpotong di kiri/kanan.
    let topPad = isMobile ? 250 : 70;
    const heroCard = document.getElementById('hero-floating-content');
    if (heroCard && isMobile) {
      const rect = heroCard.getBoundingClientRect();
      if (rect.bottom > 50 && rect.bottom < window.innerHeight * 0.65) {
        topPad = Math.round(rect.bottom + 20);
      }
    }

    mapInstance.fitBounds(ROUTE_BOUNDS, {
      paddingTopLeft: isMobile ? [topPad, 26] : [70, 460],
      paddingBottomRight: isMobile ? [90, 26] : [70, 60],
      animate: animate,
      maxZoom: isMobile ? 6.35 : 7.2
    });
  }
}

export function initGlobalMap(containerId = 'global-map-bg') {
  let mapEl = document.getElementById(containerId);
  if (!mapEl) {
    mapEl = document.createElement('div');
    mapEl.id = containerId;
    mapEl.className = 'global-map-bg';
    document.body.prepend(mapEl);
  }

  // Ensure clean container
  if (mapInstance) {
    try {
      mapInstance.remove();
    } catch (e) {
      console.warn('Map cleanup error:', e);
    }
    mapInstance = null;
  }

  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
  const dwiImg = `${cleanBase}images/dw.jpg`;
  const rafiqImg = `${cleanBase}images/rafiq.jpg`;

  const isMobile = window.innerWidth < 768;

  // 1. Initialize Leaflet Map (Fokus Peta Sumatera & Jawa)
  mapInstance = L.map(containerId, {
    center: [-3.0, 103.2],
    zoom: isMobile ? 6.15 : 6.85,
    zoomSnap: 0.05,
    zoomDelta: 0.5,
    minZoom: 3,
    maxZoom: 18,
    zoomControl: false,
    attributionControl: false,
    dragging: true,
    doubleClickZoom: true,
    boxZoom: false,
    scrollWheelZoom: false, // Prevents interfering with page scroll; enabled in Explore Mode
    touchZoom: true,
    tapHold: false,
    maxBounds: [[-18, 90], [15, 145]], // Covers entire Indonesian archipelago & Southeast Asia
    maxBoundsViscosity: 0.7
  });

  // 2. Tile Providers — 100% Free, NO API Key, NO Watermark
  // Layer 1: Esri World Imagery (Clean, Vibrant Real Satellite with green forests & blue oceans without distracting foreign labels)
  tileLayers.satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18,
    attribution: '&copy; Esri, Earthstar Geographics'
  });

  // Layer 2: OpenStreetMap Standard
  tileLayers.street = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  });

  // Layer 3: Esri World Dark Gray Canvas
  tileLayers.dark = L.layerGroup([
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16
    }),
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16
    })
  ]);

  // Default to Real Vibrant Satellite (Hijau Hutan & Biru Laut 100% Nyata)
  tileLayers.satellite.addTo(mapInstance);
  currentLayer = 'satellite';

  // 3. Initial Frame — Focused on Tangerang ↔ Pasaman Barat Route with real card awareness
  requestAnimationFrame(() => {
    fitRouteBounds(false);
  });
  setTimeout(() => {
    fitRouteBounds(false);
  }, 120);

  // 4. Custom Compact & Elegant Avatar Marker: Dwi (Pasaman Barat)
  const dwiIcon = L.divIcon({
    className: 'custom-avatar-marker dwi-marker',
    html: `
      <div class="map-avatar-container pulse-pink" title="Dwi Mulya Sugih Rahayu — Pasaman Barat">
        <div class="map-avatar-pulse"></div>
        <div class="map-avatar-ring">
          <img src="${dwiImg}" onerror="this.src='${cleanBase}images/dwi.jpg'" alt="Dwi" class="map-avatar-img"/>
        </div>
        <div class="map-marker-tag tag-pink">
          <span class="tag-dot-indicator dot-pink"></span>
          <span class="tag-name">Dwi</span>
          <span class="tag-city">Pasaman</span>
        </div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -22]
  });

  const dwiMarker = L.marker(COORDS.dwi, { icon: dwiIcon }).addTo(mapInstance);
  dwiMarker.bindPopup(`
    <div class="map-popup-card popup-pink">
      <div class="map-popup-header">
        <img src="${dwiImg}" onerror="this.src='${cleanBase}images/dwi.jpg'" alt="Dwi" class="map-popup-avatar"/>
        <div>
          <h4 class="map-popup-name">Dwi Mulya Sugih Rahayu, S.E</h4>
          <span class="map-popup-city">Pasaman Barat, Sumatera Barat</span>
        </div>
      </div>
      <p class="map-popup-desc">"Senang bisa menjalani cerita ini bersama kamu."</p>
      <div class="map-popup-badge">0.0505° N, 99.7888° E</div>
    </div>
  `, { className: 'custom-leaflet-popup' });

  // 5. Custom Compact & Elegant Avatar Marker: Rafiq (Tangerang)
  const rafiqIcon = L.divIcon({
    className: 'custom-avatar-marker rafiq-marker',
    html: `
      <div class="map-avatar-container pulse-cyan" title="Rafiq Septiawan — Tangerang">
        <div class="map-avatar-pulse"></div>
        <div class="map-avatar-ring">
          <img src="${rafiqImg}" onerror="this.src='${cleanBase}images/rs.jpg'" alt="Rafiq" class="map-avatar-img"/>
        </div>
        <div class="map-marker-tag tag-cyan">
          <span class="tag-dot-indicator dot-cyan"></span>
          <span class="tag-name">Rafiq</span>
          <span class="tag-city">Tangerang</span>
        </div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -22]
  });

  const rafiqMarker = L.marker(COORDS.rafiq, { icon: rafiqIcon }).addTo(mapInstance);
  rafiqMarker.bindPopup(`
    <div class="map-popup-card popup-cyan">
      <div class="map-popup-header">
        <img src="${rafiqImg}" onerror="this.src='${cleanBase}images/rs.jpg'" alt="Rafiq" class="map-popup-avatar"/>
        <div>
          <h4 class="map-popup-name">Rafiq Septiawan, S.Kom</h4>
          <span class="map-popup-city">📍 Tangerang, Banten</span>
        </div>
      </div>
      <p class="map-popup-desc">"Terima kasih sudah menjadi bagian penting dari cerita ini."</p>
      <div class="map-popup-badge">-6.2213° S, 106.6773° E</div>
    </div>
  `, { className: 'custom-leaflet-popup' });

  // 6. Real GPS Route Connection across Indonesia
  // Glow background polyline
  L.polyline(FALLBACK_ROAD_ROUTE, {
    color: '#ec4899',
    weight: 7,
    opacity: 0.3,
    lineCap: 'round',
    lineJoin: 'round'
  }).addTo(mapInstance);

  // Animated dashed foreground polyline
  L.polyline(FALLBACK_ROAD_ROUTE, {
    color: '#38bdf8',
    weight: 3,
    opacity: 0.95,
    dashArray: '10, 14',
    className: 'animated-route-line',
    lineCap: 'round',
    lineJoin: 'round'
  }).addTo(mapInstance);

  // 7. Animated Traveling Heart Marker
  const heartIcon = L.divIcon({
    className: 'traveling-heart-marker',
    html: `<div class="traveling-heart-inner">💖</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
  const heartMarker = L.marker(FALLBACK_ROAD_ROUTE[0], { icon: heartIcon }).addTo(mapInstance);

  let routeIndex = 0;
  let routeDirection = 1;
  const routeLen = FALLBACK_ROAD_ROUTE.length;
  setInterval(() => {
    if (!mapInstance) return;
    routeIndex += routeDirection;
    if (routeIndex >= routeLen - 1) {
      routeIndex = routeLen - 1;
      routeDirection = -1;
    } else if (routeIndex <= 0) {
      routeIndex = 0;
      routeDirection = 1;
    }
    const currentPt = FALLBACK_ROAD_ROUTE[routeIndex];
    if (currentPt) {
      heartMarker.setLatLng(currentPt);
    }
  }, 110);

  // 8. Global Background Drag Listener
  setupBackgroundDragInteraction(mapInstance);

  // 9. Floating Map Control Hub ("Jelajah Peta Indonesia")
  createMapControlHub(mapInstance);

  // 10. Subtle Scroll Parallax / Fade for Map Content
  window.addEventListener('scroll', () => {
    if (!mapInstance) return;
    const scrollY = window.scrollY || window.pageYOffset;
    const heroHeight = window.innerHeight;
    const progress = Math.min(1, Math.max(0, scrollY / (heroHeight * 1.5)));

    const readabilityEl = document.querySelector('.global-map-readability');
    if (readabilityEl && !isExploreMode) {
      readabilityEl.style.opacity = (0.2 + progress * 0.45).toFixed(2);
    }
  }, { passive: true });

  return mapInstance;
}

// Global Drag Interaction on website background
function setupBackgroundDragInteraction(map) {
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let hasMoved = false;

  const isInteractiveTarget = (el) => {
    if (!el) return false;
    return !!el.closest('button, a, input, textarea, select, .floating-music-container, .navbar, .lightbox, .map-control-hub, .sj-card, .profile-card, .timeline-item, .gallery-item, .letter-card, .playlist-card, .dream-card, .contact-card, .leaflet-popup, .leaflet-marker-icon, .custom-avatar-marker');
  };

  window.addEventListener('pointerdown', (e) => {
    if (isInteractiveTarget(e.target)) return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    hasMoved = false;
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      hasMoved = true;
      map.panBy([-dx, -dy], { animate: false });
      startX = e.clientX;
      startY = e.clientY;
      document.body.classList.add('map-is-panning');
    }
  }, { passive: true });

  const endDrag = () => {
    isDragging = false;
    document.body.classList.remove('map-is-panning');
  };

  window.addEventListener('pointerup', endDrag, { passive: true });
  window.addEventListener('pointercancel', endDrag, { passive: true });
}

// Floating Map Control Hub
function createMapControlHub(map) {
  // 1. Dedicated Top Explore Banner (Appended directly to body for true viewport fixed positioning)
  const existingBanner = document.getElementById('map-explore-banner');
  if (existingBanner) existingBanner.remove();

  const banner = document.createElement('div');
  banner.id = 'map-explore-banner';
  banner.className = 'map-explore-banner';
  banner.innerHTML = `
    <div class="map-explore-banner-inner">
      <span class="meb-dot">✦</span>
      <span class="meb-text">Mode Peta Penuh</span>
      <button class="meb-close-btn" id="meb-close-btn" title="Tutup mode peta & kembali ke cerita">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
        <span>Tutup</span>
      </button>
    </div>
  `;
  document.body.appendChild(banner);

  // 2. Bottom Map Control Hub (Quick toolbar & zoom buttons)
  const existingHub = document.getElementById('map-control-hub');
  if (existingHub) existingHub.remove();

  const hub = document.createElement('div');
  hub.id = 'map-control-hub';
  hub.className = 'map-control-hub';

  hub.innerHTML = `
    <!-- Quick Navigation & Layer Floating Toolbar -->
    <div class="map-quick-toolbar" id="map-quick-toolbar">
      <button class="map-btn-chip" id="btn-focus-route" title="Fokus Rute Jawa — Sumatera">
        <svg class="chip-icon icon-route" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
          <line x1="4" y1="22" x2="4" y2="15"></line>
        </svg>
        <span class="chip-label chip-full">Rute Cerita</span>
        <span class="chip-label chip-short">Rute</span>
      </button>
      <button class="map-btn-chip" id="btn-focus-dwi" title="Fokus ke Pasaman Barat (Dwi)">
        <svg class="chip-icon icon-pink" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z"></path>
          <circle cx="12" cy="9" r="2.5"></circle>
        </svg>
        <span class="chip-label chip-full">Pasaman Barat</span>
        <span class="chip-label chip-short">Pasaman</span>
      </button>
      <button class="map-btn-chip" id="btn-focus-rafiq" title="Fokus ke Tangerang (Rafiq)">
        <svg class="chip-icon icon-cyan" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z"></path>
          <circle cx="12" cy="9" r="2.5"></circle>
        </svg>
        <span class="chip-label">Tangerang</span>
      </button>
      <button class="map-btn-chip" id="btn-focus-indo" title="Lihat Seluruh Indonesia">
        <svg class="chip-icon icon-indo" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
        <span class="chip-label chip-full">Indonesia</span>
        <span class="chip-label chip-short">Indo</span>
      </button>
      <button class="map-btn-chip map-layer-toggle" id="btn-toggle-layer" title="Ganti Tampilan Peta">
        <svg class="chip-icon icon-layer" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 17 12 22 22 17"></polyline>
          <polyline points="2 12 12 17 22 12"></polyline>
        </svg>
        <span id="layer-label" class="chip-label chip-full">Satelit</span>
        <span id="layer-label-short" class="chip-label chip-short">Satelit</span>
      </button>
    </div>

    <!-- Main Map Action Hub & Zoom Buttons -->
    <div class="map-main-actions">
      <!-- Zoom In / Out Buttons -->
      <div class="map-zoom-buttons">
        <button class="map-circle-btn" id="map-zoom-in" title="Perbesar Peta (+)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
        <button class="map-circle-btn" id="map-zoom-out" title="Perkecil Peta (-)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
      </div>

      <!-- Main Toggle Explore Mode Button -->
      <button class="map-explore-toggle-btn" id="map-explore-toggle-btn" title="Aktifkan mode jelajah bebas">
        <svg class="met-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 3 21 3 21 9"></polyline>
          <polyline points="9 21 3 21 3 15"></polyline>
          <line x1="21" y1="3" x2="14" y2="10"></line>
          <line x1="3" y1="21" x2="10" y2="14"></line>
        </svg>
        <span class="met-text">Jelajah Peta</span>
      </button>
    </div>
  `;

  document.body.appendChild(hub);

  // Setup Hub Event Listeners
  const zoomInBtn = document.getElementById('map-zoom-in');
  const zoomOutBtn = document.getElementById('map-zoom-out');
  const focusRouteBtn = document.getElementById('btn-focus-route');
  const focusDwiBtn = document.getElementById('btn-focus-dwi');
  const focusRafiqBtn = document.getElementById('btn-focus-rafiq');
  const focusIndoBtn = document.getElementById('btn-focus-indo');
  const toggleLayerBtn = document.getElementById('btn-toggle-layer');
  const layerLabel = document.getElementById('layer-label');
  const layerLabelShort = document.getElementById('layer-label-short');
  const exploreToggleBtn = document.getElementById('map-explore-toggle-btn');
  const closeExploreBtn = document.getElementById('meb-close-btn');

  zoomInBtn?.addEventListener('click', () => map.zoomIn());
  zoomOutBtn?.addEventListener('click', () => map.zoomOut());

  focusRouteBtn?.addEventListener('click', () => {
    fitRouteBounds(true);
  });

  focusDwiBtn?.addEventListener('click', () => {
    map.flyTo(COORDS.dwi, 11, { duration: 1.6 });
  });

  focusRafiqBtn?.addEventListener('click', () => {
    map.flyTo(COORDS.rafiq, 11, { duration: 1.6 });
  });

  focusIndoBtn?.addEventListener('click', () => {
    map.fitBounds([[-11.5, 95.0], [6.5, 141.0]], {
      padding: [40, 40],
      duration: 2.0
    });
  });

  // Toggle Map Layer (Satellite Esri -> OpenStreetMap -> Dark Esri)
  const layerOrder = ['satellite', 'street', 'dark'];
  const layerNames = { satellite: 'Satelit', street: 'Peta Detail', dark: 'Mode Gelap' };
  const layerShortNames = { satellite: 'Satelit', street: 'Detail', dark: 'Gelap' };

  toggleLayerBtn?.addEventListener('click', () => {
    const nextIdx = (layerOrder.indexOf(currentLayer) + 1) % layerOrder.length;
    const nextLayer = layerOrder[nextIdx];

    map.removeLayer(tileLayers[currentLayer]);
    tileLayers[nextLayer].addTo(map);
    currentLayer = nextLayer;

    const mapBgEl = document.getElementById('global-map-bg');
    if (mapBgEl) {
      mapBgEl.classList.toggle('satellite-mode', currentLayer === 'satellite');
    }

    if (layerLabel) layerLabel.textContent = layerNames[currentLayer];
    if (layerLabelShort) layerLabelShort.textContent = layerShortNames[currentLayer];
  });

  // Toggle Explore Mode
  function setExploreMode(active) {
    isExploreMode = active;
    document.body.classList.toggle('map-explore-mode', active);
    if (map) {
      if (active) {
        map.scrollWheelZoom.enable();
      } else {
        map.scrollWheelZoom.disable();
      }
      fitRouteBounds(true);
    }
    updateHubVisibility();
  }

  exploreToggleBtn?.addEventListener('click', () => {
    setExploreMode(!isExploreMode);
  });

  closeExploreBtn?.addEventListener('click', () => {
    setExploreMode(false);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isExploreMode) {
      setExploreMode(false);
    }
  });

  // Visibility handler: only display in the Home section, disappear when scrolled down
  function updateHubVisibility() {
    if (isExploreMode) {
      hub.classList.remove('map-hub-hidden');
      return;
    }
    const homeEl = document.getElementById('home');
    if (!homeEl) return;
    const rect = homeEl.getBoundingClientRect();
    // Home is visible while bottom edge is still active in view
    const isInHome = rect.bottom > 120 && rect.top < window.innerHeight;
    hub.classList.toggle('map-hub-hidden', !isInHome);
  }

  let ticking = false;
  const onScrollOrResize = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateHubVisibility();
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', () => {
    onScrollOrResize();
    fitRouteBounds(false);
  }, { passive: true });
  updateHubVisibility();
}
