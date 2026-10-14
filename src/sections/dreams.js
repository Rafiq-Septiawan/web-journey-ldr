import { dreamsData } from '../data/dreams.js';

export function initDreams(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const roadmapItemsHtml = dreamsData
    .map((dream, index) => {
      const alignClass = index % 2 === 0 ? 'dreams-item-left' : 'dreams-item-right';
      return `
        <div class="dreams-item ${alignClass} fade-up">
          <div class="dreams-node">
            <span class="dreams-node-dot"></span>
          </div>
          <div class="dreams-card">
            <h3 class="dreams-card-title">${dream.title}</h3>
            <p class="dreams-card-desc">${dream.description}</p>
          </div>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="dreams-container">
      <div class="dreams-header fade-up">
        <h2 class="dreams-title">Rencana Masa Depan</h2>
        <p class="dreams-subtitle">Beberapa hal yang ingin kami wujudkan, pelan-pelan dan bersama.</p>
      </div>

      <div class="dreams-timeline">
        <div class="dreams-timeline-line"></div>
        ${roadmapItemsHtml}
      </div>

      <div class="dreams-closing fade-up">
        <div class="closing-line"></div>
        <p class="closing-text">
          Entah kapan semuanya akan terwujud,<br>
          yang penting kami masih punya tujuan yang sama.
        </p>
        <div class="closing-line"></div>
      </div>
    </div>
  `;
}


