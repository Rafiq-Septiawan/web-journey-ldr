import { contactData } from '../data/contact.js';

export function initContact(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = 'fade-up';

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <div class="section-badge">SALURAN MASUKAN</div>
        <h2 class="section-title">${contactData.title}</h2>
        <p class="section-subtitle">${contactData.subtitle}</p>
      </div>

      <div class="feedback-layout">

        <!-- Left column: Info -->
        <div class="feedback-info">
          <h3 class="feedback-headline">Setiap masukan<br>sangat berarti.</h3>
          <p class="feedback-body">
            Trove dibuat dengan banyak cerita dan rencana ke depannya. Masukan dari kamu akan sangat membantu untuk menjadikan Trove lebih baik, nyaman, dan bermakna.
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
              <label for="contact-name">Nama</label>
              <input type="text" id="contact-name" class="form-control" placeholder="Masukkan nama Anda" required />
            </div>

            <div class="form-group">
              <label for="contact-email">Email</label>
              <input type="email" id="contact-email" class="form-control" placeholder="nama@domain.com" required />
            </div>

            <div class="form-group">
              <label for="contact-message">Saran / Masukan</label>
              <textarea id="contact-message" class="form-control" placeholder="Tulis saran, ide, atau masukanmu di sini..." required></textarea>
            </div>

            <div class="form-feedback" id="form-feedback">
              ✓ Masukan berhasil dipersiapkan.
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%;">
              Kirim Masukan
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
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
      feedback.style.display = 'block';
      form.reset();
      setTimeout(() => {
        feedback.style.display = 'none';
      }, 5000);
    });
  }
}
