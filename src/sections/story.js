import { storyData } from '../data/story.js';

export function initStory(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = 'fade-up';

  /* -- Chapters -- */
  const chaptersHtml = storyData.chapters.map(ch => `
    <div class="sj-chapter">
      <div class="sj-chapter-accent"></div>
      <div class="sj-chapter-inner">
        <div class="sj-chapter-header">
          <span class="sj-chapter-num">${ch.num}</span>
          <h4 class="sj-chapter-title">${ch.title}</h4>
        </div>
        <p class="sj-chapter-text">${ch.body}</p>
      </div>
    </div>
  `).join('');

  /* -- Full HTML -- */
  container.innerHTML = `
    <div class="container">

      <!-- Section Header -->
      <div class="section-header">
        <div class="section-badge">DOKUMENTASI PERJALANAN</div>
        <h2 class="section-title">${storyData.title}</h2>
        <p class="section-subtitle">${storyData.subtitle}</p>
      </div>

      <!-- Main Premium Card (Ringkasan Perjalanan) -->
      <div class="sj-card">
        <div class="sj-left">
          <div class="sj-left-top">
            <div class="sj-label-row">
              <div class="sj-label-dot"></div>
              <span class="sj-label">Ringkasan Perjalanan</span>
            </div>
            <p class="sj-tagline">Sebuah cerita yang dimulai dari hal sederhana, lalu tumbuh menjadi sesuatu yang berarti.</p>
          </div>
          <div class="sj-divider">
            <div class="sj-divider-line"></div>
            <div class="sj-divider-dot"></div>
            <div class="sj-divider-line sj-divider-line--fade"></div>
          </div>
          <div class="sj-chapters">
            ${chaptersHtml}
          </div>
        </div>
      </div>

    </div>
  `;
}
