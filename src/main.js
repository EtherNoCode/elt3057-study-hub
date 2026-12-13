import {
  scrollTopInstant,
  esc,
  copyTextToClipboard,
  copyDataUrlImageToClipboard,
} from './core/dom.js';
import { createAppState } from './core/state.js';
import {
  getFilesForProblem,
  addFilesForProblem,
  getProblemFileCounts,
} from './core/storage-idb.js';
import { DEFAULT_GEMINI_URL } from './core/gemini.js';
import { TOPICS, ORDERED_TOPIC_IDS } from '../data/slides-tree.js';
import { ALL_PROBLEMS } from '../data/problems/index.js';
import {
  renderTopBar,
  renderBookSidebar,
  renderSearchModal,
  renderSettingsModal,
  renderPromptPreviewModal,
  renderLightboxModal,
} from './ui/shell.js';
import { renderEbookView, bindEbookView, stepBookPage, clearBookReadTimer } from './ui/ebook-view.js';
import {
  renderPracticeView,
  bindPracticeView,
  getActivePracticeTarget,
} from './ui/practice-view.js';
import { renderExtrasView, bindExtrasView } from './ui/extras-view.js';

function isTypingTarget(el) {
  if (!el || !el.tagName) return false;
  const tag = el.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
}

async function boot() {
  const firstTopicId = ORDERED_TOPIC_IDS[0] || '1-1';
  const firstProbId = ALL_PROBLEMS[0]?.id || 'TL-01';
  const { state, persist } = createAppState(firstTopicId, firstProbId);

  if (!TOPICS[state.topicId]) state.topicId = firstTopicId;
  document.documentElement.setAttribute('data-theme', state.theme);

  const root = document.getElementById('app');
  let toastTimer = null;

  function showToast(msg) {
    state.toastMessage = msg;
    const existing = document.getElementById('completionToast');
    if (existing) {
      existing.textContent = msg;
    } else {
      const div = document.createElement('div');
      div.className = 'completion-toast';
      div.id = 'completionToast';
      div.textContent = msg;
      document.querySelector('.app-shell')?.appendChild(div);
    }
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      state.toastMessage = '';
      document.getElementById('completionToast')?.remove();
    }, 3800);
  }

  async function syncPracticeFiles() {
    state.fileCounts = await getProblemFileCounts();
    const { id } = getActivePracticeTarget(state);
    state.currentFiles = id ? await getFilesForProblem(id) : [];
  }

  async function refreshFilesAndRender() {
    await syncPracticeFiles();
    render();
  }

  function jumpToProblem(problemId) {
    state.practiceMode = 'bank';
    state.selectedProblemId = problemId;
    state.slideFilter = 'all';
    state.diffFilter = 'all';
    state.statusFilter = 'all';
    state.activeTab = 'practice';
    persist();
    refreshFilesAndRender().then(() => scrollTopInstant());
  }

  function jumpToSlideProblems(slideId) {
    state.practiceMode = 'bank';
    state.slideFilter = String(slideId);
    state.diffFilter = 'all';
    state.statusFilter = 'all';
    const first = ALL_PROBLEMS.find((p) => String(p.slideId) === String(slideId));
    if (first) state.selectedProblemId = first.id;
    state.activeTab = 'practice';
    persist();
    refreshFilesAndRender().then(() => scrollTopInstant());
  }

  function jumpToTheoryTopic(topicId) {
    if (TOPICS[topicId]) {
      state.topicId = topicId;
      state.activeTab = 'book';
      persist();
      render();
      scrollTopInstant();
    }
  }

  function renderMainContent() {
    if (state.activeTab === 'practice') return renderPracticeView(state);
    if (state.activeTab === 'extras') return renderExtrasView(state);
    return renderEbookView(state);
  }

  function render() {
    if (state.activeTab !== 'book') clearBookReadTimer();

    root.innerHTML = `
      <div class="app-shell">
        ${renderTopBar(state)}
        <div class="workspace-body">
          ${renderBookSidebar(state)}
          <main class="main-stage">${renderMainContent()}</main>
        </div>
        ${state.toastMessage ? `<div class="completion-toast" id="completionToast">${esc(state.toastMessage)}</div>` : ''}
        ${renderSearchModal(state)}
        ${renderSettingsModal(state)}
        ${renderPromptPreviewModal(state)}
        ${renderLightboxModal(state)}
      </div>
    `;

    bindShellEvents();

    if (state.activeTab === 'book') {
      bindEbookView(state, persist, render, jumpToProblem, jumpToSlideProblems);
    } else if (state.activeTab === 'practice') {
      bindPracticeView(state, persist, render, refreshFilesAndRender, showToast, jumpToTheoryTopic);
    } else if (state.activeTab === 'extras') {
      bindExtrasView(state, persist, render, jumpToSlideProblems);
    }

    if (state.searchOpen) {
      const inp = document.getElementById('globalSearchInput');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    }
  }

  function bindShellEvents() {
    document.querySelectorAll('[data-switch-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        const nextTab = b.dataset.switchTab;
        state.activeTab = nextTab;
        persist();
        if (nextTab === 'practice') {
          refreshFilesAndRender().then(() => scrollTopInstant());
        } else {
          render();
          scrollTopInstant();
        }
      });
    });

    document.getElementById('btnToggleSidebar')?.addEventListener('click', () => {
      state.sidebarOpen = !state.sidebarOpen;
      persist();
      render();
    });

    document.querySelector('.book-sidebar')?.querySelectorAll('[data-pick-topic]').forEach((b) => {
      b.addEventListener('click', () => {
        state.topicId = b.dataset.pickTopic;
        state.activeTab = 'book';
        persist();
        render();
        scrollTopInstant();
      });
    });

    document.querySelectorAll('[data-finish]').forEach((d) => {
      d.addEventListener('click', () => {
        state.theme = d.dataset.finish;
        document.documentElement.setAttribute('data-theme', state.theme);
        persist();
        document.querySelectorAll('[data-finish]').forEach((x) => x.classList.toggle('active', x.dataset.finish === state.theme));
      });
    });

    // Global Search Modal
    document.getElementById('btnOpenSearch')?.addEventListener('click', () => {
      state.searchOpen = true;
      render();
    });
    document.getElementById('btnCloseSearch')?.addEventListener('click', () => {
      state.searchOpen = false;
      render();
    });
    document.getElementById('searchModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'searchModalBackdrop') {
        state.searchOpen = false;
        render();
      }
    });
    document.getElementById('globalSearchInput')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      render();
    });
    document.querySelectorAll('[data-search-kind]').forEach((row) => {
      row.addEventListener('click', () => {
        const kind = row.dataset.searchKind;
        const id = row.dataset.searchId;
        state.searchOpen = false;
        if (kind === 'topic') {
          jumpToTheoryTopic(id);
        } else if (kind === 'problem') {
          jumpToProblem(id);
        }
      });
    });

    // Settings Modal (Gemini Web / Gem URL)
    document.getElementById('btnOpenSettings')?.addEventListener('click', () => {
      state.settingsOpen = true;
      render();
    });
    document.getElementById('btnCloseSettings')?.addEventListener('click', () => {
      state.settingsOpen = false;
      render();
    });
    document.getElementById('settingsModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'settingsModalBackdrop') {
        state.settingsOpen = false;
        render();
      }
    });
    document.getElementById('btnResetGeminiUrl')?.addEventListener('click', () => {
      const inp = document.getElementById('geminiUrlInput');
      if (inp) inp.value = DEFAULT_GEMINI_URL;
    });
    document.getElementById('btnSaveSettings')?.addEventListener('click', () => {
      const inp = document.getElementById('geminiUrlInput');
      const chk = document.getElementById('chkSettingIncludeAns');
      state.geminiUrl = (inp?.value || '').trim() || DEFAULT_GEMINI_URL;
      if (chk) state.includeAnswerInPrompt = chk.checked;
      state.settingsOpen = false;
      persist();
      showToast('✨ Đã lưu cấu hình đường dẫn Gemini!');
      render();
    });

    // Prompt Preview Modal
    document.getElementById('btnClosePromptModal')?.addEventListener('click', () => {
      state.promptPreviewText = '';
      render();
    });
    document.getElementById('promptModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'promptModalBackdrop') {
        state.promptPreviewText = '';
        render();
      }
    });
    document.getElementById('btnCopyPromptFromModal')?.addEventListener('click', async () => {
      await copyTextToClipboard(state.promptPreviewText);
      showToast('📋 Đã copy Prompt vào Clipboard!');
    });

    // Image Lightbox Modal
    document.getElementById('btnCloseLightbox')?.addEventListener('click', () => {
      state.lightboxSrc = '';
      render();
    });
    document.getElementById('lightboxBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'lightboxBackdrop') {
        state.lightboxSrc = '';
        render();
      }
    });
    document.getElementById('btnCopyLightboxImg')?.addEventListener('click', async () => {
      try {
        await copyDataUrlImageToClipboard(state.lightboxSrc);
        showToast('📋 Đã copy ảnh vào Clipboard — sang Gemini nhấn Cmd+V!');
      } catch (err) {
        showToast(`⚠️ ${err.message}`);
      }
    });
  }

  // Paste image directly from Clipboard (Cmd+V / Ctrl+V) when in Practice Tab
  window.addEventListener('paste', async (e) => {
    if (state.activeTab !== 'practice') return;
    const items = Array.from(e.clipboardData?.items || []);
    const imgFiles = items
      .filter((it) => it.kind === 'file' && (it.type.startsWith('image/') || it.type === 'application/pdf'))
      .map((it) => it.getAsFile())
      .filter(Boolean);
    if (!imgFiles.length) return;

    e.preventDefault();
    const { id: targetId } = getActivePracticeTarget(state);
    if (!targetId) return;
    const added = await addFilesForProblem(targetId, imgFiles, 'work');
    if (added.length) {
      if (!state.problemStatus[targetId] || state.problemStatus[targetId] === 'todo') {
        state.problemStatus[targetId] = 'working';
        persist();
      }
      showToast(`📸 Đã dán trực tiếp ${added.length} ảnh từ Clipboard vào bài làm!`);
      refreshFilesAndRender();
    }
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      state.searchOpen = !state.searchOpen;
      render();
      return;
    }

    if (e.key === 'Escape') {
      if (state.lightboxSrc || state.promptPreviewText || state.settingsOpen || state.searchOpen) {
        state.lightboxSrc = '';
        state.promptPreviewText = '';
        state.settingsOpen = false;
        state.searchOpen = false;
        render();
        return;
      }
    }

    if (state.activeTab === 'practice' && state.practiceMode === 'bank' && !state.searchOpen) {
      const { id: targetId } = getActivePracticeTarget(state);
      if (e.altKey && e.key.toLowerCase() === 'h' && targetId) {
        e.preventDefault();
        const cur = new Set(state.openHints[targetId] || []);
        for (const tier of [1, 2, 3, 4]) {
          if (!cur.has(tier)) {
            cur.add(tier);
            break;
          }
        }
        state.openHints[targetId] = Array.from(cur);
        persist();
        render();
        return;
      }
      if ((e.altKey && e.key.toLowerCase() === 'a') && targetId) {
        e.preventDefault();
        const cur = new Set(state.openHints[targetId] || []);
        state.openHints[targetId] = cur.has(4) ? [] : [1, 2, 3, 4];
        persist();
        render();
        return;
      }
    }

    if (e.altKey || e.ctrlKey || e.metaKey || isTypingTarget(e.target) || state.searchOpen) return;

    if (state.activeTab === 'book') {
      if (e.key === 'ArrowRight') {
        if (state.topicId) state.readTopics.add(state.topicId);
        if (stepBookPage(state, 1)) {
          e.preventDefault();
          persist();
          render();
          scrollTopInstant();
        }
      } else if (e.key === 'ArrowLeft' && stepBookPage(state, -1)) {
        e.preventDefault();
        persist();
        render();
        scrollTopInstant();
      }
    }
  });

  await syncPracticeFiles();
  render();

  window.addEventListener('load', () => {
    if (window.katex) render();
  });
}

boot();
