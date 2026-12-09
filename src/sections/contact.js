import { contactData } from '../data/contact.js';

const TARGET_EMAIL = 'septiawanaja2004@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

export function initContact(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = 'fade-up';

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <div class="section-badge">CATATAN & DOA</div>
        <h2 class="section-title">Tinggalkan Pesan Hangat untuk Kita</h2>
        <p class="section-subtitle">Ada doa manis atau pesan yang pengen kamu sampein buat Rafiq & Dwi?</p>
      </div>

      <div class="feedback-layout">

        <!-- Left column: Info -->
        <div class="feedback-info">
          <h3 class="feedback-headline">Setiap doa & ucapan<br>berarti banget buat kita.</h3>
          <p class="feedback-body">
            Makasih udah ikut ngikutin dan doain cerita kita. Doa dan pesan baik dari kamu selalu bikin seneng di antara Tangerang dan Pasaman Barat.
          </p>

          <div class="feedback-email-block">
            <span class="feedback-email-label">
              <svg class="feedback-email-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              Kirim langsung lewat email
            </span>
            <a href="mailto:${TARGET_EMAIL}" class="feedback-email-address">
              ${TARGET_EMAIL}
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
              <input type="text" id="contact-name" name="name" class="form-control" placeholder="Tulis namamu di sini..." required />
            </div>

            <div class="form-group">
              <label for="contact-email">Email</label>
              <input type="email" id="contact-email" name="email" class="form-control" placeholder="nama@email.com" required />
            </div>

            <div class="form-group">
              <label for="contact-message">Pesan & Doa Manis</label>
              <textarea id="contact-message" name="message" class="form-control" placeholder="Tulis ucapan atau doa baikmu buat Rafiq & Dwi..." required></textarea>
            </div>

            <div class="form-feedback" id="form-feedback">
              ✓ Makasih banyak ya atas doa dan pesan manisnya! ❤️
            </div>

            <button type="submit" class="btn btn-primary btn-block contact-submit-btn" id="contact-submit-btn">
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
  const submitBtn = container.querySelector('#contact-submit-btn');
  const nameInput = container.querySelector('#contact-name');
  const emailInput = container.querySelector('#contact-email');
  const messageInput = container.querySelector('#contact-message');

  const showFeedback = (text, isError = false) => {
    if (!feedback) return;
    feedback.textContent = text;
    feedback.style.display = 'block';
    if (isError) {
      feedback.style.background = 'rgba(239, 68, 68, 0.12)';
      feedback.style.borderColor = 'rgba(239, 68, 68, 0.35)';
      feedback.style.color = '#f87171';
    } else {
      feedback.style.background = '';
      feedback.style.borderColor = '';
      feedback.style.color = '';
    }
  };

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = nameInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const message = messageInput?.value.trim() || '';
      if (!name || !email || !message) return;

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Mengirim pesan...</span>';
      }

      try {
        const res = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Pesan Hangat untuk Rafiq & Dwi dari ${name}`,
            _replyto: email,
            _template: 'table'
          })
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || (data.success !== 'true' && data.success !== true)) {
          throw new Error(data.message || 'Gagal mengirim pesan.');
        }

        showFeedback('✓ Makasih banyak ya atas doa dan pesan manisnya! Pesanmu sudah terkirim ke email kita. ❤️', false);
        form.reset();
        setTimeout(() => {
          if (feedback) feedback.style.display = 'none';
        }, 6000);
      } catch (err) {
        console.error('Contact form submit error:', err);
        showFeedback('Maaf, pengiriman otomatis lagi terkendala. Silakan coba lagi atau klik email di samping ya.', true);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }
}
