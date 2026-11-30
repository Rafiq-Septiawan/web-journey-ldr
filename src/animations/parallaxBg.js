export function initParallaxBg() {
  const bgContainer = document.createElement('div');
  bgContainer.className = 'parallax-bg-container';
  bgContainer.id = 'parallax-bg';

  bgContainer.innerHTML = `
    <div class="bg-grid-overlay"></div>
    <div class="bg-dot-matrix"></div>
    <div class="bg-ambient-orb bg-orb-cyan" id="orb-1"></div>
    <div class="bg-ambient-orb bg-orb-indigo" id="orb-2"></div>
    <div class="bg-ambient-orb bg-orb-pink" id="orb-3"></div>
    <div class="bg-ambient-orb bg-orb-teal" id="orb-4"></div>
  `;

  document.body.prepend(bgContainer);
  // Pure CSS animation used instead of heavy scroll listener for smooth 60fps scrolling
}
