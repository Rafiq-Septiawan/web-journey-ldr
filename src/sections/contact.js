import { contactData } from '../data/contact.js';

export function initContact(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = 'fade-up';

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <div class="section-badge">CATATAN & DOA</div>
        <h2 class="section-title">Tinggalkan Pesan Hangat untuk Kita</h2>
        <p class="section-subtitle">Ada doa manis atau kesan yang ingin kamu sampaikan untuk perjalanan Rafiq & Dwi?</p>
      </div>

      <div class="feedback-layout">

        <!-- Left column: Info -->
        <div class="feedback-info">
          <h3 class="feedback-headline">Setiap doa & ucapan<br>sangat berarti.</h3>
          <p class="feedback-body">
            Terima kasih sudah ikut melihat dan mendoakan perjalanan kami. Doa dan pesan baik dari kamu selalu membawa senyuman di antara Tangerang dan Pasaman Barat.
          </p>

          <div class="feedback-email-block">
            <span class="feedback-email-label">
              <svg class="feedback-email-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              Kirim langsung lewat email
            </span>
            <a href="mailto:rafiqseptiawan260904@gmail.com" class="feedback-email-address">
              rafiqseptiawan260904@gmail.com
            </a>
          </div>
        </div>

        <!-- Divider -->
        <div class="feedback-divider"></div>

        <!-- Right column: Form -->
        <div class="feedback-form-col">
          <form class="contact-form" id="contact-form">
            <div class="form-group">
              <label for="contact-name">Nama Kamu</label>
              <input type="text" id="contact-name" class="form-control" placeholder="Tuliskan namamu..." required />
            </div>

            <div class="form-group">
              <label for="contact-email">Email</label>
              <input type="email" id="contact-email" class="form-control" placeholder="nama@email.com" required />
            </div>

            <div class="form-group">
              <label for="contact-message">Pesan & Doa Manis</label>
              <textarea id="contact-message" class="form-control" placeholder="Tuliskan ucapan atau doa baikmu untuk Rafiq & Dwi..." required></textarea>
            </div>

            <div class="form-feedback" id="form-feedback">
              ✓ Terima kasih banyak atas doa dan pesan manisnya! ❤️
            </div>

            <button type="submit" class="btn btn-primary btn-block contact-submit-btn">
              <span>Kirim Pesan Hangat</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </form>
        </div>

      </div>
    </div>
  `;

  const form = container.querySelector('#contact-form');
  const feedback = container.querySelector('#form-feedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (feedback) {
        feedback.style.display = 'block';
        form.reset();
        setTimeout(() => {
          feedback.style.display = 'none';
        }, 4000);
      }
    });
  }
}
