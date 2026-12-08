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
let currentLayer = 'satellite';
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
      maxZoom: isMobile ? 6.8 : 7.2
    });
  } else {
    // Mode Default: Fokus tetap dari Pasaman Barat ke Tangerang saja
    mapInstance.fitBounds(ROUTE_BOUNDS, {
      paddingTopLeft: isMobile ? [70, 28] : [70, 440],
      paddingBottomRight: isMobile ? [80, 28] : [70, 60],
      animate: animate,
      maxZoom: isMobile ? 6.8 : 7.2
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
  // Interaksi peta (drag/zoom) dinonaktifkan secara default agar scroll halaman di HP/desktop lancar
  mapInstance = L.map(containerId, {
    center: [-3.0, 103.2],
    zoom: isMobile ? 5.8 : 6.85,
    zoomSnap: 0.05,
    zoomDelta: 0.5,
    minZoom: 3,
    maxZoom: 18,
    zoomControl: false,
    attributionControl: false,
    dragging: false,
    doubleClickZoom: false,
    boxZoom: false,
    scrollWheelZoom: false,
    touchZoom: false,
    keyboard: false,
    tap: false,
    tapHold: false,
    maxBounds: [[-18, 90], [15, 145]], // Covers entire Indonesian archipelago & Southeast Asia
    maxBoundsViscosity: 0.7
  });

  // 2. Tile Providers — Ultra-ringan & Estetis
  // Layer 1: OpenStreetMap + CSS dark-invert (100% gratis, tanpa API key, tampilan malam elegan)
  tileLayers.dark = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
    className: 'osm-dark-tile'
  });

  // Layer 2: Google Satellite (Gratis, tanpa API key, resolusi tinggi)
  tileLayers.satellite = L.tileLayer('https://mt{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['0', '1', '2', '3'],
    attribution: '&copy; Google Maps'
  });

  // Layer 3: OpenStreetMap Standard
  tileLayers.street = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  });

  // Default to CartoDB Dark Matter: Jauh lebih ringan, hemat kuota, dan bikin garis glow menyala elegan
  tileLayers.satellite.addTo(mapInstance);
  currentLayer = 'satellite';
  if (mapEl) {
    mapEl.classList.add('satellite-mode');
  }

  // 3. Initial Frame — Focused on Tangerang ↔ Pasaman Barat Route with real card awareness
  requestAnimationFrame(() => {
    fitRouteBounds(false);
  });
  setTimeout(() => {
    fitRouteBounds(false);
  }, 120);

  // 4. Static markers dihapus — moving avatars sudah representasikan lokasi masing-masing

  // 5. Real GPS Route Connection across Indonesia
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

  // 7. Interactive Rendezvous Journey: Rafiq & Dwi Saling Berjalan & Bertemu di Tengah
  const routeLen = FALLBACK_ROAD_ROUTE.length;
  const midIndex = Math.floor(routeLen / 2);
  const rendezvousCoords = FALLBACK_ROAD_ROUTE[midIndex];

  // Moving Avatar: Rafiq (dari Tangerang menuju tengah)
  const movingRafiqIcon = L.divIcon({
    className: 'moving-avatar-marker',
    html: `
      <div class="moving-avatar moving-avatar-cyan" id="moving-rafiq-inner">
        <div class="moving-avatar-pulse"></div>
        <div class="moving-avatar-ring">
          <img src="${rafiqImg}" onerror="this.src='${cleanBase}images/rs.jpg'" alt="Rafiq" class="moving-avatar-img"/>
        </div>
        <div class="moving-avatar-pill">
          <span>Rafiq</span>
        </div>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19]
  });

  // Moving Avatar: Dwi (dari Pasaman Barat menuju tengah)
  const movingDwiIcon = L.divIcon({
    className: 'moving-avatar-marker',
    html: `
      <div class="moving-avatar moving-avatar-pink" id="moving-dwi-inner">
        <div class="moving-avatar-pulse"></div>
        <div class="moving-avatar-ring">
          <img src="${dwiImg}" onerror="this.src='${cleanBase}images/dw.jpg'" alt="Dwi" class="moving-avatar-img"/>
        </div>
        <div class="moving-avatar-pill">
          <span>Dwi</span>
        </div>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19]
  });

  // Rendezvous Celebration Marker (Muncul saat bertemu di tengah)
  const rendezvousIcon = L.divIcon({
    className: 'rendezvous-marker',
    html: `
      <div class="rendezvous-wrapper" id="rendezvous-box">
        <div class="rendezvous-ring-glow"></div>
        <div class="rendezvous-burst-heart">💖</div>
      </div>
    `,
    iconSize: [90, 60],
    iconAnchor: [45, 55]
  });

  const movingRafiqMarker = L.marker(FALLBACK_ROAD_ROUTE[0], { icon: movingRafiqIcon, zIndexOffset: 850 }).addTo(mapInstance);
  const movingDwiMarker = L.marker(FALLBACK_ROAD_ROUTE[routeLen - 1], { icon: movingDwiIcon, zIndexOffset: 850 }).addTo(mapInstance);
  const rendezvousMarker = L.marker(rendezvousCoords, { icon: rendezvousIcon, zIndexOffset: 1000 }).addTo(mapInstance);

  let rafiqIndex = 0;
  let dwiIndex = routeLen - 1;
  let journeyMode = 'approaching'; // 'approaching' | 'meeting' | 'returning' | 'paused'
  let meetingTimer = null;

  // Normalized progress (0 = di rumah, 1 = di titik temu)
  // Rafiq: index 0 → midIndex  (jarak = midIndex steps)
  // Dwi  : index routeLen-1 → midIndex  (jarak = routeLen-1-midIndex steps)
  // Supaya keduanya sampai bersamaan, kita pakai progress 0..1 yang sama,
  // lalu map ke index masing-masing secara proporsional.
  let journeyProgress = 0;
  const dwiTotalSteps = routeLen - 1 - midIndex; // langkah Dwi menuju tengah
  const PROGRESS_STEP = 1 / Math.max(midIndex, dwiTotalSteps); // 1 langkah = 1/max step

  function setRendezvousVisible(show) {
    const box = document.getElementById('rendezvous-box');
    const rafiqInner = document.getElementById('moving-rafiq-inner');
    const dwiInner = document.getElementById('moving-dwi-inner');

    if (box) {
      if (show) box.classList.add('rendezvous-active');
      else box.classList.remove('rendezvous-active');
    }
    if (rafiqInner && dwiInner) {
      if (show) {
        rafiqInner.classList.add('in-rendezvous');
        dwiInner.classList.add('in-rendezvous');
      } else {
        rafiqInner.classList.remove('in-rendezvous');
        dwiInner.classList.remove('in-rendezvous');
      }
    }
  }

  setInterval(() => {
    if (!mapInstance) return;

    if (journeyMode === 'approaching') {
      journeyProgress = Math.min(1, journeyProgress + PROGRESS_STEP);

      // Map progress ke index masing-masing secara proporsional
      rafiqIndex = Math.round(journeyProgress * midIndex);
      dwiIndex = Math.round((routeLen - 1) - journeyProgress * dwiTotalSteps);

      if (journeyProgress >= 1) {
        rafiqIndex = midIndex;
        dwiIndex = midIndex;

        movingRafiqMarker.setLatLng(FALLBACK_ROAD_ROUTE[midIndex]);
        movingDwiMarker.setLatLng(FALLBACK_ROAD_ROUTE[midIndex]);

        journeyMode = 'meeting';
        setRendezvousVisible(true);

        if (meetingTimer) clearTimeout(meetingTimer);
        meetingTimer = setTimeout(() => {
          setRendezvousVisible(false);
          setTimeout(() => {
            journeyMode = 'returning';
          }, 350);
        }, 3600);
      } else {
        const ptR = FALLBACK_ROAD_ROUTE[rafiqIndex];
        const ptD = FALLBACK_ROAD_ROUTE[dwiIndex];
        if (ptR) movingRafiqMarker.setLatLng(ptR);
        if (ptD) movingDwiMarker.setLatLng(ptD);
      }
    } else if (journeyMode === 'returning') {
      journeyProgress = Math.max(0, journeyProgress - PROGRESS_STEP);

      rafiqIndex = Math.round(journeyProgress * midIndex);
      dwiIndex = Math.round((routeLen - 1) - journeyProgress * dwiTotalSteps);

      if (journeyProgress <= 0) {
        rafiqIndex = 0;
        dwiIndex = routeLen - 1;

        movingRafiqMarker.setLatLng(FALLBACK_ROAD_ROUTE[0]);
        movingDwiMarker.setLatLng(FALLBACK_ROAD_ROUTE[routeLen - 1]);

        journeyMode = 'paused';
        setTimeout(() => {
          journeyProgress = 0;
          journeyMode = 'approaching';
        }, 1400);
      } else {
        const ptR = FALLBACK_ROAD_ROUTE[rafiqIndex];
        const ptD = FALLBACK_ROAD_ROUTE[dwiIndex];
        if (ptR) movingRafiqMarker.setLatLng(ptR);
        if (ptD) movingDwiMarker.setLatLng(ptD);
      }
    }
  }, 75);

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
    // Hanya aktif saat user berada di Mode Peta Penuh, agar scroll konten web normal tetap 100% mulus!
    if (!isExploreMode) return;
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

  // Toggle Map Layer (Google Satellite -> OpenStreetMap -> Dark OSM)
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
      mapBgEl.classList.toggle('street-mode', currentLayer === 'street');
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
        map.dragging?.enable();
        map.touchZoom?.enable();
        map.doubleClickZoom?.enable();
        map.scrollWheelZoom?.enable();
        map.boxZoom?.enable();
        map.keyboard?.enable();
      } else {
        map.dragging?.disable();
        map.touchZoom?.disable();
        map.doubleClickZoom?.disable();
        map.scrollWheelZoom?.disable();
        map.boxZoom?.disable();
        map.keyboard?.disable();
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

  let lastViewportWidth = window.innerWidth;
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', () => {
    onScrollOrResize();
    const currentWidth = window.innerWidth;
    if (currentWidth !== lastViewportWidth) {
      lastViewportWidth = currentWidth;
      fitRouteBounds(false);
    }
  }, { passive: true });
  updateHubVisibility();
}
