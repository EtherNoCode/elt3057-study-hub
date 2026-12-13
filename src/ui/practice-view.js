import {
  esc,
  formatFileSize,
  copyTextToClipboard,
  copyDataUrlImageToClipboard,
} from '../core/dom.js';
import { renderLatexInElement } from '../core/latex.js';
import { SLIDES } from '../../data/slides-tree.js';
import { ALL_PROBLEMS, PROBLEMS_BY_ID } from '../../data/problems/index.js';
import {
  addFilesForProblem,
  deleteFileById,
  clearFilesForProblem,
} from '../core/storage-idb.js';
import { buildUetGradingPrompt, getEffectiveGeminiUrl } from '../core/gemini.js';

function getFilteredProblems(state) {
  return ALL_PROBLEMS.filter((p) => {
    if (state.slideFilter !== 'all' && String(p.slideId) !== String(state.slideFilter)) return false;
    if (state.diffFilter !== 'all' && p.difficulty !== state.diffFilter) return false;
    const st = state.problemStatus[p.id] || 'todo';
    if (state.statusFilter !== 'all' && st !== state.statusFilter) return false;
    return true;
  });
}

function renderFileGallery(files, roleFilter = 'work') {
  const list = files.filter((f) => (roleFilter === 'prompt_img' ? f.role === 'prompt_img' : f.role !== 'prompt_img'));
  if (!list.length) return '';

  return `
    <div class="file-gallery">
      ${list
        .map(
          (f) => `
        <div class="file-thumb-card">
          ${
            f.isImage
              ? `<img src="${esc(f.dataUrl)}" alt="${esc(f.name)}" class="file-thumb-preview" data-zoom-src="${esc(f.dataUrl)}" data-zoom-title="${esc(f.name)}" title="Bấm để phóng to ảnh" />`
              : `<div class="file-pdf-placeholder" data-open-pdf="${esc(f.id)}" style="cursor:pointer" title="Bấm để mở xem file PDF trong tab mới">
                  <div>📄 PDF<br/><span style="font-size:10.5px;font-weight:500">${esc(formatFileSize(f.size))}</span></div>
                </div>`
          }
          <div class="file-thumb-meta">
            <div class="file-thumb-name" title="${esc(f.name)}">${esc(f.name)}</div>
            <div class="file-thumb-actions">
              ${
                f.isImage
                  ? `<button type="button" class="file-mini-btn" data-copy-img="${esc(f.id)}" title="Copy ảnh vào Clipboard để sang Gemini nhấn Cmd+V">📋 Copy ảnh</button>`
                  : `<button type="button" class="file-mini-btn" data-open-pdf="${esc(f.id)}" title="Mở file PDF">↗ Mở</button>`
              }
              <button type="button" class="file-mini-btn" data-del-file="${esc(f.id)}" title="Xóa file này" style="flex:0 0 auto;color:var(--ink-err)">✕</button>
            </div>
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}

