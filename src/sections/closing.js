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
            Dua insan, dua kota yang berbeda, dipertemukan oleh takdir dan dirajut dengan rasa percaya.
            Dari Tangerang hingga Pasaman Barat, cerita ini akan selalu menemukan jalannya untuk pulang.
          </p>
        </div>

        <div class="footer-col">
          <h5>Kisah & Linimasa</h5>
          <ul class="footer-links">
            <li><a href="#home">Beranda</a></li>
            <li><a href="#about">Tentang Kami</a></li>
            <li><a href="#profile">Profil Pasangan</a></li>
            <li><a href="#journey">Kisah Perjalanan</a></li>
            <li><a href="#timeline">Linimasa & Milestone</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Kenangan & Rasa</h5>
          <ul class="footer-links">
            <li><a href="#gallery">Galeri Momen</a></li>
            <li><a href="#letters">Arsip Obrolan</a></li>
            <li><a href="#playlist">Lagu Perjalanan</a></li>
            <li><a href="#dreams">Mimpi Bersama</a></li>
            <li><a href="#contact">Kirim Pesan</a></li>
          </ul>
        </div>

        <div class="footer-col footer-quote-col">
          <h5>Catatan Rindu</h5>
          <div class="footer-love-card">
            <p class="footer-love-quote">
              "Jarak hanyalah jeda geografis. Setiap kali rindu bersuara, ada hati yang selalu saling menunggu di ujung sana."
            </p>
            <span class="footer-love-sign">— Rafiq & Dwi 💕</span>
          </div>
        </div>
      </div>

      <!-- Bottom Row: Signature -->
      <div class="footer-bottom-bar">
        <p>Dirajut dengan segenap cinta & rasa ❤️ Rafiq & Dwi • 2024–2026</p>
      </div>
    </div>
  `;
}
