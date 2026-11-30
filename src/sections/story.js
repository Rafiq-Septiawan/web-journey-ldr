import { storyData } from '../data/story.js';

/* -- SVG Icons -- */
const ICONS = {
  chat:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.66 3.36a2 2 0 0 1 1.83-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  video: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
  heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
};

const ICON_COLORS = {
  chat:  { bg: 'rgba(56,189,248,0.12)',  border: 'rgba(56,189,248,0.28)',  color: '#38bdf8', glow: 'rgba(56,189,248,0.35)'  },
  phone: { bg: 'rgba(99,102,241,0.12)',  border: 'rgba(99,102,241,0.28)',  color: '#818cf8', glow: 'rgba(99,102,241,0.35)'  },
  video: { bg: 'rgba(34,211,238,0.12)',  border: 'rgba(34,211,238,0.28)',  color: '#22d3ee', glow: 'rgba(34,211,238,0.35)'  },
  heart: { bg: 'rgba(236,72,153,0.12)',  border: 'rgba(236,72,153,0.28)',  color: '#f472b6', glow: 'rgba(236,72,153,0.35)'  },
};

/* -- Animated chat bubbles data -- */
const CHAT_BUBBLES = [
  { from: 'rafiq', text: 'Hei, lagi ngapain? ??',           delay: 0    },
  { from: 'dwi',   text: 'Lagi santai aja, kamu?',           delay: 1300 },
  { from: 'rafiq', text: 'Sama hehe. Boleh kenalan? ??',     delay: 2600 },
  { from: 'dwi',   text: 'Boleh dong~',                      delay: 3700 },
  { from: 'rafiq', text: 'Aku Rafiq, dari Tangerang',     delay: 4900 },
  { from: 'dwi',   text: 'Dwi, Pasaman Barat',            delay: 6100 },
];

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

  /* -- Micro-cards -- */
  const microCardsHtml = storyData.microcards.map(card => {
    const c = ICON_COLORS[card.icon];
    return `
      <div class="sj-microcard" style="--mc-bg:${c.bg};--mc-border:${c.border};--mc-color:${c.color};--mc-glow:${c.glow};">
        <div class="sj-microcard-icon">${ICONS[card.icon]}</div>
        <div class="sj-microcard-text">
          <span class="sj-microcard-title">${card.title}</span>
          <span class="sj-microcard-desc">${card.desc}</span>
        </div>
      </div>
    `;
  }).join('');

  /* -- Chat bubbles HTML -- */
  const bubblesHtml = CHAT_BUBBLES.map((b, i) => `
    <div class="sj-bubble sj-bubble--${b.from}" data-delay="${b.delay}">
      <div class="sj-bubble-avatar">${b.from === 'rafiq' ? 'R' : 'D'}</div>
      <div class="sj-bubble-body">
        <span class="sj-bubble-name">${b.from === 'rafiq' ? 'Rafiq' : 'Dwi'}</span>
        <div class="sj-bubble-text">${b.text}</div>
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

      <!-- Main Premium Card -->
      <div class="sj-card">

        <!-- LEFT: Narrative -->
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

        <!-- RIGHT: Creative Visual Panel (No Photo) -->
        <div class="sj-right">

          <div class="sj-visual-panel">

            <!-- Header -->
            <div class="sj-vp-header">
              <div class="sj-vp-status">
                <span class="sj-vp-dot"></span>
                <span class="sj-vp-status-text">Awal Pertemuan · 8 Nov 2024</span>
              </div>
              <div class="sj-vp-platform">
                ${ICONS.chat}
                <span>Telegram</span>
              </div>
            </div>

            <!-- Two city indicators -->
            <div class="sj-cities-bar">
              <div class="sj-city sj-city--rafiq">
                <div class="sj-city-dot sj-city-dot--cyan"></div>
                <div class="sj-city-info">
                  <span class="sj-city-label">Tangerang</span>
                  <span class="sj-city-sub">Rafiq</span>
                </div>
              </div>
              <div class="sj-cities-connector">
                <svg viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <line x1="0" y1="10" x2="100" y2="10" stroke="url(#cg)" stroke-width="1.5" stroke-dasharray="5 4"/>
                  <defs>
                    <linearGradient id="cg" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stop-color="#38bdf8"/>
                      <stop offset="100%" stop-color="#f472b6"/>
                    </linearGradient>
                  </defs>
                </svg>
                <span class="sj-conn-heart">??</span>
              </div>
              <div class="sj-city sj-city--dwi">
                <div class="sj-city-info sj-city-info--right">
                  <span class="sj-city-label">Pasaman Barat</span>
                  <span class="sj-city-sub">Dwi</span>
                </div>
                <div class="sj-city-dot sj-city-dot--pink"></div>
              </div>
            </div>

            <!-- Animated chat bubbles -->
            <div class="sj-bubbles-wrap" id="sj-bubbles-wrap">
              ${bubblesHtml}
            </div>

            <!-- Typing indicator -->
            <div class="sj-typing-row">
              <div class="sj-typing-indicator">
                <span></span><span></span><span></span>
              </div>
              <span class="sj-typing-label">Cerita terus berlanjut...</span>
            </div>

          </div>

          <!-- Micro-cards -->
          <div class="sj-microcards">
            ${microCardsHtml}
          </div>

        </div>
      </div>

    </div>
  `;

  _initBubbleAnimation(container);
}

function _initBubbleAnimation(container) {
  const wrap = container.querySelector('#sj-bubbles-wrap');
  if (!wrap) return;

  const bubbles = Array.from(wrap.querySelectorAll('.sj-bubble'));
  let started = false;
  let timers = [];

  function clearTimers() {
    timers.forEach(t => clearTimeout(t));
    timers = [];
  }

  function playBubbles() {
    if (started) return;
    started = true;
    bubbles.forEach(el => el.classList.remove('sj-bubble--visible'));

    bubbles.forEach((el) => {
      const delay = parseInt(el.getAttribute('data-delay')) || 0;
      const t = setTimeout(() => {
        el.classList.add('sj-bubble--visible');
      }, delay);
      timers.push(t);
    });

    const lastDelay = parseInt(bubbles[bubbles.length - 1]?.getAttribute('data-delay')) || 0;
    const resetT = setTimeout(() => {
      started = false;
      clearTimers();
      setTimeout(playBubbles, 1800);
    }, lastDelay + 3200);
    timers.push(resetT);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        playBubbles();
      }
    });
  }, { threshold: 0.25 });

  observer.observe(wrap);
}