function renderSubmissionPane(state, targetId, isCustom, currentItem, slideObj) {
  const files = state.currentFiles || [];
  const workFiles = files.filter((f) => f.role !== 'prompt_img');
  const noteVal = state.problemNotes[targetId] || '';
  const curStatus = state.problemStatus[targetId] || 'todo';
  const curScore = state.problemScores[targetId] || '';
  const gemUrl = getEffectiveGeminiUrl(state);
  const showQuickHelper = state.lastCheckedProblemId === targetId;

  return `
    <section class="pane-submission" aria-label="Bàn nộp bài Ảnh/PDF và Check với Gemini Web">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <div style="font-family:var(--font-ui);font-weight:750;font-size:15px">
          📤 Nộp bài làm (Ảnh / PDF) &amp; Check Gemini
        </div>
        <button type="button" class="btn sm ghost" id="btnOpenGemConfigFromPane" title="Đổi link Gemini / Gem">
          ⚙ Link Gemini
        </button>
      </div>

      <div>
        <input type="file" id="workFileInput" accept="image/*,application/pdf,.pdf" multiple style="display:none" />
        <div class="upload-dropzone" id="workDropzone" tabindex="0">
          <div style="font-size:21px;margin-bottom:4px">📸 📄</div>
          <div style="font-size:13.4px;font-weight:650;color:var(--fg)">
            Kéo-thả hoặc bấm chọn Ảnh chụp vở / File PDF bài làm
          </div>
          <div style="font-size:12px;color:var(--mut);margin-top:3px">
            Hỗ trợ dán trực tiếp ảnh từ Clipboard (<span class="kbd">Cmd V</span> / <span class="kbd">Ctrl V</span>) · Tự động lưu trên trình duyệt
          </div>
        </div>
      </div>

      ${
        workFiles.length
          ? `<div style="display:grid;gap:7px">
              <div style="display:flex;align-items:center;justify-content:space-between;font-family:var(--font-ui);font-size:12.2px">
                <span style="font-weight:650;color:var(--ink-ok)">📎 Đã đính kèm ${workFiles.length} file bài làm:</span>
                <button type="button" class="btn sm ghost" id="btnClearAllWorkFiles" style="color:var(--ink-err);padding:2px 8px">Xóa hết file</button>
              </div>
              ${renderFileGallery(files, 'work')}
            </div>`
          : ''
      }

      <div>
        <label for="studentNoteInput" style="display:block;font-family:var(--font-ui);font-size:12.3px;font-weight:650;color:var(--mut);margin-bottom:5px">
          ✍️ Gõ lời giải nháp hoặc ghi chú chỗ cần hỏi kỹ Gemini (tùy chọn):
        </label>
        <textarea
          id="studentNoteInput"
          class="draft-textarea"
          placeholder="Ví dụ: Em giải ra Rb = 48 kb/s, B_min = 12 kHz nhưng chưa chắc bước đổi N0/2 sang N0, nhờ thầy kiểm tra kỹ bước 2 giúp em..."
        >${esc(noteVal)}</textarea>
      </div>

      <div class="gemini-options-bar">
        ${
          !isCustom
            ? `<label style="display:inline-flex;align-items:center;gap:7px;cursor:pointer;font-weight:600">
                <input type="checkbox" id="chkIncludeAnswer" ${state.includeAnswerInPrompt ? 'checked' : ''} />
                <span>Đính kèm đáp án chuẩn UET vào Prompt</span>
              </label>`
            : `<span style="color:var(--mut);font-weight:600">Chế độ chấm Đề ngoài theo chuẩn Giảng viên UET</span>`
        }
        <button type="button" class="btn sm" id="btnPreviewPrompt" title="Xem nội dung Prompt hoặc copy thủ công">
          👁 Xem / Copy Prompt
        </button>
      </div>

      <button type="button" class="btn gemini" id="btnCheckOnGemini" style="width:100%;padding:11px 16px;font-size:14.2px;border-radius:11px">
        ✨ Copy Prompt chuẩn &amp; Mở Gemini Web chấm bài ↗
      </button>

      ${
        showQuickHelper
          ? `<div class="gemini-helper-banner">
              <div style="font-weight:700;color:var(--fg)">
                ✅ Đã copy Prompt chấm bài vào Clipboard &amp; mở Gemini!
              </div>
              <div>
                1️⃣ Sang tab <a href="${esc(gemUrl)}" target="_blank" rel="noopener" style="font-weight:700;color:var(--ink-info)">Gemini Web ↗</a> nhấn <span class="kbd">Cmd V</span> (<span class="kbd">Ctrl V</span>) để dán Prompt.<br/>
                2️⃣ ${
                  workFiles.some((f) => f.isImage)
                    ? 'Bấm nút <b>📋 Copy ảnh</b> bên dưới rồi sang Gemini nhấn <span class="kbd">Cmd V</span> lần nữa (hoặc kéo-thả file PDF/ảnh) rồi ấn Enter!'
                    : 'Kéo-thả file bài làm của bạn vào ô chat Gemini rồi ấn Enter để nhận điểm /10!'
                }
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="btn sm" id="btnRecopyPromptQuick">📋 Copy lại Prompt</button>
                ${workFiles
                  .filter((f) => f.isImage)
                  .map(
                    (f, idx) => `<button type="button" class="btn sm accent" data-copy-img="${esc(f.id)}">🖼️ Copy Ảnh #${idx + 1} (${esc(f.name.slice(0, 16))})</button>`
                  )
                  .join('')}
                <a href="${esc(gemUrl)}" target="_blank" rel="noopener" class="btn sm ghost" style="text-decoration:none">Mở lại tab Gemini ↗</a>
              </div>
            </div>`
          : ''
      }

      <div class="status-bar-foot">
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
          <span style="font-size:12px;color:var(--mut);font-weight:600">Tiến độ:</span>
          <button type="button" class="btn sm ${curStatus === 'todo' ? 'active' : ''}" data-set-status="todo">○ Chưa làm</button>
          <button type="button" class="btn sm ${curStatus === 'working' ? 'active' : ''}" data-set-status="working">◐ Đang làm</button>
          <button type="button" class="btn sm ${curStatus === 'done' ? 'ok' : ''}" data-set-status="done">✓ Hoàn thành</button>
        </div>
        <div style="display:flex;align-items:center;gap:5px">
          <label for="scoreSelfInput" style="font-size:12px;color:var(--mut);font-weight:600">Điểm Gemini:</label>
          <input type="text" id="scoreSelfInput" class="score-input" value="${esc(curScore)}" placeholder="VD: 9.0" />
          <span style="font-size:12px;color:var(--mut)">/10</span>
        </div>
      </div>
    </section>
  `;
}

