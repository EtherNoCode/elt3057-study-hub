import { esc, scrollTopInstant } from '../core/dom.js';
import { renderLatexInElement } from '../core/latex.js';
import { TOPICS, ORDERED_TOPIC_IDS } from '../../data/slides-tree.js';
import { getProblemsForSlide, getProblemsForTopic } from '../../data/problems/index.js';

let readTimerId = null;

export function clearBookReadTimer() {
  if (readTimerId) {
    clearTimeout(readTimerId);
    readTimerId = null;
  }
}

export function stepBookPage(state, delta) {
  const cur = TOPICS[state.topicId] || TOPICS[ORDERED_TOPIC_IDS[0]];
  if (!cur) return false;
  if (delta > 0 && cur.nextTopicId) {
    state.topicId = cur.nextTopicId;
    return true;
  }
  if (delta < 0 && cur.prevTopicId) {
    state.topicId = cur.prevTopicId;
    return true;
  }
  return false;
}

function renderCompanionPanel(topic, state, slideProbs) {
  const formulas = topic.quickFormulas || [];
  const recipe = topic.examRecipe || [];

  return `
    <aside class="companion-col" id="companionPanelEl" aria-label="Sổ tay công thức & Phác đồ giải bài tập nhanh">
      <div class="companion-head">
        <span>📐 Tóm tắt Công thức &amp; Phác đồ Thi</span>
        <span style="color:var(--mut);font-size:11.6px">Slide ${esc(topic.slideId)}</span>
      </div>

      <div class="companion-body">
        ${
          formulas.length
            ? `<div style="display:grid;gap:8px">
                <div style="font-family:var(--font-ui);font-size:11.8px;font-weight:750;text-transform:uppercase;letter-spacing:0.04em;color:var(--mut)">
                  Công thức bỏ túi mục ${esc(topic.code)}
                </div>
                ${formulas
                  .map(
                    (f) => `
                  <div class="comp-formula-item">
                    <div class="comp-formula-label">${esc(f.label)}</div>
                    <div style="font-size:14.8px;line-height:1.58">${f.tex}</div>
                  </div>`
                  )
                  .join('')}
              </div>`
            : ''
        }

        ${
          recipe.length
            ? `<div style="padding:12px 14px;border-radius:11px;background:var(--accent-soft);border:1px solid var(--bd-strong)">
                <div style="font-family:var(--font-ui);font-size:12px;font-weight:750;color:var(--accent-strong);text-transform:uppercase;margin-bottom:6px">
                  ⚡ Phác đồ giải bài tự luận
                </div>
                <ol style="margin:0;padding-left:18px;display:grid;gap:5px;font-size:14.2px;line-height:1.56">
                  ${recipe.map((step) => `<li>${step}</li>`).join('')}
                </ol>
              </div>`
            : ''
        }

        <div style="padding-top:8px;border-top:1px solid var(--bd);display:grid;gap:7px">
          <div style="font-family:var(--font-ui);font-size:12px;font-weight:700;color:var(--mut)">
            ✍️ Luyện ngay (${slideProbs.length} bài tự luận của Slide ${esc(topic.slideId)}):
          </div>
          <button type="button" class="btn sm accent" data-jump-slide-probs="${esc(topic.slideId)}" style="width:100%">
            Làm bài tập tự luận Slide ${esc(topic.slideId)} &amp; Check Gemini →
          </button>
        </div>
      </div>
    </aside>
  `;
}

