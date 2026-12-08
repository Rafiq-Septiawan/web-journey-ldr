export function initClosing(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = 'footer-section';
  container.innerHTML = `
    <div class="footer-inner">
      <!-- Top Grid: Warm Story & Navigation Links -->
      <div class="footer-top-grid footer-romantic-grid">
        <div class="footer-col footer-col-story">
          <div class="footer-brand-lockup">
            <div class="nav-brand-text">
              <span class="nav-brand-name">Trove</span>
              <span class="nav-brand-tag">A Long Distance Journal</span>
            </div>
          </div>
          <p class="footer-story-desc">
            Dua orang dari dua kota berbeda, ketemu nggak sengaja dan jalanin cerita ini dengan rasa percaya. Dari Tangerang sampai Pasaman Barat, cerita ini bakal selalu nemu jalannya buat pulang.
          </p>
        </div>

        <div class="footer-col">
          <h5>Kisah & Linimasa</h5>
          <ul class="footer-links">
            <li><a href="#home">Beranda</a></li>
            <li><a href="#about">Tentang Kita</a></li>
            <li><a href="#profile">Profil Pasangan</a></li>
            <li><a href="#timeline">Linimasa & Milestone</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Kenangan & Rasa</h5>
          <ul class="footer-links">
            <!-- <li><a href="#gallery">Galeri Momen</a></li> -->
            <li><a href="#letters">Arsip Obrolan</a></li>
            <li><a href="#playlist">Lagu Perjalanan</a></li>
            <li><a href="#contact">Kirim Pesan</a></li>
          </ul>
        </div>

        <div class="footer-col footer-quote-col">
          <h5>Catatan Rindu</h5>
          <div class="footer-love-card">
            <p class="footer-love-quote">
              "Jarak cuma soal lokasi aja. Setiap kali rindu, selalu ada hati yang saling nunggu di ujung sana."
            </p>
            <span class="footer-love-sign">Rafiq & Dwi 💕</span>
          </div>
        </div>
      </div>

      <!-- Bottom Row: Signature -->
      <div class="footer-bottom-bar">
        <p>Dibuat dengan penuh cinta ❤️ Rafiq & Dwi • 2024–2026</p>
      </div>
    </div>
  `;
}
