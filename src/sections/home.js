export function initHome(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = 'hero-section-wrapper';
  container.innerHTML = `
    <!-- Star Compass Rose (Top Right) -->
    <div class="hero-compass-rose" title="Kompas Geografis Indonesia">
      <div class="compass-rose-inner">
        <span class="compass-dir compass-n">N</span>
        <span class="compass-dir compass-e">E</span>
        <span class="compass-dir compass-s">S</span>
        <span class="compass-dir compass-w">W</span>
        <svg width="68" height="68" viewBox="0 0 100 100" class="compass-star-svg">
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(56, 189, 248, 0.35)" stroke-width="1" stroke-dasharray="2 3"/>
          <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255, 255, 255, 0.15)" stroke-width="0.8"/>
          <polygon points="50,50 46,18 50,8" fill="#38bdf8"/>
          <polygon points="50,50 54,18 50,8" fill="rgba(56, 189, 248, 0.45)"/>
          <polygon points="50,50 46,82 50,92" fill="#94a3b8"/>
          <polygon points="50,50 54,82 50,92" fill="rgba(148, 163, 184, 0.35)"/>
          <polygon points="50,50 82,46 92,50" fill="#94a3b8"/>
          <polygon points="50,50 82,54 92,50" fill="rgba(148, 163, 184, 0.35)"/>
          <polygon points="50,50 18,46 8,50" fill="#94a3b8"/>
          <polygon points="50,50 18,54 8,50" fill="rgba(148, 163, 184, 0.35)"/>
          <polygon points="50,50 71,29 78,22" fill="rgba(56, 189, 248, 0.6)"/>
          <polygon points="50,50 29,29 22,22" fill="rgba(56, 189, 248, 0.6)"/>
          <polygon points="50,50 71,71 78,78" fill="rgba(148, 163, 184, 0.3)"/>
          <polygon points="50,50 29,71 22,78" fill="rgba(148, 163, 184, 0.3)"/>
          <circle cx="50" cy="50" r="4.5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.5"/>
        </svg>
      </div>
    </div>

    <!-- Floating Minimalist Hero Content / Glass Card -->
    <div class="hero-floating-content" id="hero-floating-content">

      <!-- Top Card Header: Badge + Mobile Mode Switch -->
      <div class="hero-card-header">
        <div class="hero-minimal-badge">
          <span class="hmb-dot">✦</span>
          <span class="hmb-text">DUA KOTA, SATU CERITA</span>
        </div>
        <button class="hero-card-minimize-btn" id="hero-card-minimize-btn" title="Mode Peta Penuh" aria-label="Buka mode peta penuh">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 3 21 3 21 9"></polyline>
            <polyline points="9 21 3 21 3 15"></polyline>
            <line x1="21" y1="3" x2="14" y2="10"></line>
            <line x1="3" y1="21" x2="10" y2="14"></line>
          </svg>
          <span>Peta Penuh</span>
        </button>
      </div>

      <!-- 2. Judul Utama -->
      <h1 class="hero-minimal-title">
        Trove
      </h1>

      <!-- 3. Deskripsi -->
      <p class="hero-minimal-desc">
        Dari yang awalnya cuma gabut main anon pas mau tidur, eh nggak nyangka malah ketemu kamu. 
        Awalnya cuma ngobrol biasa, tapi lama-lama jadi terbiasa, terus nyaman, sampai akhirnya kamu jadi seseorang yang spesial buat aku. 
      </p>

      <!-- 4. Interactive Call to Actions -->
      <div class="hero-minimal-actions">
        <a href="#timeline" class="hero-cta-btn" id="hero-explore-btn">
          <span>Lihat Cerita Kita</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="cta-arrow">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>

        <button class="hero-cta-btn-secondary" id="hero-map-explore-btn" title="Jelajahi peta">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
            <line x1="8" y1="2" x2="8" y2="18"></line>
            <line x1="16" y1="6" x2="16" y2="22"></line>
          </svg>
          <span>Jelajah Peta</span>
        </button>
      </div>

    </div>
  `;

  // Attach journeyStarted event on Explore button click
  const exploreBtn = container.querySelector('#hero-explore-btn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('journeyStarted'));
    });
  }

  // Trigger Explore Map Mode on secondary button and minimize button
  const toggleMapExplore = (enable) => {
    const toggleBtn = document.getElementById('map-explore-toggle-btn');
    const closeBtn = document.getElementById('meb-close-btn');
    const isCurrentlyExplore = document.body.classList.contains('map-explore-mode');

    if (enable === true && !isCurrentlyExplore) {
      if (toggleBtn) toggleBtn.click();
      else document.body.classList.add('map-explore-mode');
    } else if (enable === false && isCurrentlyExplore) {
      if (closeBtn) closeBtn.click();
      else if (toggleBtn) toggleBtn.click();
      else document.body.classList.remove('map-explore-mode');
    } else {
      if (toggleBtn) toggleBtn.click();
      else document.body.classList.toggle('map-explore-mode');
    }
  };

  const mapExploreBtn = container.querySelector('#hero-map-explore-btn');
  if (mapExploreBtn) {
    mapExploreBtn.addEventListener('click', () => toggleMapExplore(true));
  }

  const minimizeBtn = container.querySelector('#hero-card-minimize-btn');
  if (minimizeBtn) {
    minimizeBtn.addEventListener('click', () => toggleMapExplore(true));
  }
}