function renderCustomProblemView(state) {
  const customList = state.customProblems;
  const cur = customList.find((c) => c.id === state.selectedCustomId) || customList[0];
  const slideObj = SLIDES.find((s) => String(s.id) === String(cur.slideId)) || SLIDES[0];
  const promptImgs = (state.currentFiles || []).filter((f) => f.role === 'prompt_img');

  return `
    <div class="studio-split">
      <article class="pane-card" id="practiceLeftPane">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            ${customList
              .map(
                (c) => `<button type="button" class="btn sm ${c.id === cur.id ? 'active' : ''}" data-pick-custom="${esc(c.id)}">${esc(c.id)} · ${esc(c.title.slice(0, 22))}</button>`
              )
              .join('')}
            <button type="button" class="btn sm accent" id="btnAddNewCustom">➕ Tạo đề ngoài mới</button>
          </div>
          ${
            customList.length > 1
              ? `<button type="button" class="btn sm ghost" id="btnDeleteCustom" style="color:var(--ink-err)">🗑 Xóa đề này</button>`
              : ''
          }
        </div>

        <h2 class="prob-title" style="margin-top:4px">Tự tải Đề bài ngoài để Chấm với Gemini Web</h2>
        <p style="font-family:var(--font-ui);font-size:13.4px;color:var(--mut);margin:0 0 14px">
          Dùng khi bạn có đề thầy giao trên lớp, đề cương chụp ảnh hoặc bài tập tự chọn ngoài ngân hàng ${ALL_PROBLEMS.length} câu sẵn có.
        </p>

        <div style="display:grid;gap:12px;font-family:var(--font-ui)">
          <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:10px">
            <div>
              <label style="display:block;font-size:12.3px;font-weight:650;margin-bottom:4px">Tên gợi nhớ bài tập:</label>
              <input type="text" id="customTitleInput" value="${esc(cur.title)}" style="width:100%;padding:8px 11px;border-radius:9px;border:1px solid var(--bd-strong);background:var(--surface-sub)" />
            </div>
            <div>
              <label style="display:block;font-size:12.3px;font-weight:650;margin-bottom:4px">Thuộc chủ đề Slide:</label>
              <select id="customSlideSelect" class="studio-select" style="width:100%;padding:8px 10px">
                ${SLIDES.map(
                  (s) => `<option value="${esc(s.id)}" ${String(s.id) === String(cur.slideId) ? 'selected' : ''}>Slide ${String(s.id).padStart(2, '0')} — ${esc(s.shortTitle || s.title)}</option>`
                ).join('')}
              </select>
            </div>
          </div>

          <div>
            <label style="display:block;font-size:12.3px;font-weight:650;margin-bottom:4px">Nội dung đề bài (gõ chữ / LaTeX hoặc để trống nếu tải ảnh đề bên dưới):</label>
            <textarea id="customPromptInput" class="draft-textarea" style="min-height:130px" placeholder="Nhập đề bài tại đây (ví dụ: Cho mã vòng (7,4) có đa thức sinh g(x) = 1 + x + x^3...)">${esc(cur.promptText || '')}</textarea>
          </div>

          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
              <span style="font-size:12.3px;font-weight:650">🖼️ Đính kèm Ảnh chụp Đề bài (tùy chọn):</span>
              <div>
                <input type="file" id="promptImgInput" accept="image/*,application/pdf,.pdf" multiple style="display:none" />
                <button type="button" class="btn sm" id="btnPickPromptImg">📎 Chọn ảnh/PDF Đề bài</button>
              </div>
            </div>
            ${
              promptImgs.length
                ? renderFileGallery(state.currentFiles, 'prompt_img')
                : `<div style="font-size:12.2px;color:var(--mut);padding:10px 12px;border-radius:9px;background:var(--surface-sub)">Chưa có ảnh đề riêng (bạn có thể gõ đề ở trên hoặc chụp chung cả đề lẫn bài giải ở cột bên phải).</div>`
            }
          </div>
        </div>
      </article>

      ${renderSubmissionPane(state, cur.id, true, cur, slideObj)}
    </div>
  `;
}

