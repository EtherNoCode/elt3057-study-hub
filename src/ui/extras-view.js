import { esc } from '../core/dom.js';
import { renderLatexInElement } from '../core/latex.js';
import { FORMULA_CARDS, TOP_15_TRAPS, Q_FUNCTION_TABLE } from '../../data/cheatsheet-data.js';

export function renderExtrasView(state) {
  const sub = state.extrasSub || 'all';
  const slideFilter = state.cheatSlideFilter || 'all';

  const filteredCards = FORMULA_CARDS.filter(
    (c) => slideFilter === 'all' || String(c.slideId) === String(slideFilter)
  );

  return `
    <div id="extrasRootEl" style="max-width:1280px;margin:0 auto;display:grid;gap:18px">
      <div class="studio-header">
        <div class="studio-row">
          <div class="filter-group">
            <button type="button" class="btn sm ${sub === 'all' ? 'active' : ''}" data-extras-sub="all">⚡ Toàn bộ Phụ lục</button>
            <button type="button" class="btn sm ${sub === 'formulas' ? 'active' : ''}" data-extras-sub="formulas">📐 Cheat Sheet 13 Slide</button>
            <button type="button" class="btn sm ${sub === 'traps' ? 'active' : ''}" data-extras-sub="traps">🚨 Top 15 Bẫy Phòng Thi</button>
            <button type="button" class="btn sm ${sub === 'qtable' ? 'active' : ''}" data-extras-sub="qtable">📊 Bảng tra Q(x) &amp; Quy đổi dB</button>
          </div>

          ${
            sub === 'all' || sub === 'formulas'
              ? `<div class="filter-group">
                  <span style="font-size:12.3px;color:var(--mut);font-weight:600">Lọc Slide:</span>
                  <select id="cheatSlideSelect" class="studio-select">
                    <option value="all" ${slideFilter === 'all' ? 'selected' : ''}>Tất cả 13 Slide</option>
                    ${FORMULA_CARDS.map(
                      (c) => `<option value="${esc(c.slideId)}" ${String(slideFilter) === String(c.slideId) ? 'selected' : ''}>Slide ${String(c.slideId).padStart(2, '0')} — ${esc(c.title)}</option>`
                    ).join('')}
                  </select>
                </div>`
              : ''
          }
        </div>
      </div>

      ${
        sub === 'all' || sub === 'formulas'
          ? `
        <section>
          <div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;margin-bottom:10px">
            <h2 style="margin:0;font-size:22px">📐 Master Formula Cheat Sheet — Chuẩn Cây 13 Slide UET</h2>
            <span style="font-family:var(--font-ui);font-size:12.4px;color:var(--mut)">Bấm vào nhãn bài tập ở mỗi thẻ để nhảy sang luyện tự luận</span>
          </div>
          <div class="cs-grid">
            ${filteredCards
              .map(
                (card) => `
              <article class="cs-card">
                <div class="cs-card-head">
                  <div style="display:flex;align-items:center;gap:8px">
                    <span class="sb-slide-tag">Slide ${String(card.slideId).padStart(2, '0')}</span>
                    <span style="font-weight:750;font-size:14.4px">${esc(card.title)}</span>
                  </div>
                  <button type="button" class="btn sm ghost" data-cheat-jump-slide="${esc(card.slideId)}" title="Làm bài tập tự luận của Slide này">
                    Bài tập →
                  </button>
                </div>
                <ul class="cs-list">
                  ${card.items.map((it) => `<li>${it}</li>`).join('')}
                </ul>
              </article>`
              )
              .join('')}
          </div>
        </section>`
          : ''
      }

      ${
        sub === 'all' || sub === 'traps'
          ? `
        <section class="book-sheet">
          <div class="sheet-running-head">
            <span>Phụ lục Chống Mất Điểm Đáng Tiếc · ELT 3057</span>
            <span>Đúc kết từ 4 Đề Giữa kỳ, Đề Cuối kỳ UET &amp; UETCHIP</span>
          </div>
          <h2 class="sheet-title" style="font-size:24px">🚨 Top 15 Bẫy Thi Hay Mất Điểm Nhất Môn Truyền Thông Số &amp; Mã Hóa</h2>
          <div style="display:grid;gap:11px;margin-top:14px">
            ${TOP_15_TRAPS.map(
              (t) => `
              <div style="padding:14px 17px;border-radius:12px;background:var(--surface-sub);border:1px solid var(--bd-strong);border-left:4px solid var(--ink-err)">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                  <div style="font-family:var(--font-ui);font-weight:750;font-size:14.4px;color:var(--fg)">
                    #${esc(t.num)}. ${esc(t.title)}
                  </div>
                  <span class="source-tag">${esc(t.slideRef)}</span>
                </div>
                <div style="font-size:15.4px;line-height:1.68;color:var(--fg-body)">${t.ruleHtml}</div>
              </div>`
            ).join('')}
          </div>
        </section>`
          : ''
      }

      ${
        sub === 'all' || sub === 'qtable'
          ? `
        <section class="book-sheet">
          <div class="sheet-running-head">
            <span>Bảng Tra Nhanh Phòng Thi Tự Luận Không Tài Liệu</span>
            <span>Hàm $Q(x)$, $\\text{erfc}(u)$ &amp; Mốc Quy Đổi dB</span>
          </div>
          <h2 class="sheet-title" style="font-size:24px">📊 Bảng Tra Nhanh Hàm $Q(x)$ &amp; Các Mốc $E_b/N_0$ Kinh Điển</h2>
          <p style="margin:0 0 12px;color:var(--fg-body)">
            Liên hệ chuẩn với hàm bù sai số: $Q(x) = \\frac{1}{2}\\text{erfc}\\left(\\frac{x}{\\sqrt{2}}\\right) \\iff \\text{erfc}(u) = 2Q(\\sqrt{2}u)$.
            Với BPSK / QPSK / 2-PAM đối cực trong AWGN: $P_b = Q\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right) \\implies \\frac{E_b}{N_0} = \\frac{x^2}{2}$.
          </p>
          <div style="overflow-x:auto" class="book-prose">
            <table>
              <thead>
                <tr>
                  <th>Mục tiêu $P_b = Q(x)$</th>
                  <th>Đối số $x = Q^{-1}(P_b)$</th>
                  <th>$E_b/N_0 = x^2/2$ (Tuyến tính — BPSK/QPSK)</th>
                  <th>$E_b/N_0$ (dB — BPSK/QPSK)</th>
                  <th>$E_b/N_0$ (dB — BFSK trực giao, $+3\\text{ dB}$)</th>
                </tr>
              </thead>
              <tbody>
                ${Q_FUNCTION_TABLE.map(
                  (r) => `
                  <tr>
                    <td><b>${r.pb}</b></td>
                    <td><code>${esc(r.x)}</code></td>
                    <td>${r.ebn0Lin}</td>
                    <td><b>${esc(r.ebn0Db)}</b></td>
                    <td>${esc(r.bfskDb)}</td>
                  </tr>`
                ).join('')}
              </tbody>
            </table>
          </div>
          <div class="thm-box" style="margin-top:14px">
            <div class="thm-head">Mốc quy đổi dB nhẩm nhanh trong 2 giây</div>
            <div>
              $2 \\leftrightarrow +3.01\\text{ dB}$ · $4 \\leftrightarrow +6.02\\text{ dB}$ · $8 \\leftrightarrow +9.03\\text{ dB}$ ·
              $10 \\leftrightarrow +10\\text{ dB}$ · $0.5 \\leftrightarrow -3.01\\text{ dB}$ · $\\ln 2 \\approx 0.693 \\leftrightarrow -1.59\\text{ dB}$ (Giới hạn Shannon tuyệt đối).<br/>
              Đổi công suất: $P_{\\text{dBm}} = 10\\log_{10}(P_{\\text{mW}}) = 10\\log_{10}(P_{\\text{W}}) + 30$.
            </div>
          </div>
        </section>`
          : ''
      }
    </div>
  `;
}

export function bindExtrasView(state, persist, rerender, onJumpToSlideProblems) {
  const root = document.getElementById('extrasRootEl');
  if (root) renderLatexInElement(root);

  document.querySelectorAll('[data-extras-sub]').forEach((b) => {
    b.addEventListener('click', () => {
      state.extrasSub = b.dataset.extrasSub;
      persist();
      rerender();
    });
  });

  document.getElementById('cheatSlideSelect')?.addEventListener('change', (e) => {
    state.cheatSlideFilter = e.target.value;
    persist();
    rerender();
  });

  document.querySelectorAll('[data-cheat-jump-slide]').forEach((b) => {
    b.addEventListener('click', () => {
      onJumpToSlideProblems(b.dataset.cheatJumpSlide);
    });
  });
}
