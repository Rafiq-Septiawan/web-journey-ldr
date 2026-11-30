import { lettersData } from '../data/letters.js';

const externalCache = new Map();

export function initLetters(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = 'fade-up';

  const archivesHtml = lettersData
    .map(letter => `
      <div class="corp-card archive-card" data-id="${letter.id}">
        <div>
          <div class="archive-card-header">
            <span class="archive-date">${letter.date}</span>
            <span class="archive-badge">DOKUMEN #${letter.id.toString().padStart(2, '0')}</span>
          </div>
          <h3 class="archive-subject">${letter.subject}</h3>
          <p class="archive-snippet">${letter.content}</p>
        </div>
        <div class="archive-action">
          <span>Buka Cerita</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </div>
      </div>
    `)
    .join('');

  container.innerHTML = `
    <div class="container">
      <div class="section-header">
        <div class="section-badge">ARSIP DOKUMEN</div>
        <h2 class="section-title">Arsip Komunikasi</h2>
        <p class="section-subtitle">Kumpulan percakapan dan pesan yang menjadi bagian dari perjalanan.</p>
      </div>
      <div class="archive-grid">
        ${archivesHtml}
      </div>
    </div>
  `;

  let modal = document.getElementById('letters-chat-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'document-modal';
    modal.id = 'letters-chat-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="chat-viewer-box">
        <div class="chat-viewer-header">
          <div class="chat-header-top">
            <div class="chat-header-main">
              <div class="chat-avatar-group">
                <div class="chat-avatar avatar-dwi" title="Dwi">D</div>
                <div class="chat-avatar avatar-rafiq" title="Rafiq">R</div>
              </div>
              <div class="chat-title-info">
                <h3 class="chat-title" id="chat-modal-title">Arsip Percakapan</h3>
                <div class="chat-status">
                  <span class="status-dot"></span>
                  <span id="chat-modal-subtitle">Arsip Percakapan</span>
                </div>
              </div>
            </div>
            <div class="chat-header-actions">
              <div class="chat-date-picker-wrap">
                <button class="chat-action-btn" id="chat-date-jump-btn" title="Lompat ke Tanggal">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                  <span class="btn-text-desktop">Tanggal</span>
                </button>
                <div class="chat-date-dropdown" id="chat-date-dropdown"></div>
              </div>
              <button class="chat-action-btn" id="chat-search-toggle" title="Cari dalam Percakapan">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </button>
              <button class="chat-close-btn" id="doc-modal-close" aria-label="Tutup Percakapan">&times;</button>
            </div>
          </div>
          <div class="chat-search-bar" id="chat-search-bar">
            <div class="search-input-wrap">
              <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" id="chat-search-input" placeholder="Cari dalam percakapan..." />
              <span class="search-count" id="chat-search-count"></span>
              <button class="search-nav-btn" id="chat-search-prev" title="Sebelumnya">&#9650;</button>
              <button class="search-nav-btn" id="chat-search-next" title="Berikutnya">&#9660;</button>
              <button class="search-close-btn" id="chat-search-close" title="Tutup Pencarian">&times;</button>
            </div>
          </div>
        </div>

        <div class="chat-viewer-body" id="chat-messages-container"></div>

        <div class="chat-viewer-footer">
          <div class="chat-footer-note">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            <span>Arsip Percakapan Pribadi &bull; Terenkripsi</span>
          </div>
          <button class="chat-scroll-bottom-btn" id="chat-scroll-bottom" title="Ke Pesan Terbaru">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const cards = container.querySelectorAll('.archive-card');
  const closeBtn       = modal.querySelector('#doc-modal-close');
  const modalTitle     = modal.querySelector('#chat-modal-title');
  const modalSubtitle  = modal.querySelector('#chat-modal-subtitle');
  const msgContainer   = modal.querySelector('#chat-messages-container');
  const searchToggle   = modal.querySelector('#chat-search-toggle');
  const searchBar      = modal.querySelector('#chat-search-bar');
  const searchInput    = modal.querySelector('#chat-search-input');
  const searchCount    = modal.querySelector('#chat-search-count');
  const searchPrev     = modal.querySelector('#chat-search-prev');
  const searchNext     = modal.querySelector('#chat-search-next');
  const searchClose    = modal.querySelector('#chat-search-close');
  const dateJumpBtn    = modal.querySelector('#chat-date-jump-btn');
  const dateDropdown   = modal.querySelector('#chat-date-dropdown');
  const scrollBtn      = modal.querySelector('#chat-scroll-bottom');

  const CHUNK_SIZE = 200;
  let allMessages = [];
  let winStart = 0;
  let winEnd = 0;
  let isWindowed = false;
  let isLoadingMore = false;

  let searchMatchIndices = [];
  let searchIdx = -1;
  let activeVnAudio = null;
  let activeVnBtn = null;

  const stopActiveVn = () => {
    if (activeVnAudio) {
      activeVnAudio.pause();
      activeVnAudio.currentTime = 0;
      activeVnAudio = null;
    }
    if (activeVnBtn) {
      activeVnBtn.innerHTML = '&#9654;';
      activeVnBtn.closest('.chat-voicenote-player')?.classList.remove('is-playing');
      activeVnBtn = null;
    }
  };

  const escapeHtml = str => String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');

  const buildSliceHtml = (start, end) => {
    let html = '';
    let lastDate = start > 0 ? (allMessages[start - 1]?.date || '') : '';
    let lastSender = start > 0 && allMessages[start - 1]?.date === lastDate
      ? (allMessages[start - 1]?.sender?.toLowerCase() === 'rafiq' ? 'Rafiq' : 'Dwi')
      : '';

    for (let idx = start; idx < end; idx++) {
      const msg = allMessages[idx];
      if (msg.date && msg.date !== lastDate) {
        lastDate = msg.date;
        lastSender = '';
        html += `<div class="chat-date-separator" data-date="${escapeHtml(msg.date)}"><span class="chat-date-pill">${escapeHtml(msg.date)}</span></div>`;
      }

      const isRafiq = msg.sender && msg.sender.toLowerCase() === 'rafiq';
      const senderClass = isRafiq ? 'sender-rafiq' : 'sender-dwi';
      const senderName = isRafiq ? 'Rafiq' : 'Dwi';
      const isFirstInGroup = senderName !== lastSender;
      lastSender = senderName;

      let mediaHtml = '';
      const isSticker = (msg.type === 'sticker' || msg.type === 'video_sticker') && msg.mediaUrl;
      if (msg.type === 'video_sticker' && msg.mediaUrl) {
        mediaHtml = `<video src="${msg.mediaUrl}" autoplay loop muted playsinline class="chat-sticker-img"></video>`;
      } else if (msg.type === 'sticker' && msg.mediaUrl) {
        mediaHtml = `<img src="${msg.mediaUrl}" alt="Stiker" class="chat-sticker-img" loading="lazy" />`;
      } else if (msg.type === 'image' && msg.mediaUrl) {
        mediaHtml = `<img src="${msg.mediaUrl}" alt="Lampiran gambar" class="chat-media-img" loading="lazy" />`;
      } else if (msg.type === 'voicenote') {
        mediaHtml = `
          <div class="chat-voicenote-player">
            <button class="vn-play-btn" data-audio="${msg.mediaUrl || ''}" aria-label="Putar Voice Note">&#9654;</button>
            <div class="vn-waveform">
              <span class="vn-bar"></span><span class="vn-bar"></span>
              <span class="vn-bar"></span><span class="vn-bar"></span>
              <span class="vn-bar"></span><span class="vn-bar"></span>
              <span class="vn-bar"></span><span class="vn-bar"></span>
            </div>
            <span class="vn-duration">${msg.duration || '0:15'}</span>
          </div>`;
      }

      const senderHtml = isFirstInGroup ? `<span class="chat-sender-label">${senderName}</span>` : '';
      const replyHtml = msg.replyTo
        ? `<div class="chat-reply-quote ${msg.replyTo.sender === 'Rafiq' ? 'reply-rafiq' : 'reply-dwi'}" data-reply-id="${msg.replyTo.id || ''}"><span class="chat-reply-sender">${escapeHtml(msg.replyTo.sender)}</span><span class="chat-reply-text">${escapeHtml(msg.replyTo.snippet)}</span></div>`
        : '';
      const textHtml = msg.text ? `<span class="chat-msg-text">${escapeHtml(msg.text)}</span>` : '';
      const metaHtml = `<span class="chat-meta"><span>${msg.timestamp || ''}</span>${isRafiq ? '<span class="chat-read-checks" title="Telah dibaca">&#10003;&#10003;</span>' : ''}</span>`;

      html += `<div class="chat-message-row ${senderClass} ${isFirstInGroup ? 'is-first' : 'is-consecutive'} ${isSticker ? 'is-sticker' : ''}" data-id="${msg.id}" data-idx="${idx}"><div class="chat-bubble">${senderHtml}${replyHtml}${mediaHtml}<div class="chat-bubble-content">${textHtml}${metaHtml}</div></div></div>`;
    }
    return html;
  };

  const wireInteractiveHandlers = (rootEl) => {
    rootEl.querySelectorAll('.vn-play-btn').forEach(btn => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = btn.getAttribute('data-audio');
        if (!src) return;
        if (activeVnBtn === btn && activeVnAudio) {
          if (activeVnAudio.paused) {
            activeVnAudio.play().catch(() => {});
            btn.innerHTML = '&#10074;&#10074;';
            btn.closest('.chat-voicenote-player')?.classList.add('is-playing');
          } else {
            activeVnAudio.pause();
            btn.innerHTML = '&#9654;';
            btn.closest('.chat-voicenote-player')?.classList.remove('is-playing');
          }
          return;
        }
        stopActiveVn();
        const audio = new Audio(src);
        activeVnAudio = audio;
        activeVnBtn = btn;
        const player = btn.closest('.chat-voicenote-player');
        const bars = player ? Array.from(player.querySelectorAll('.vn-bar')) : [];
        btn.innerHTML = '&#10074;&#10074;';
        player?.classList.add('is-playing');
        audio.addEventListener('timeupdate', () => {
          if (!audio.duration || !bars.length) return;
          const activeCount = Math.ceil((audio.currentTime / audio.duration) * bars.length);
          bars.forEach((bar, i) => bar.classList.toggle('active', i < activeCount));
        });
        audio.addEventListener('ended', () => {
          bars.forEach(bar => bar.classList.remove('active'));
          stopActiveVn();
        });
        audio.play().catch(() => stopActiveVn());
      });
    });

    rootEl.querySelectorAll('.chat-reply-quote').forEach(q => {
      if (q.dataset.wired) return;
      q.dataset.wired = '1';
      q.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetId = q.getAttribute('data-reply-id');
        if (!targetId) return;
        const targetRow = msgContainer.querySelector(`.chat-message-row[data-id="${targetId}"]`);
        if (targetRow) {
          targetRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const bubble = targetRow.querySelector('.chat-bubble');
          if (bubble) {
            bubble.classList.remove('reply-flash');
            void bubble.offsetWidth;
            bubble.classList.add('reply-flash');
            setTimeout(() => bubble.classList.remove('reply-flash'), 1600);
          }
        }
      });
    });

    rootEl.querySelectorAll('.chat-media-img').forEach(img => {
      if (img.dataset.wired) return;
      img.dataset.wired = '1';
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        const lb = document.getElementById('lightbox');
        const lbImg = document.getElementById('lightbox-img');
        const lbCap = document.getElementById('lightbox-caption');
        if (lb && lbImg) {
          lbImg.src = img.src;
          if (lbCap) lbCap.textContent = 'Dokumentasi Obrolan';
          lb.classList.add('active');
        } else {
          window.open(img.src, '_blank');
        }
      });
    });
  };

  const renderWindow = (start, end, scrollTargetIdx = null, scrollToBottom = false) => {
    winStart = Math.max(0, start);
    winEnd = Math.min(allMessages.length, end);
    msgContainer.innerHTML = buildSliceHtml(winStart, winEnd);
    wireInteractiveHandlers(msgContainer);

    if (scrollToBottom) {
      setTimeout(() => { msgContainer.scrollTop = msgContainer.scrollHeight; }, 30);
    } else if (scrollTargetIdx !== null) {
      const targetEl = msgContainer.querySelector(`.chat-message-row[data-idx="${scrollTargetIdx}"]`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'center' });
      }
    }
  };

  msgContainer.addEventListener('scroll', () => {
    if (!isWindowed || isLoadingMore || !allMessages.length) return;

    // Prepend older messages when scrolling near top
    if (msgContainer.scrollTop < 120 && winStart > 0) {
      isLoadingMore = true;
      const newStart = Math.max(0, winStart - CHUNK_SIZE);
      const prevHeight = msgContainer.scrollHeight;
      const prevTop = msgContainer.scrollTop;
      const fragHtml = buildSliceHtml(newStart, winStart);
      winStart = newStart;
      msgContainer.insertAdjacentHTML('afterbegin', fragHtml);
      wireInteractiveHandlers(msgContainer);
      msgContainer.scrollTop = prevTop + (msgContainer.scrollHeight - prevHeight);
      isLoadingMore = false;
    }

    // Append newer messages when scrolling near bottom
    const distBottom = msgContainer.scrollHeight - msgContainer.scrollTop - msgContainer.clientHeight;
    if (distBottom < 120 && winEnd < allMessages.length) {
      isLoadingMore = true;
      const newEnd = Math.min(allMessages.length, winEnd + CHUNK_SIZE);
      const fragHtml = buildSliceHtml(winEnd, newEnd);
      winEnd = newEnd;
      msgContainer.insertAdjacentHTML('beforeend', fragHtml);
      wireInteractiveHandlers(msgContainer);
      isLoadingMore = false;
    }
  });

  /* ── Close ── */
  const clearSearch = () => {
    searchInput.value = '';
    searchCount.textContent = '';
    searchMatchIndices = [];
    searchIdx = -1;
    msgContainer.querySelectorAll('.chat-bubble').forEach(b => b.classList.remove('search-highlight'));
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    searchBar.classList.remove('active');
    dateDropdown.classList.remove('active');
    clearSearch();
    stopActiveVn();
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  /* ── Date jump ── */
  dateJumpBtn.addEventListener('click', e => {
    e.stopPropagation();
    dateDropdown.classList.toggle('active');
  });
  document.addEventListener('click', e => {
    if (!dateDropdown.contains(e.target) && e.target !== dateJumpBtn) {
      dateDropdown.classList.remove('active');
    }
  });

  /* ── Search ── */
  searchToggle.addEventListener('click', () => {
    searchBar.classList.toggle('active');
    if (searchBar.classList.contains('active')) searchInput.focus();
    else clearSearch();
  });
  searchClose.addEventListener('click', () => {
    searchBar.classList.remove('active');
    clearSearch();
  });

  const applySearch = () => {
    msgContainer.querySelectorAll('.chat-bubble').forEach(b => b.classList.remove('search-highlight'));
    if (!searchMatchIndices.length || searchIdx < 0) return;
    const targetMsgIdx = searchMatchIndices[searchIdx];

    if (targetMsgIdx < winStart || targetMsgIdx >= winEnd) {
      renderWindow(targetMsgIdx - 80, targetMsgIdx + 120, targetMsgIdx, false);
    }

    const row = msgContainer.querySelector(`.chat-message-row[data-idx="${targetMsgIdx}"]`);
    const bubble = row?.querySelector('.chat-bubble');
    if (bubble) {
      bubble.classList.add('search-highlight');
      row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    searchCount.textContent = `${searchIdx + 1} / ${searchMatchIndices.length}`;
  };

  let searchTimer = null;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const q = searchInput.value.trim().toLowerCase();
      msgContainer.querySelectorAll('.chat-bubble').forEach(b => b.classList.remove('search-highlight'));
      if (!q) { searchCount.textContent = ''; searchMatchIndices = []; searchIdx = -1; return; }

      searchMatchIndices = [];
      for (let i = 0; i < allMessages.length; i++) {
        if (allMessages[i].text && allMessages[i].text.toLowerCase().includes(q)) {
          searchMatchIndices.push(i);
        }
      }
      if (searchMatchIndices.length > 0) {
        searchIdx = searchMatchIndices.length - 1; // start from newest match
        applySearch();
      } else {
        searchCount.textContent = '0 hasil';
        searchIdx = -1;
      }
    }, 180);
  });

  searchNext.addEventListener('click', () => {
    if (!searchMatchIndices.length) return;
    searchIdx = (searchIdx + 1) % searchMatchIndices.length;
    applySearch();
  });
  searchPrev.addEventListener('click', () => {
    if (!searchMatchIndices.length) return;
    searchIdx = (searchIdx - 1 + searchMatchIndices.length) % searchMatchIndices.length;
    applySearch();
  });

  /* ── Scroll to bottom ── */
  scrollBtn.addEventListener('click', () => {
    if (isWindowed && winEnd < allMessages.length) {
      renderWindow(allMessages.length - CHUNK_SIZE, allMessages.length, null, true);
    } else {
      msgContainer.scrollTo({ top: msgContainer.scrollHeight, behavior: 'smooth' });
    }
  });

  const populateDateDropdown = () => {
    const uniqueDates = [];
    const seen = new Set();
    for (let i = 0; i < allMessages.length; i++) {
      const d = allMessages[i].date;
      if (d && !seen.has(d)) {
        seen.add(d);
        uniqueDates.push({ label: d, idx: i });
      }
    }

    let items = uniqueDates;
    // If many dates (e.g. 600+ days in WA), group by Month Year for clean navigation
    if (uniqueDates.length > 35) {
      const monthItems = [];
      const seenMonths = new Set();
      for (const u of uniqueDates) {
        const parts = u.label.split(' ');
        const monthKey = parts.length >= 3 ? `${parts[1]} ${parts[2]}` : u.label;
        if (!seenMonths.has(monthKey)) {
          seenMonths.add(monthKey);
          monthItems.push({ label: monthKey, idx: u.idx });
        }
      }
      items = monthItems;
    }

    dateDropdown.innerHTML = items
      .map(d => `<button class="chat-date-item" data-idx="${d.idx}">${escapeHtml(d.label)}</button>`)
      .join('');

    dateDropdown.querySelectorAll('.chat-date-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetIdx = parseInt(btn.getAttribute('data-idx'), 10);
        if (isWindowed) {
          renderWindow(targetIdx, targetIdx + CHUNK_SIZE, targetIdx, false);
        } else {
          const el = msgContainer.querySelector(`.chat-message-row[data-idx="${targetIdx}"]`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        dateDropdown.classList.remove('active');
      });
    });
  };

  const renderChatMessages = async (letter) => {
    modalTitle.textContent = letter.subject;
    modalSubtitle.textContent = letter.subtitle || `Arsip Percakapan \u2022 ${letter.date}`;
    clearSearch();
    stopActiveVn();

    if (letter.externalUrl) {
      if (externalCache.has(letter.externalUrl)) {
        allMessages = externalCache.get(letter.externalUrl);
      } else {
        msgContainer.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#94a3b8;font-size:0.85rem;">Memuat arsip obrolan...</div>`;
        try {
          const res = await fetch(letter.externalUrl);
          const tuples = await res.json();
          allMessages = tuples.map((t, i) => ({
            id: `wa_${i + 1}`,
            sender: t[0] === 1 ? 'Rafiq' : 'Dwi',
            date: t[1],
            timestamp: t[2],
            text: t[3],
            type: t[4] ? 'image' : 'text',
            mediaUrl: t[4] || undefined
          }));
          externalCache.set(letter.externalUrl, allMessages);
        } catch (err) {
          msgContainer.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#f87171;font-size:0.85rem;">Gagal memuat arsip obrolan.</div>`;
          return;
        }
      }
    } else {
      allMessages = letter.messages || [{
        id: 'm0', sender: 'Dwi', date: letter.date, timestamp: '12:00',
        text: letter.content, type: 'text'
      }];
    }

    isWindowed = allMessages.length > 400;
    const initialStart = isWindowed ? Math.max(0, allMessages.length - CHUNK_SIZE) : 0;
    renderWindow(initialStart, allMessages.length, null, true);
    populateDateDropdown();
  };

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.getAttribute('data-id'), 10);
      const letter = lettersData.find(l => l.id === id);
      if (!letter) return;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      renderChatMessages(letter);
    });
  });
}