export function renderPracticeView(state) {
  const totalCount = ALL_PROBLEMS.length;
  const doneCount = ALL_PROBLEMS.filter((p) => state.problemStatus[p.id] === 'done').length;
  const workingCount = ALL_PROBLEMS.filter((p) => state.problemStatus[p.id] === 'working').length;
  const filtered = getFilteredProblems(state);

  let activeProb = PROBLEMS_BY_ID[state.selectedProblemId] || filtered[0] || ALL_PROBLEMS[0];
  if (filtered.length && !filtered.some((p) => p.id === activeProb.id)) {
    activeProb = filtered[0];
  }

  const headerHtml = `
    <section class="studio-header">
      <div class="studio-row">
        <div class="filter-group">
          <button type="button" class="btn sm ${state.practiceMode === 'bank' ? 'active' : ''}" data-practice-mode="bank">
            📚 Ngân hàng ${totalCount} Bài Tự luận (13 Slide &amp; UETCHIP)
          </button>
          <button type="button" class="btn sm ${state.practiceMode === 'custom' ? 'accent' : ''}" data-practice-mode="custom">
            ➕ Tự tải Đề ngoài để Check Gemini (${state.customProblems.length})
          </button>
        </div>

        <div style="font-family:var(--font-ui);font-size:12.4px;color:var(--mut);display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <span><b style="color:var(--ink-ok)">✓ ${doneCount}</b> hoàn thành</span>
          <span><b style="color:var(--ink-warn)">◐ ${workingCount}</b> đang làm</span>
          <span>Phím <span class="kbd">Alt H</span> mở gợi ý tiếp · <span class="kbd">Alt A</span> mở lời giải</span>
        </div>
      </div>

      ${
        state.practiceMode === 'bank'
          ? `
        <div class="studio-row">
          <div class="filter-group">
            <select id="filterSlideSelect" class="studio-select" aria-label="Lọc theo Slide">
              <option value="all" ${state.slideFilter === 'all' ? 'selected' : ''}>Tất cả 13 Slide (${totalCount} bài)</option>
              ${SLIDES.map((s) => {
                const cnt = ALL_PROBLEMS.filter((p) => String(p.slideId) === String(s.id)).length;
                return `<option value="${esc(s.id)}" ${String(state.slideFilter) === String(s.id) ? 'selected' : ''}>Slide ${String(s.id).padStart(2, '0')}: ${esc(s.shortTitle || s.title)} (${cnt})</option>`;
              }).join('')}
            </select>

            <select id="filterDiffSelect" class="studio-select" aria-label="Lọc theo mức độ">
              <option value="all" ${state.diffFilter === 'all' ? 'selected' : ''}>Mọi mức độ</option>
              <option value="basic" ${state.diffFilter === 'basic' ? 'selected' : ''}>🟢 Cơ bản</option>
              <option value="uet" ${state.diffFilter === 'uet' ? 'selected' : ''}>🔵 Chuẩn đề thi UET</option>
              <option value="adv" ${state.diffFilter === 'adv' ? 'selected' : ''}>🟠 Nâng cao / Tổng hợp</option>
            </select>

            <select id="filterStatusSelect" class="studio-select" aria-label="Lọc theo tiến độ">
              <option value="all" ${state.statusFilter === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
              <option value="todo" ${state.statusFilter === 'todo' ? 'selected' : ''}>○ Chưa làm</option>
              <option value="working" ${state.statusFilter === 'working' ? 'selected' : ''}>◐ Đang làm / Đã gửi Check</option>
              <option value="done" ${state.statusFilter === 'done' ? 'selected' : ''}>✓ Đã hoàn thành</option>
            </select>

            ${
              state.slideFilter !== 'all' || state.diffFilter !== 'all' || state.statusFilter !== 'all'
                ? `<button type="button" class="btn sm ghost" id="btnResetFilters">Xóa bộ lọc</button>`
                : ''
            }
          </div>
          <div style="font-family:var(--font-ui);font-size:12.2px;color:var(--mut)">
            Hiển thị <b>${filtered.length}</b> bài
          </div>
        </div>

        <div class="matrix-grid" role="navigation" aria-label="Ma trận câu hỏi tự luận">
          ${filtered
            .map((p) => {
              const st = state.problemStatus[p.id] || 'todo';
              const hasFile = (state.fileCounts[p.id] || 0) > 0;
              const score = state.problemScores[p.id];
              const cls = [
                'm-cell',
                p.id === activeProb?.id ? 'active' : '',
                st === 'done' ? 'is-done' : st === 'working' ? 'is-working' : '',
              ]
                .filter(Boolean)
                .join(' ');
              return `<button type="button" class="${cls}" data-pick-prob="${esc(p.id)}" title="${esc(p.id)}: ${esc(p.title)}${score ? ` (${score}/10)` : ''}${hasFile ? ' · Có file bài làm' : ''}">
                ${esc(p.id.replace('TL-', ''))}${hasFile ? '📎' : ''}
              </button>`;
            })
            .join('')}
        </div>`
          : ''
      }
    </section>
  `;

  if (state.practiceMode === 'custom') {
    return `<div class="practice-studio">${headerHtml}${renderCustomProblemView(state)}</div>`;
  }

  if (!filtered.length || !activeProb) {
    return `
      <div class="practice-studio">
        ${headerHtml}
        <div class="pane-card" style="text-align:center;padding:40px;font-family:var(--font-ui)">
          Không có bài tập nào khớp bộ lọc hiện tại.
          <div style="margin-top:10px"><button type="button" class="btn sm primary" id="btnResetFiltersEmpty">Hiển thị lại tất cả bài tập</button></div>
        </div>
      </div>
    `;
  }

  const slideObj = SLIDES.find((s) => String(s.id) === String(activeProb.slideId));
  const openSet = new Set(state.openHints[activeProb.id] || []);
  const curIdx = filtered.findIndex((p) => p.id === activeProb.id);
  const prevProb = curIdx > 0 ? filtered[curIdx - 1] : null;
  const nextProb = curIdx >= 0 && curIdx + 1 < filtered.length ? filtered[curIdx + 1] : null;

  const tiers = [
    { tier: 1, badge: 'Tầng 1', title: '💡 Hướng tư duy & Phân tích bản chất đề', html: activeProb.hintIdeaHtml },
    { tier: 2, badge: 'Tầng 2', title: '📐 Công thức & Quy ước ký hiệu cần áp dụng', html: activeProb.hintFormulaHtml },
    { tier: 3, badge: 'Tầng 3', title: '🎯 Đáp số chốt để tự đối chiếu nhanh', html: activeProb.finalAnswerHtml },
    { tier: 4, badge: 'Tầng 4', title: '📖 Lời giải mẫu chi tiết từng bước & Bẫy phòng thi', html: activeProb.solutionHtml },
  ];

  return `
    <div class="practice-studio">
      ${headerHtml}

      <div class="studio-split">
        <article class="pane-card" id="practiceLeftPane">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
              <span style="font-family:var(--font-mono);font-weight:800;font-size:13.5px;padding:3px 9px;border-radius:7px;background:var(--fg);color:var(--surface)">${esc(activeProb.id)}</span>
              <span class="diff-pill ${esc(activeProb.difficulty)}">${esc(activeProb.diffLabel)}</span>
              <span class="source-tag">Slide ${esc(String(activeProb.slideId).padStart(2, '0'))}</span>
              <span class="source-tag">🏛️ ${esc(activeProb.source)}</span>
            </div>

            ${
              activeProb.topicId
                ? `<button type="button" class="btn sm ghost" data-jump-back-theory="${esc(activeProb.topicId)}" title="Mở bài lý thuyết tương ứng ở Tab 1">
                    📖 Xem Lý thuyết Mục ${esc(activeProb.topicId.replace('-', '.'))}
                  </button>`
                : ''
            }
          </div>

          <h1 class="prob-title">${esc(activeProb.title)}</h1>

          <div class="prob-statement">${activeProb.statementHtml}</div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:18px">
            <div style="font-family:var(--font-ui);font-size:12.6px;font-weight:750;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent-strong)">
              🧭 Hướng dẫn giải mở dần 4 cấp (Nên tự giải trước khi mở)
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn sm ghost" id="btnExpandAllHints">${openSet.size === 4 ? 'Thu gọn gợi ý' : 'Mở cả 4 tầng'}</button>
            </div>
          </div>

          <div class="hints-stack">
            ${tiers
              .map((tr) => {
                const isOpen = openSet.has(tr.tier);
                return `
                  <div class="hint-card">
                    <button type="button" class="hint-card-head" data-toggle-hint="${tr.tier}">
                      <span style="display:flex;align-items:center;gap:8px">
                        <span class="hint-tier-badge">${esc(tr.badge)}</span>
                        <span>${esc(tr.title)}</span>
                      </span>
                      <span style="color:var(--mut);font-size:12px">${isOpen ? '▲ Ẩn' : '▼ Mở xem'}</span>
                    </button>
                    ${isOpen ? `<div class="hint-card-body">${tr.html}</div>` : ''}
                  </div>
                `;
              })
              .join('')}
          </div>

          <footer class="sheet-footer" style="margin-top:22px">
            <div>
              ${prevProb ? `<button type="button" class="btn sm" data-pick-prob="${esc(prevProb.id)}">‹ ${esc(prevProb.id)}: ${esc(prevProb.title.slice(0, 24))}…</button>` : '<span>Câu đầu danh sách</span>'}
            </div>
            <span>Câu ${curIdx + 1} / ${filtered.length}</span>
            <div>
              ${nextProb ? `<button type="button" class="btn sm primary" data-pick-prob="${esc(nextProb.id)}">${esc(nextProb.id)}: ${esc(nextProb.title.slice(0, 24))}… ›</button>` : '<span>Cuối danh sách</span>'}
            </div>
          </footer>
        </article>

        ${renderSubmissionPane(state, activeProb.id, false, activeProb, slideObj)}
      </div>
    </div>
  `;
}

export function getActivePracticeTarget(state) {
  if (state.practiceMode === 'custom') {
    const cur = state.customProblems.find((c) => c.id === state.selectedCustomId) || state.customProblems[0];
    return { isCustom: true, id: cur.id, item: cur };
  }
  const filtered = getFilteredProblems(state);
  let activeProb = PROBLEMS_BY_ID[state.selectedProblemId] || filtered[0] || ALL_PROBLEMS[0];
  if (filtered.length && !filtered.some((p) => p.id === activeProb.id)) {
    activeProb = filtered[0];
  }
  return { isCustom: false, id: activeProb.id, item: activeProb };
}

export function bindPracticeView(state, persist, rerender, refreshFilesAndRender, showToast, onJumpTheory) {
  const leftPane = document.getElementById('practiceLeftPane');
  if (leftPane) renderLatexInElement(leftPane);

  const { isCustom, id: targetId, item: currentItem } = getActivePracticeTarget(state);
  if (!isCustom && state.selectedProblemId !== targetId) {
    state.selectedProblemId = targetId;
  }

  document.querySelectorAll('[data-practice-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.practiceMode = b.dataset.practiceMode;
      persist();
      refreshFilesAndRender();
    });
  });

  document.getElementById('filterSlideSelect')?.addEventListener('change', (e) => {
    state.slideFilter = e.target.value;
    persist();
    refreshFilesAndRender();
  });

  document.getElementById('filterDiffSelect')?.addEventListener('change', (e) => {
    state.diffFilter = e.target.value;
    persist();
    refreshFilesAndRender();
  });

  document.getElementById('filterStatusSelect')?.addEventListener('change', (e) => {
    state.statusFilter = e.target.value;
    persist();
    refreshFilesAndRender();
  });

  const resetFilters = () => {
    state.slideFilter = 'all';
    state.diffFilter = 'all';
    state.statusFilter = 'all';
    persist();
    refreshFilesAndRender();
  };
  document.getElementById('btnResetFilters')?.addEventListener('click', resetFilters);
  document.getElementById('btnResetFiltersEmpty')?.addEventListener('click', resetFilters);

  document.querySelectorAll('[data-pick-prob]').forEach((b) => {
    b.addEventListener('click', () => {
      state.selectedProblemId = b.dataset.pickProb;
      persist();
      refreshFilesAndRender();
    });
  });

  document.querySelectorAll('[data-jump-back-theory]').forEach((b) => {
    b.addEventListener('click', () => {
      onJumpTheory(b.dataset.jumpBackTheory);
    });
  });

  document.querySelectorAll('[data-toggle-hint]').forEach((b) => {
    b.addEventListener('click', () => {
      const tier = Number(b.dataset.toggleHint);
      const cur = new Set(state.openHints[targetId] || []);
      if (cur.has(tier)) cur.delete(tier);
      else cur.add(tier);
      state.openHints[targetId] = Array.from(cur);
      persist();
      rerender();
    });
  });

  document.getElementById('btnExpandAllHints')?.addEventListener('click', () => {
    const cur = new Set(state.openHints[targetId] || []);
    state.openHints[targetId] = cur.size === 4 ? [] : [1, 2, 3, 4];
    persist();
    rerender();
  });

  // Custom problem controls
  document.querySelectorAll('[data-pick-custom]').forEach((b) => {
    b.addEventListener('click', () => {
      state.selectedCustomId = b.dataset.pickCustom;
      persist();
      refreshFilesAndRender();
    });
  });

  document.getElementById('btnAddNewCustom')?.addEventListener('click', () => {
    const nextNum = state.customProblems.length + 1;
    const newId = `CUS-${String(nextNum).padStart(2, '0')}`;
    state.customProblems.push({
      id: newId,
      title: `Bài tập tự thêm #${nextNum}`,
      slideId: '1',
      promptText: '',
      createdAt: Date.now(),
    });
    state.selectedCustomId = newId;
    persist();
    refreshFilesAndRender();
  });

  document.getElementById('btnDeleteCustom')?.addEventListener('click', async () => {
    if (state.customProblems.length <= 1) return;
    await clearFilesForProblem(targetId);
    state.customProblems = state.customProblems.filter((c) => c.id !== targetId);
    state.selectedCustomId = state.customProblems[0].id;
    persist();
    refreshFilesAndRender();
  });

  document.getElementById('customTitleInput')?.addEventListener('input', (e) => {
    if (isCustom && currentItem) {
      currentItem.title = e.target.value;
      persist();
    }
  });

  document.getElementById('customSlideSelect')?.addEventListener('change', (e) => {
    if (isCustom && currentItem) {
      currentItem.slideId = e.target.value;
      persist();
    }
  });

  document.getElementById('customPromptInput')?.addEventListener('input', (e) => {
    if (isCustom && currentItem) {
      currentItem.promptText = e.target.value;
      persist();
    }
  });

  document.getElementById('btnPickPromptImg')?.addEventListener('click', () => {
    document.getElementById('promptImgInput')?.click();
  });

  document.getElementById('promptImgInput')?.addEventListener('change', async (e) => {
    if (!e.target.files?.length) return;
    await addFilesForProblem(targetId, e.target.files, 'prompt_img');
    showToast('Đã đính kèm ảnh/PDF đề bài!');
    refreshFilesAndRender();
  });

  // Submission files upload & drag-drop
  const dropzone = document.getElementById('workDropzone');
  const fileInp = document.getElementById('workFileInput');

  dropzone?.addEventListener('click', () => fileInp?.click());
  fileInp?.addEventListener('change', async (e) => {
    if (!e.target.files?.length) return;
    const added = await addFilesForProblem(targetId, e.target.files, 'work');
    if (added.length) {
      if (!state.problemStatus[targetId] || state.problemStatus[targetId] === 'todo') {
        state.problemStatus[targetId] = 'working';
        persist();
      }
      showToast(`Đã tải lên ${added.length} file bài làm!`);
      refreshFilesAndRender();
    }
  });

  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('is-dragover');
  });
  dropzone?.addEventListener('dragleave', () => {
    dropzone.classList.remove('is-dragover');
  });
  dropzone?.addEventListener('drop', async (e) => {
    e.preventDefault();
    dropzone.classList.remove('is-dragover');
    if (!e.dataTransfer?.files?.length) return;
    const added = await addFilesForProblem(targetId, e.dataTransfer.files, 'work');
    if (added.length) {
      if (!state.problemStatus[targetId] || state.problemStatus[targetId] === 'todo') {
        state.problemStatus[targetId] = 'working';
        persist();
      }
      showToast(`Đã thêm ${added.length} file bài làm!`);
      refreshFilesAndRender();
    }
  });

  document.querySelectorAll('[data-del-file]').forEach((b) => {
    b.addEventListener('click', async () => {
      await deleteFileById(b.dataset.delFile);
      refreshFilesAndRender();
    });
  });

  document.getElementById('btnClearAllWorkFiles')?.addEventListener('click', async () => {
    await clearFilesForProblem(targetId);
    showToast('Đã xóa file đính kèm của câu này.');
    refreshFilesAndRender();
  });

  document.querySelectorAll('[data-zoom-src]').forEach((img) => {
    img.addEventListener('click', () => {
      state.lightboxSrc = img.dataset.zoomSrc;
      state.lightboxTitle = img.dataset.zoomTitle || '';
      rerender();
    });
  });

  document.querySelectorAll('[data-open-pdf]').forEach((el) => {
    el.addEventListener('click', () => {
      const f = (state.currentFiles || []).find((x) => x.id === el.dataset.openPdf);
      if (f?.dataUrl) {
        const win = window.open();
        if (win) {
          win.document.write(
            `<title>${esc(f.name)}</title><iframe src="${f.dataUrl}" style="position:fixed;inset:0;width:100%;height:100%;border:none"></iframe>`
          );
        }
      }
    });
  });

  document.querySelectorAll('[data-copy-img]').forEach((b) => {
    b.addEventListener('click', async () => {
      const f = (state.currentFiles || []).find((x) => x.id === b.dataset.copyImg);
      if (!f?.dataUrl) return;
      try {
        await copyDataUrlImageToClipboard(f.dataUrl);
        showToast(`📋 Đã copy ảnh "${f.name}" vào Clipboard — sang Gemini nhấn Cmd+V để dán ngay!`);
      } catch (err) {
        showToast(`⚠️ ${err.message || 'Không thể copy ảnh tự động, hãy kéo-thả file vào Gemini.'}`);
      }
    });
  });

  // Student note & status
  document.getElementById('studentNoteInput')?.addEventListener('input', (e) => {
    state.problemNotes[targetId] = e.target.value;
    persist();
  });

  document.getElementById('chkIncludeAnswer')?.addEventListener('change', (e) => {
    state.includeAnswerInPrompt = e.target.checked;
    persist();
  });

  document.getElementById('btnOpenGemConfigFromPane')?.addEventListener('click', () => {
    state.settingsOpen = true;
    rerender();
  });

  const makeCurrentPrompt = () => {
    const slideObj = SLIDES.find((s) => String(s.id) === String(currentItem?.slideId));
    return buildUetGradingPrompt({
      problem: currentItem,
      slideTitle: slideObj ? slideObj.title : '',
      studentNote: state.problemNotes[targetId] || '',
      files: state.currentFiles || [],
      includeAnswer: state.includeAnswerInPrompt,
      isCustom,
    });
  };

  document.getElementById('btnPreviewPrompt')?.addEventListener('click', () => {
    state.promptPreviewText = makeCurrentPrompt();
    rerender();
  });

  document.getElementById('btnRecopyPromptQuick')?.addEventListener('click', async () => {
    const prompt = makeCurrentPrompt();
    await copyTextToClipboard(prompt);
    showToast('📋 Đã copy lại Prompt chấm bài vào Clipboard!');
  });

  document.getElementById('btnCheckOnGemini')?.addEventListener('click', async () => {
    const prompt = makeCurrentPrompt();
    const gemUrl = getEffectiveGeminiUrl(state);
    // Open window synchronously within click gesture so popup blocker never blocks it!
    window.open(gemUrl, '_blank', 'noopener,noreferrer');
    await copyTextToClipboard(prompt);

    if (!state.problemStatus[targetId] || state.problemStatus[targetId] === 'todo') {
      state.problemStatus[targetId] = 'working';
    }
    state.lastCheckedProblemId = targetId;
    persist();
    showToast('✨ Đã copy Prompt vào Clipboard & mở Gemini Web! Nhấn Cmd+V (Ctrl+V) trên Gemini để dán.');
    rerender();
  });

  document.querySelectorAll('[data-set-status]').forEach((b) => {
    b.addEventListener('click', () => {
      state.problemStatus[targetId] = b.dataset.setStatus;
      persist();
      rerender();
    });
  });

  document.getElementById('scoreSelfInput')?.addEventListener('input', (e) => {
    state.problemScores[targetId] = e.target.value.trim();
    if (state.problemScores[targetId] && (!state.problemStatus[targetId] || state.problemStatus[targetId] === 'todo')) {
      state.problemStatus[targetId] = 'done';
    }
    persist();
  });
}
