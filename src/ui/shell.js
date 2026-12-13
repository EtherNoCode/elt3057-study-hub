import { esc } from '../core/dom.js';
import { SLIDES, ORDERED_TOPIC_IDS } from '../../data/slides-tree.js';
import { ALL_PROBLEMS } from '../../data/problems/index.js';
import { DEFAULT_GEMINI_URL } from '../core/gemini.js';

export function getSlideProgress(state, slide) {
  const topicsTotal = slide.topics.length;
  const topicsRead = slide.topics.filter((t) => state.readTopics.has(t.id)).length;
  const probs = ALL_PROBLEMS.filter((p) => String(p.slideId) === String(slide.id));
  const probsDone = probs.filter((p) => state.problemStatus[p.id] === 'done').length;
  const completed = topicsTotal > 0 && topicsRead === topicsTotal && (probs.length === 0 || probsDone > 0);
  return {
    topicsTotal,
    topicsRead,
    probsTotal: probs.length,
    probsDone,
    completed,
  };
}

export function renderTopBar(state) {
  const totalTopics = ORDERED_TOPIC_IDS.length;
  const readCount = ORDERED_TOPIC_IDS.filter((id) => state.readTopics.has(id)).length;
  const totalProbs = ALL_PROBLEMS.length;
  const doneProbs = ALL_PROBLEMS.filter((p) => state.problemStatus[p.id] === 'done').length;
  const hasCustomGem = (state.geminiUrl || '').trim() && state.geminiUrl.trim() !== DEFAULT_GEMINI_URL;

  return `
    <header class="topbar">
      <div class="topbar-left">
        ${
          state.activeTab === 'book'
            ? `<button type="button" class="btn sm ghost" id="btnToggleSidebar" title="Ẩn/hiện Cây mục lục 13 Slide">☰ 13 Slide</button>`
            : ''
        }
        <button type="button" class="brand-pill" data-switch-tab="book" title="Về trang Lý thuyết 13 Slide">
          <span class="brand-dot">RF</span>
          <span>
            <div class="brand-title">ELT 3057 Studio</div>
            <div class="brand-sub">UET-VNU · Truyền thông số &amp; Mã hóa</div>
          </span>
        </button>
      </div>

      <nav class="nav-tabs" aria-label="Điều hướng chính">
        <button type="button" class="nav-tab ${state.activeTab === 'book' ? 'active' : ''}" data-switch-tab="book">
          📖 Lý thuyết (13 Slide)
          <span class="tab-badge ${readCount === totalTopics && totalTopics > 0 ? 'is-ok' : ''}">${readCount}/${totalTopics} bài</span>
        </button>
        <button type="button" class="nav-tab ${state.activeTab === 'practice' ? 'active' : ''}" data-switch-tab="practice">
          ✍️ Bài tập Tự luận &amp; Check Gemini
          <span class="tab-badge ${doneProbs > 0 ? 'is-ok' : ''}">${doneProbs}/${totalProbs} bài</span>
        </button>
        <button type="button" class="nav-tab ${state.activeTab === 'extras' ? 'active' : ''}" data-switch-tab="extras">
          ⚡ Phụ lục &amp; Bẫy thi
          <span class="tab-badge">Cheat Sheet</span>
        </button>
      </nav>

      <div class="topbar-right">
        <button type="button" class="btn sm ghost" id="btnOpenSettings" title="Cấu hình link Gemini Web hoặc Gemini Gem riêng">
          ✨ ${hasCustomGem ? 'Gem riêng' : 'Gemini'} ⚙
        </button>

        <button type="button" class="btn sm ghost" id="btnOpenSearch" title="Tìm kiếm nhanh bài học, công thức, bài tập tự luận (Ctrl + K)">
          🔍 Tìm <span class="kbd">Ctrl K</span>
        </button>

        <div class="finish-picker" role="group" aria-label="Chọn màu vỏ Titanium">
          <button type="button" class="finish-dot ${state.theme === 'white-titanium' ? 'active' : ''}" data-finish="white-titanium" style="background:#f5f4f0" title="White Titanium"></button>
          <button type="button" class="finish-dot ${state.theme === 'natural-titanium' ? 'active' : ''}" data-finish="natural-titanium" style="background:#d6d3cb" title="Natural Titanium"></button>
          <button type="button" class="finish-dot ${state.theme === 'desert-titanium' ? 'active' : ''}" data-finish="desert-titanium" style="background:#e3d2c1" title="Desert Titanium"></button>
          <button type="button" class="finish-dot ${state.theme === 'black-titanium' ? 'active' : ''}" data-finish="black-titanium" style="background:#1c1c1f" title="Black Titanium"></button>
        </div>
      </div>
    </header>
  `;
}

