const STORAGE_KEY = 'elt3057_studio_state_v1';

export function createAppState(defaultTopicId = '1-1', defaultProblemId = 'TL-01') {
  let saved = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw) || {};
  } catch {
    saved = {};
  }

  const defaultCustom = [
    {
      id: 'CUS-01',
      title: 'Bài tập tự thêm #1',
      slideId: '1',
      promptText: '',
      createdAt: Date.now(),
    },
  ];

  const customProblems = Array.isArray(saved.customProblems) && saved.customProblems.length
    ? saved.customProblems
    : defaultCustom;

  const state = {
    theme: saved.theme || 'white-titanium',
    activeTab: saved.activeTab || 'book',
    sidebarOpen: saved.sidebarOpen !== false,
    bookMode: saved.bookMode || 'split',
    topicId: saved.topicId || defaultTopicId,
    readTopics: new Set(Array.isArray(saved.readTopics) ? saved.readTopics : []),

    // Tab 2: Practice & Gemini Grader
    practiceMode: saved.practiceMode || 'bank', // 'bank' | 'custom'
    selectedProblemId: saved.selectedProblemId || defaultProblemId,
    slideFilter: saved.slideFilter || 'all',
    diffFilter: saved.diffFilter || 'all',
    statusFilter: saved.statusFilter || 'all',
    openHints: saved.openHints && typeof saved.openHints === 'object' ? saved.openHints : {},
    problemStatus: saved.problemStatus && typeof saved.problemStatus === 'object' ? saved.problemStatus : {},
    problemScores: saved.problemScores && typeof saved.problemScores === 'object' ? saved.problemScores : {},
    problemNotes: saved.problemNotes && typeof saved.problemNotes === 'object' ? saved.problemNotes : {},

    // Custom user-uploaded external problems
    customProblems,
    selectedCustomId: saved.selectedCustomId || customProblems[0].id,

    // Gemini Web integration preferences
    geminiUrl: saved.geminiUrl || 'https://gemini.google.com/app',
    includeAnswerInPrompt: saved.includeAnswerInPrompt !== false,

    // Tab 3: Extras sub-section
    extrasSub: saved.extrasSub || 'all',
    cheatSlideFilter: saved.cheatSlideFilter || 'all',

    // Transient UI state (not persisted)
    fileCounts: {},
    currentFiles: [],
    searchOpen: false,
    searchQuery: '',
    settingsOpen: false,
    promptPreviewText: '',
    lightboxSrc: '',
    lightboxTitle: '',
    lastCheckedProblemId: '',
    toastMessage: '',
  };

  function persist() {
    try {
      const payload = {
        theme: state.theme,
        activeTab: state.activeTab,
        sidebarOpen: state.sidebarOpen,
        bookMode: state.bookMode,
        topicId: state.topicId,
        readTopics: Array.from(state.readTopics),
        practiceMode: state.practiceMode,
        selectedProblemId: state.selectedProblemId,
        slideFilter: state.slideFilter,
        diffFilter: state.diffFilter,
        statusFilter: state.statusFilter,
        openHints: state.openHints,
        problemStatus: state.problemStatus,
        problemScores: state.problemScores,
        problemNotes: state.problemNotes,
        customProblems: state.customProblems,
        selectedCustomId: state.selectedCustomId,
        geminiUrl: state.geminiUrl,
        includeAnswerInPrompt: state.includeAnswerInPrompt,
        extrasSub: state.extrasSub,
        cheatSlideFilter: state.cheatSlideFilter,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn('Persist state warning:', err);
    }
  }

  return { state, persist };
}
