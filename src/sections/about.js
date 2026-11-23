import { aboutData } from '../data/about.js';

export function initAbout(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = 'fade-up';

  const descriptionHtml = Array.isArray(aboutData.description)
    ? aboutData.description.map(p => `<p>${p}</p>`).join('')
    : `<p>${aboutData.description}</p>`;

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <div class="section-badge">TENTANG PLATFORM</div>
        <h2 class="section-title">${aboutData.title}</h2>
      </div>

      <div class="about-grid">
        <div class="about-text-column corp-card">
          <h3>${aboutData.leftCardTitle || 'Tentang Trove'}</h3>
          <div class="about-text-body">
            ${descriptionHtml}
          </div>
        </div>
      </div>
    </div>
  `;
}