export function renderEbookView(state) {
  const topic = TOPICS[state.topicId] || TOPICS[ORDERED_TOPIC_IDS[0]];
  if (!topic) {
    return `<div class="book-sheet">Đang tải dữ liệu bài học…</div>`;
  }

  const pageNum = ORDERED_TOPIC_IDS.indexOf(topic.id) + 1;
  const totalPages = ORDERED_TOPIC_IDS.length;
  const isRead = state.readTopics.has(topic.id);
  const readTotal = ORDERED_TOPIC_IDS.filter((id) => state.readTopics.has(id)).length;
  const prevT = topic.prevTopicId ? TOPICS[topic.prevTopicId] : null;
  const nextT = topic.nextTopicId ? TOPICS[topic.nextTopicId] : null;

  const topicProbs = getProblemsForTopic(topic.id);
  const slideProbs = getProblemsForSlide(topic.slideId);
  const slideDoneCount = slideProbs.filter((p) => state.problemStatus[p.id] === 'done').length;

  const spreadClass = state.bookMode === 'book-only' ? 'mode-book-only' : '';

  return `
    <div class="ebook-toolbar">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <button type="button" class="btn sm ${state.bookMode === 'split' ? 'active' : ''}" data-bookmode="split">Sách + Khung Công thức</button>
        <button type="button" class="btn sm ${state.bookMode === 'book-only' ? 'active' : ''}" data-bookmode="book-only">Chỉ trang sách rộng</button>
        <button type="button" class="btn sm accent" data-jump-slide-probs="${esc(topic.slideId)}">
          ✍️ Bài tập Slide ${esc(topic.slideId)} (${slideDoneCount}/${slideProbs.length}) →
        </button>
      </div>
      <div style="font-family:var(--font-ui);font-size:12.4px;color:var(--mut)">
        Phím <span class="kbd">←</span> <span class="kbd">→</span> lật trang · Đã đọc <b>${readTotal}/${totalPages}</b> bài
      </div>
    </div>

    <div class="ebook-spread ${spreadClass}">
      <article class="book-sheet" id="bookSheetEl">
        <div class="sheet-running-head">
          <span>Slide ${esc(String(topic.slideId).padStart(2, '0'))} · ${esc(topic.slideTitle)}</span>
          <div style="display:flex;align-items:center;gap:8px">
            <span>Bài ${pageNum} / ${totalPages}</span>
            <button type="button" class="btn sm ${isRead ? 'active' : ''}" id="btnToggleReadTopic">
              ${isRead ? '✓ Đã đọc bài này' : 'Đánh dấu đã đọc'}
            </button>
          </div>
        </div>

        <div class="source-ref-strip">
          ${topic.slideRef ? `<span class="source-tag">📑 Slide gốc: ${esc(topic.slideRef)}</span>` : ''}
          ${topic.proakisRef ? `<span class="source-tag">📘 Giáo trình Proakis–Salehi: ${esc(topic.proakisRef)}</span>` : ''}
          <span class="source-tag ${slideDoneCount > 0 ? 'is-ok' : ''}">✍️ Tự luận Slide ${esc(topic.slideId)}: ${slideDoneCount}/${slideProbs.length} bài hoàn thành</span>
        </div>

        <h1 class="sheet-title">${esc(topic.code)}. ${esc(topic.title)}</h1>

        ${
          topic.lead
            ? `<div class="curiosity-lead"><b>Trực giác cốt lõi:</b> ${topic.lead}</div>`
            : ''
        }

        ${
          topic.terms?.length
            ? `<details class="smart-drawer">
                <summary>🔑 Thuật ngữ Anh – Việt &amp; Bản chất vật lý trên trang (${topic.terms.length})</summary>
                <div class="smart-drawer-body" style="display:grid;gap:9px">
                  ${topic.terms
                    .map(
                      (tm) => `<div>
                        <code style="font-weight:700">${esc(tm.term)}</code> — <b>${esc(tm.vi)}</b>: ${tm.def}
                      </div>`
                    )
                    .join('')}
                </div>
              </details>`
            : ''
        }

        <div class="book-prose">${topic.lessonHtml}</div>

        <section class="exam-bridge-card">
          <div style="font-family:var(--font-ui);font-size:12.6px;font-weight:700;color:var(--accent-strong);text-transform:uppercase;letter-spacing:0.04em">
            ✍️ Luyện Bài tập Tự luận &amp; Chấm bài với Gemini Web (Slide ${esc(topic.slideId)})
          </div>
          <div class="chip-wrap">
            ${(topicProbs.length ? topicProbs : slideProbs)
              .map(
                (p) => `<button type="button" class="link-chip" data-jump-problem="${esc(p.id)}">
                  ✍️ <b>${esc(p.id)}</b> (${esc(p.diffLabel)}) · ${esc(p.title)}${state.problemStatus[p.id] === 'done' ? ' ✓' : ''} →
                </button>`
              )
              .join('')}
            <button type="button" class="link-chip" data-jump-slide-probs="${esc(topic.slideId)}">
              📚 Mở toàn bộ ${slideProbs.length} bài tự luận Slide ${esc(topic.slideId)} →
            </button>
          </div>
        </section>

        <footer class="sheet-footer">
          <div>${prevT ? `<button type="button" class="btn sm" data-pick-topic="${esc(prevT.id)}">‹ ${esc(prevT.code)}. ${esc(prevT.title.slice(0, 30))}</button>` : '<span>Đầu giáo trình</span>'}</div>
          <span>Mục ${esc(topic.code)} · Trang ${pageNum}/${totalPages}</span>
          <div>${nextT ? `<button type="button" class="btn sm primary" data-pick-topic="${esc(nextT.id)}">${esc(nextT.code)}. ${esc(nextT.title.slice(0, 30))} ›</button>` : `<button type="button" class="btn sm primary" data-switch-tab="practice">Sang Kho Bài tập Tự luận ›</button>`}</div>
        </footer>
      </article>

      ${state.bookMode === 'split' ? renderCompanionPanel(topic, state, slideProbs) : ''}
    </div>
  `;
}

export function bindEbookView(state, persist, rerender, onJumpToProblem, onJumpToSlideProblems) {
  clearBookReadTimer();
  const sheet = document.getElementById('bookSheetEl');
  if (sheet) renderLatexInElement(sheet);
  const comp = document.getElementById('companionPanelEl');
  if (comp) renderLatexInElement(comp);

  if (state.topicId && !state.readTopics.has(state.topicId)) {
    const viewingId = state.topicId;
    readTimerId = setTimeout(() => {
      if (state.activeTab === 'book' && state.topicId === viewingId) {
        state.readTopics.add(viewingId);
        persist();
        rerender();
      }
    }, 3500);
  }

  document.querySelectorAll('[data-bookmode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.bookMode = b.dataset.bookmode;
      persist();
      rerender();
    });
  });

  document.getElementById('btnToggleReadTopic')?.addEventListener('click', () => {
    if (state.readTopics.has(state.topicId)) {
      state.readTopics.delete(state.topicId);
    } else {
      state.readTopics.add(state.topicId);
    }
    persist();
    rerender();
  });

  document.querySelectorAll('[data-jump-problem]').forEach((b) => {
    b.addEventListener('click', () => {
      if (state.topicId) state.readTopics.add(state.topicId);
      onJumpToProblem(b.dataset.jumpProblem);
    });
  });

  document.querySelectorAll('[data-jump-slide-probs]').forEach((b) => {
    b.addEventListener('click', () => {
      if (state.topicId) state.readTopics.add(state.topicId);
      onJumpToSlideProblems(b.dataset.jumpSlideProbs);
    });
  });

  document.querySelectorAll('[data-pick-topic]').forEach((b) => {
    b.addEventListener('click', () => {
      state.topicId = b.dataset.pickTopic;
      persist();
      rerender();
      scrollTopInstant();
    });
  });
}
