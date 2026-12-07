import { timelineData } from '../data/timeline.js';

export function initTimeline(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const milestoneRowsHtml = timelineData
    .map((item, index) => {
      const milestoneNum = (index + 1).toString().padStart(2, '0');
      const alignClass = index % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right';

      return `
        <div class="timeline-item ${alignClass} fade-up">
          <div class="timeline-node">
            <span class="timeline-node-badge">${milestoneNum}</span>
          </div>
          <div class="timeline-card">
            <div class="timeline-card-header">
              <span class="timeline-card-date">${item.date}</span>
            </div>
            <h3 class="timeline-card-title">${item.title}</h3>
            <p class="timeline-card-desc">${item.description}</p>
          </div>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="timeline-container">
      <div class="timeline-header fade-up">
        <h2 class="timeline-title">Linimasa Perjalanan</h2>
        <p class="timeline-subtitle">Catatan kecil dari awal kenalan sampai cerita kita yang masih lanjut terus.</p>
      </div>

      <div class="timeline-track">
        <div class="timeline-track-line"></div>
        ${milestoneRowsHtml}
      </div>
    </div>
  `;
}