export function renderBookSidebar(state) {
  if (state.activeTab !== 'book') return '';

  return `
    <aside class="book-sidebar ${state.sidebarOpen ? '' : 'collapsed'}" aria-label="Cây mục lục 13 Slide">
      <div class="sb-section-title">
        <span>Cây Lý thuyết 13 Slide</span>
        <span>${ORDERED_TOPIC_IDS.length} bài</span>
      </div>
      ${SLIDES.map((sl) => {
        const isCurrent = sl.topics.some((t) => t.id === state.topicId);
        const prog = getSlideProgress(state, sl);

        return `
          <details class="sb-chapter" ${isCurrent ? 'open' : ''}>
            <summary>
              <span class="sb-slide-tag">S${String(sl.id).padStart(2, '0')}</span>
              <span style="flex:1;line-height:1.34">${esc(sl.shortTitle || sl.title)}</span>
              <span class="sb-ch-badge ${prog.topicsRead === prog.topicsTotal ? 'is-done' : ''}" title="Đã đọc ${prog.topicsRead}/${prog.topicsTotal} bài · Tự luận hoàn thành ${prog.probsDone}/${prog.probsTotal}">
                ${prog.topicsRead === prog.topicsTotal ? '✓' : `${prog.topicsRead}/${prog.topicsTotal}`}
              </span>
            </summary>
            <div class="sb-topic-list">
              ${sl.topics
                .map((t) => {
                  const active = state.topicId === t.id;
                  const isRead = state.readTopics.has(t.id);
                  return `
                    <button type="button" class="sb-topic-btn ${active ? 'active' : ''}" data-pick-topic="${esc(t.id)}">
                      <span class="sb-topic-code">${esc(t.code)}</span>
                      <span style="flex:1">${esc(t.title)}</span>
                      ${isRead ? `<span title="Đã đọc lý thuyết" style="color:var(--ink-ok);font-weight:700">✓</span>` : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </details>
        `;
      }).join('')}
    </aside>
  `;
}

export function renderSearchModal(state) {
  if (!state.searchOpen) return '';
  const q = state.searchQuery.trim().toLowerCase();

  const results = [];
  for (const sl of SLIDES) {
    for (const t of sl.topics) {
      const hay = `${t.code} ${t.title} ${sl.title} ${sl.enTitle || ''} ${(t.terms || []).map((x) => `${x.term} ${x.vi}`).join(' ')}`.toLowerCase();
      if (!q || hay.includes(q)) {
        results.push({
          kind: 'topic',
          id: t.id,
          title: `📖 [Slide ${sl.id}] ${t.code} · ${t.title}`,
          sub: `${sl.title} · ${sl.proakisRef || ''}`,
        });
      }
    }
  }

  for (const p of ALL_PROBLEMS) {
    const hay = `${p.id} ${p.title} ${p.source} slide ${p.slideId} ${p.statementHtml || ''}`.toLowerCase();
    if (!q || hay.includes(q)) {
      results.push({
        kind: 'problem',
        id: p.id,
        title: `✍️ ${p.id} (${p.diffLabel}) · ${p.title}`,
        sub: `Slide ${p.slideId} · ${p.source}`,
      });
    }
  }

  const top = results.slice(0, 30);

  return `
    <div class="modal-backdrop" id="searchModalBackdrop">
      <div class="modal-card" role="dialog" aria-label="Tìm kiếm nhanh">
        <div class="search-input-wrap">
          <span>🔍</span>
          <input type="text" id="globalSearchInput" value="${esc(state.searchQuery)}" placeholder="Tìm chủ đề (Nyquist, Matched Filter, Gram-Schmidt, OFDM, DSSS, Syndrome, Viterbi, TCM...) hoặc bài TL-01.." autocomplete="off" />
          <button type="button" class="btn sm ghost" id="btnCloseSearch">Esc</button>
        </div>
        <div class="search-results">
          ${
            top.length
              ? top
                  .map(
                    (r) => `
                <button type="button" class="search-row" data-search-kind="${esc(r.kind)}" data-search-id="${esc(r.id)}">
                  <span class="search-row-title">${esc(r.title)}</span>
                  <span class="search-row-sub">${esc(r.sub)}</span>
                </button>`
                  )
                  .join('')
              : `<div style="padding:24px;text-align:center;color:var(--mut);font-family:var(--font-ui)">Không tìm thấy kết quả phù hợp.</div>`
          }
        </div>
      </div>
    </div>
  `;
}

export function renderSettingsModal(state) {
  if (!state.settingsOpen) return '';
  return `
    <div class="modal-backdrop" id="settingsModalBackdrop">
      <div class="modal-card" role="dialog" aria-label="Cấu hình Gemini Web / Gem">
        <div class="modal-head">
          <div style="font-weight:700;font-size:15px">✨ Cấu hình kết nối chấm bài Gemini Web</div>
          <button type="button" class="btn sm ghost" id="btnCloseSettings">Đóng</button>
        </div>
        <div class="modal-body" style="display:grid;gap:14px">
          <div>
            <label style="display:block;font-weight:650;margin-bottom:5px" for="geminiUrlInput">
              Đường dẫn Gemini Web hoặc Gemini Gem riêng của bạn:
            </label>
            <input
              type="url"
              id="geminiUrlInput"
              value="${esc(state.geminiUrl)}"
              placeholder="https://gemini.google.com/app hoặc https://gemini.google.com/gem/..."
              style="width:100%;padding:9px 12px;border-radius:9px;border:1px solid var(--bd-strong);background:var(--surface-sub)"
            />
            <div style="margin-top:6px;font-size:12.4px;color:var(--mut)">
              Mặc định mở <code>https://gemini.google.com/app</code>. Nếu bạn đã tạo một <b>Gem chuyên chấm Truyền thông số UET</b> (đã nạp sẵn Slide/Giáo trình), hãy dán link Gem đó vào đây để mỗi lần bấm Check sẽ nhảy thẳng vào Gem của bạn!
            </div>
          </div>

          <label style="display:flex;align-items:flex-start;gap:9px;cursor:pointer;padding:10px 12px;border-radius:10px;background:var(--surface-sub);border:1px solid var(--bd)">
            <input type="checkbox" id="chkSettingIncludeAns" ${state.includeAnswerInPrompt ? 'checked' : ''} style="margin-top:3px" />
            <span>
              <b>Đính kèm Đáp án chuẩn &amp; Bareme đối chiếu vào Prompt chấm bài</b>
              <div style="font-size:12.4px;color:var(--mut)">Khuyên bật để Gemini chấm chính xác tuyệt đối từng con số, đơn vị và các bước biến đổi chuẩn UET.</div>
            </span>
          </label>

          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn sm" id="btnResetGeminiUrl">Đặt lại mặc định (gemini.google.com/app)</button>
            <button type="button" class="btn primary" id="btnSaveSettings">Lưu cấu hình</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderPromptPreviewModal(state) {
  if (!state.promptPreviewText) return '';
  return `
    <div class="modal-backdrop" id="promptModalBackdrop">
      <div class="modal-card wide" role="dialog" aria-label="Xem trước Prompt gửi Gemini">
        <div class="modal-head">
          <div style="font-weight:700;font-size:15px">📋 Nội dung Prompt chấm bài chuẩn Giảng viên UET</div>
          <div style="display:flex;gap:6px">
            <button type="button" class="btn sm accent" id="btnCopyPromptFromModal">📋 Copy Prompt</button>
            <button type="button" class="btn sm ghost" id="btnClosePromptModal">Đóng</button>
          </div>
        </div>
        <div class="modal-body">
          <pre style="margin:0;max-height:62vh;overflow-y:auto;padding:14px;border-radius:11px;background:var(--surface-sub);border:1px solid var(--bd-strong);white-space:pre-wrap;font-size:12.8px;line-height:1.58">${esc(state.promptPreviewText)}</pre>
        </div>
      </div>
    </div>
  `;
}

export function renderLightboxModal(state) {
  if (!state.lightboxSrc) return '';
  return `
    <div class="modal-backdrop" id="lightboxBackdrop" style="place-items:center;padding:24px">
      <div style="max-width:94vw;max-height:90vh;display:flex;flex-direction:column;gap:10px;align-items:center">
        <div style="display:flex;align-items:center;gap:10px;background:var(--surface);padding:7px 14px;border-radius:999px;box-shadow:var(--shadow-float)">
          <span style="font-family:var(--font-ui);font-size:13px;font-weight:650">${esc(state.lightboxTitle || 'Xem ảnh bài làm')}</span>
          <button type="button" class="btn sm accent" id="btnCopyLightboxImg">📋 Copy ảnh vào Clipboard</button>
          <button type="button" class="btn sm ghost" id="btnCloseLightbox">Đóng (Esc)</button>
        </div>
        <img src="${esc(state.lightboxSrc)}" alt="${esc(state.lightboxTitle)}" style="max-width:92vw;max-height:80vh;border-radius:12px;box-shadow:var(--shadow-float);background:#fff" />
      </div>
    </div>
  `;
}
