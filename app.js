/* ==========================================================================
   Formula Sheet Builder — Application Logic
   Uses safe DOM APIs (createElement + textContent) with zero raw innerHTML.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "fsb_theme_v1",
    customFormulas: "fsb_custom_formulas_v1"
  };

  // Optional runtime configuration hook (never store real secrets client-side)
  const APP_CONFIG = Object.assign(
    {
      appName: "Formula Sheet Builder",
      enableCustomFormulas: true
    },
    window.APP_CONFIG || {}
  );

  const CHAPTERS = Array.isArray(window.FORMULA_DATABASE) ? window.FORMULA_DATABASE : [];

  // Application state
  const state = {
    subject: "All",
    activeChapterId: null,
    highlightedIndex: -1,
    currentMatches: [],
    sheetFilter: ""
  };

  // Cached DOM references
  const dom = {
    brandHomeBtn: document.getElementById("brand-home-btn"),
    totalChaptersBadge: document.getElementById("total-chapters-badge"),
    themeToggle: document.getElementById("theme-toggle"),
    subjectTabs: Array.from(document.querySelectorAll(".subject-tab")),
    searchForm: document.getElementById("search-form"),
    chapterInput: document.getElementById("chapter-input"),
    clearInputBtn: document.getElementById("clear-input-btn"),
    suggestionsList: document.getElementById("suggestions-list"),
    feedbackBox: document.getElementById("feedback-box"),
    quickSelectLabel: document.getElementById("quick-select-label"),
    chapterChips: document.getElementById("chapter-chips"),
    overviewSection: document.getElementById("overview-section"),
    overviewGrid: document.getElementById("overview-grid"),
    sheetSection: document.getElementById("sheet-section"),
    sheetSubjectBadge: document.getElementById("sheet-subject-badge"),
    sheetFormulaCount: document.getElementById("sheet-formula-count"),
    sheetTitle: document.getElementById("sheet-title"),
    sheetSummary: document.getElementById("sheet-summary"),
    sheetBody: document.getElementById("sheet-body"),
    sheetGeneratedDate: document.getElementById("sheet-generated-date"),
    formulaFilterInput: document.getElementById("formula-filter-input"),
    toggleCustomFormBtn: document.getElementById("toggle-custom-form-btn"),
    copySheetBtn: document.getElementById("copy-sheet-btn"),
    printSheetBtn: document.getElementById("print-sheet-btn"),
    resetSheetBtn: document.getElementById("reset-sheet-btn"),
    customFormulaPanel: document.getElementById("custom-formula-panel"),
    closeCustomFormBtn: document.getElementById("close-custom-form-btn"),
    cancelCustomFormBtn: document.getElementById("cancel-custom-form-btn"),
    customFormulaForm: document.getElementById("custom-formula-form"),
    customName: document.getElementById("custom-name"),
    customSubtopic: document.getElementById("custom-subtopic"),
    customExpression: document.getElementById("custom-expression"),
    customExplanation: document.getElementById("custom-explanation"),
    customVariables: document.getElementById("custom-variables"),
    customNote: document.getElementById("custom-note"),
    customFormError: document.getElementById("custom-form-error"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */

  function normalizeText(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/\s+/g, " ");
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function safeReadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Gracefully ignore storage quota / privacy mode restrictions
    }
  }

  function showToast(message) {
    if (toastTimer) clearTimeout(toastTimer);
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    toastTimer = setTimeout(function () {
      dom.toast.hidden = true;
    }, 2400);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fall through to legacy textarea fallback
      }
    }
    try {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.top = "-9999px";
      document.body.appendChild(helper);
      helper.select();
      const success = document.execCommand("copy");
      document.body.removeChild(helper);
      return success;
    } catch (_err) {
      return false;
    }
  }

  function getCustomFormulasMap() {
    const data = safeReadStorage(STORAGE_KEYS.customFormulas, {});
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  }

  function getCustomFormulasForChapter(chapterId) {
    const map = getCustomFormulasMap();
    const list = map[chapterId];
    return Array.isArray(list) ? list : [];
  }

  function saveCustomFormulasForChapter(chapterId, list) {
    const map = getCustomFormulasMap();
    map[chapterId] = list;
    safeWriteStorage(STORAGE_KEYS.customFormulas, map);
  }

  function countBuiltInFormulas(chapter) {
    return chapter.subtopics.reduce(function (total, group) {
      return total + group.formulas.length;
    }, 0);
  }

  function getFilteredChapters() {
    if (state.subject === "All") return CHAPTERS;
    return CHAPTERS.filter(function (ch) {
      return ch.subject === state.subject;
    });
  }

  function getChapterById(id) {
    return CHAPTERS.find(function (ch) {
      return ch.id === id;
    }) || null;
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    const isDark = resolved === "dark";
    dom.themeToggle.setAttribute("aria-pressed", String(isDark));
    dom.themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  function initTheme() {
    let saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEYS.theme);
    } catch (_err) {
      saved = null;
    }
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch (_err) {
      // Ignore storage errors
    }
  }

  /* ------------------------------------------------------------------------
     Chapter Search & Matching
     ------------------------------------------------------------------------ */

  function scoreChapterMatch(chapter, normalizedQuery) {
    if (!normalizedQuery) return 1;
    const title = normalizeText(chapter.chapter);
    const subject = normalizeText(chapter.subject);
    const aliases = (chapter.aliases || []).map(normalizeText);

    if (title === normalizedQuery) return 100;
    if (title.startsWith(normalizedQuery)) return 85;
    if (title.includes(normalizedQuery)) return 70;
    if (aliases.some(function (a) { return a === normalizedQuery; })) return 65;
    if (aliases.some(function (a) { return a.includes(normalizedQuery); })) return 55;
    if (subject.includes(normalizedQuery)) return 40;

    // Multi-word partial token match
    const tokens = normalizedQuery.split(" ").filter(Boolean);
    if (tokens.length > 1) {
      const searchable = [title, subject].concat(aliases, normalizeText(chapter.summary)).join(" ");
      const matchedTokens = tokens.filter(function (tok) {
        return searchable.includes(tok);
      });
      if (matchedTokens.length === tokens.length) return 50;
      if (matchedTokens.length > 0) return 20 + matchedTokens.length;
    }

    return 0;
  }

  function searchChapters(query, subjectScope) {
    const pool = subjectScope === "All"
      ? CHAPTERS
      : CHAPTERS.filter(function (ch) { return ch.subject === subjectScope; });

    const normalized = normalizeText(query);
    if (!normalized) return pool.slice();

    return pool
      .map(function (chapter) {
        return { chapter: chapter, score: scoreChapterMatch(chapter, normalized) };
      })
      .filter(function (item) { return item.score > 0; })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.chapter.chapter.localeCompare(b.chapter.chapter);
      })
      .map(function (item) { return item.chapter; });
  }

  /* ------------------------------------------------------------------------
     Feedback Banner
     ------------------------------------------------------------------------ */

  function hideFeedback() {
    dom.feedbackBox.hidden = true;
    clearNode(dom.feedbackBox);
    dom.feedbackBox.className = "feedback-box";
  }

  function showFeedback(message, type, suggestedChapters) {
    clearNode(dom.feedbackBox);
    dom.feedbackBox.className = "feedback-box" + (type ? " feedback-" + type : "");
    dom.feedbackBox.appendChild(createEl("div", "", message));

    if (Array.isArray(suggestedChapters) && suggestedChapters.length > 0) {
      const wrap = createEl("div", "feedback-suggestions");
      suggestedChapters.forEach(function (chapter) {
        const btn = createEl("button", "inline-chip-btn", chapter.chapter);
        btn.type = "button";
        btn.addEventListener("click", function () {
          selectChapter(chapter.id, true);
        });
        wrap.appendChild(btn);
      });
      dom.feedbackBox.appendChild(wrap);
    }

    dom.feedbackBox.hidden = false;
  }

  /* ------------------------------------------------------------------------
     Autocomplete Suggestions
     ------------------------------------------------------------------------ */

  function closeSuggestions() {
    dom.suggestionsList.hidden = true;
    dom.chapterInput.setAttribute("aria-expanded", "false");
    state.highlightedIndex = -1;
  }

  function updateHighlightedSuggestion() {
    const items = dom.suggestionsList.querySelectorAll(".suggestion-item");
    items.forEach(function (item, idx) {
      item.classList.toggle("is-highlighted", idx === state.highlightedIndex);
      if (idx === state.highlightedIndex) {
        item.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function renderSuggestions() {
    const query = dom.chapterInput.value;
    const matches = searchChapters(query, state.subject);
    state.currentMatches = matches;
    state.highlightedIndex = -1;
    clearNode(dom.suggestionsList);

    if (matches.length === 0) {
      dom.suggestionsList.appendChild(
        createEl("li", "suggestion-empty", "No matching chapter in " + state.subject + ".")
      );
    } else {
      matches.forEach(function (chapter, index) {
        const li = createEl("li", "suggestion-item");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", String(index === state.highlightedIndex));

        li.appendChild(createEl("span", "suggestion-name", chapter.chapter));

        const badge = createEl(
          "span",
          "subject-badge " + (chapter.subject === "Physics" ? "badge-physics" : "badge-math"),
          chapter.subject
        );
        li.appendChild(badge);

        li.addEventListener("mousedown", function (e) {
          // Prevent input blur before click registers
          e.preventDefault();
          selectChapter(chapter.id, true);
        });

        dom.suggestionsList.appendChild(li);
      });
    }

    dom.suggestionsList.hidden = false;
    dom.chapterInput.setAttribute("aria-expanded", "true");
  }

  /* ------------------------------------------------------------------------
     Quick-Select Chips & Library Overview Grid
     ------------------------------------------------------------------------ */

  function renderChips() {
    const chapters = getFilteredChapters();
    clearNode(dom.chapterChips);

    dom.quickSelectLabel.textContent =
      state.subject === "All"
        ? "All chapters (" + chapters.length + ")"
        : state.subject + " chapters (" + chapters.length + ")";

    dom.totalChaptersBadge.textContent =
      CHAPTERS.length + " Chapter" + (CHAPTERS.length === 1 ? "" : "s");

    chapters.forEach(function (chapter) {
      const btn = createEl(
        "button",
        "chapter-chip" + (chapter.id === state.activeChapterId ? " is-selected" : "")
      );
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(chapter.id === state.activeChapterId));

      const dot = createEl(
        "span",
        "chip-dot " + (chapter.subject === "Physics" ? "chip-dot-physics" : "chip-dot-math")
      );
      dot.setAttribute("aria-hidden", "true");

      btn.appendChild(dot);
      btn.appendChild(document.createTextNode(chapter.chapter));
      btn.addEventListener("click", function () {
        selectChapter(chapter.id, true);
      });

      dom.chapterChips.appendChild(btn);
    });
  }

  function renderOverviewGrid() {
    const chapters = getFilteredChapters();
    clearNode(dom.overviewGrid);

    chapters.forEach(function (chapter) {
      const card = createEl("button", "overview-card");
      card.type = "button";

      const top = createEl("div", "overview-card-top");
      const badge = createEl(
        "span",
        "subject-badge " + (chapter.subject === "Physics" ? "badge-physics" : "badge-math"),
        chapter.subject
      );
      const customCount = getCustomFormulasForChapter(chapter.id).length;
      const totalFormulas = countBuiltInFormulas(chapter) + customCount;
      const count = createEl("span", "overview-card-count", totalFormulas + " formulas");
      top.appendChild(badge);
      top.appendChild(count);

      card.appendChild(top);
      card.appendChild(createEl("h3", "", chapter.chapter));
      card.appendChild(createEl("p", "", chapter.summary));
      card.appendChild(createEl("span", "overview-card-cta", "Open formula sheet →"));

      card.addEventListener("click", function () {
        selectChapter(chapter.id, true);
      });

      dom.overviewGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Formula Sheet Rendering
     ------------------------------------------------------------------------ */

  function buildFormulaTextForCopy(formula) {
    const lines = [formula.name + ": " + formula.expression];
    if (formula.explanation) lines.push(formula.explanation);
    if (Array.isArray(formula.variables) && formula.variables.length > 0) {
      lines.push("Variables:");
      formula.variables.forEach(function (v) {
        const unitPart = v.unit ? " (" + v.unit + ")" : "";
        lines.push("  - " + v.symbol + ": " + v.meaning + unitPart);
      });
    }
    if (formula.note) lines.push("Note: " + formula.note);
    return lines.join("\n");
  }

  function createFormulaCard(formula, indexNumber, chapter) {
    const isPhysics = chapter.subject === "Physics";
    const isCustom = Boolean(formula.isCustom);

    const cardClasses = ["formula-card"];
    if (isPhysics && !isCustom) cardClasses.push("is-physics");
    if (isCustom) cardClasses.push("is-custom");

    const card = createEl("article", cardClasses.join(" "));

    // Card header
    const head = createEl("div", "formula-card-head");
    const titleWrap = createEl("div", "formula-card-title-wrap");

    const numLabel = isCustom
      ? "Custom Formula #" + indexNumber
      : "Formula " + indexNumber;
    titleWrap.appendChild(createEl("span", "formula-number", numLabel));
    titleWrap.appendChild(createEl("h4", "formula-name", formula.name));

    const actions = createEl("div", "formula-card-actions no-print");
    const copyBtn = createEl("button", "card-action-btn", "Copy");
    copyBtn.type = "button";
    copyBtn.setAttribute("aria-label", "Copy " + formula.name);
    copyBtn.addEventListener("click", async function () {
      const ok = await copyTextToClipboard(formula.name + ": " + formula.expression);
      if (ok) {
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("is-copied");
        showToast("Copied formula: " + formula.name);
        setTimeout(function () {
          copyBtn.textContent = "Copy";
          copyBtn.classList.remove("is-copied");
        }, 1600);
      } else {
        showToast("Could not copy automatically. Please copy manually.");
      }
    });
    actions.appendChild(copyBtn);

    if (isCustom) {
      const deleteBtn = createEl("button", "card-action-btn card-delete-btn", "Delete");
      deleteBtn.type = "button";
      deleteBtn.setAttribute("aria-label", "Delete custom formula " + formula.name);
      deleteBtn.addEventListener("click", function () {
        deleteCustomFormula(chapter.id, formula.id);
      });
      actions.appendChild(deleteBtn);
    }

    head.appendChild(titleWrap);
    head.appendChild(actions);
    card.appendChild(head);

    // Expression box
    card.appendChild(createEl("div", "formula-expression", formula.expression));

    // Explanation
    if (formula.explanation) {
      card.appendChild(createEl("p", "formula-explanation", formula.explanation));
    }

    // Variable definitions
    if (Array.isArray(formula.variables) && formula.variables.length > 0) {
      const varsBlock = createEl("div", "variables-block");
      varsBlock.appendChild(createEl("span", "variables-label", "Variables"));

      const ul = createEl("ul", "variables-list");
      formula.variables.forEach(function (v) {
        const li = createEl("li");
        li.appendChild(createEl("span", "var-symbol", v.symbol));

        const meaningSpan = createEl("span", "", v.meaning);
        if (v.unit) {
          meaningSpan.appendChild(createEl("span", "var-unit", " (" + v.unit + ")"));
        }
        li.appendChild(meaningSpan);
        ul.appendChild(li);
      });

      varsBlock.appendChild(ul);
      card.appendChild(varsBlock);
    }

    // Optional note / common mistake tip
    if (formula.note) {
      const noteEl = createEl("p", "formula-note");
      noteEl.appendChild(createEl("strong", "", "Note: "));
      noteEl.appendChild(document.createTextNode(formula.note));
      card.appendChild(noteEl);
    }

    return card;
  }

  function buildCombinedSubtopics(chapter) {
    const groups = chapter.subtopics.map(function (group) {
      return {
        title: group.title,
        isCustom: false,
        formulas: group.formulas.slice()
      };
    });

    const customList = getCustomFormulasForChapter(chapter.id);
    if (customList.length > 0) {
      // Group custom formulas by subtopic label (defaulting to "My Custom Notes")
      const grouped = new Map();
      customList.forEach(function (entry) {
        const label = entry.subtopic && entry.subtopic.trim() ? entry.subtopic.trim() : "My Custom Notes";
        if (!grouped.has(label)) grouped.set(label, []);
        grouped.get(label).push(entry);
      });

      grouped.forEach(function (formulas, label) {
        groups.push({
          title: label,
          isCustom: true,
          formulas: formulas
        });
      });
    }

    return groups;
  }

  function formulaMatchesFilter(formula, normalizedFilter) {
    if (!normalizedFilter) return true;
    const varText = (formula.variables || [])
      .map(function (v) { return v.symbol + " " + v.meaning + " " + (v.unit || ""); })
      .join(" ");
    const haystack = normalizeText(
      [formula.name, formula.expression, formula.explanation, formula.note || "", varText].join(" ")
    );
    return haystack.includes(normalizedFilter);
  }

  function renderActiveSheet(shouldScroll) {
    const chapter = getChapterById(state.activeChapterId);
    if (!chapter) {
      dom.sheetSection.hidden = true;
      dom.overviewSection.hidden = false;
      renderOverviewGrid();
      return;
    }

    dom.overviewSection.hidden = true;
    dom.sheetSection.hidden = false;

    const isPhysics = chapter.subject === "Physics";
    dom.sheetSubjectBadge.textContent = chapter.subject;
    dom.sheetSubjectBadge.className = "subject-badge " + (isPhysics ? "badge-physics" : "badge-math");

    dom.sheetTitle.textContent = chapter.chapter;
    dom.sheetSummary.textContent = chapter.summary;

    const today = new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    dom.sheetGeneratedDate.textContent = "Prepared on " + today;

    const groups = buildCombinedSubtopics(chapter);
    const filterNorm = normalizeText(state.sheetFilter);

    clearNode(dom.sheetBody);

    let totalAvailable = 0;
    let totalShown = 0;
    let runningIndex = 1;

    groups.forEach(function (group) {
      totalAvailable += group.formulas.length;
      const matching = group.formulas.filter(function (f) {
        return formulaMatchesFilter(f, filterNorm);
      });

      if (matching.length === 0) return;
      totalShown += matching.length;

      const sectionEl = createEl(
        "section",
        "subtopic-group" +
          (group.isCustom ? " is-custom" : isPhysics ? " is-physics" : "")
      );
      sectionEl.appendChild(createEl("h3", "subtopic-title", group.title));

      const grid = createEl("div", "formula-grid");
      matching.forEach(function (formula) {
        grid.appendChild(createFormulaCard(formula, runningIndex++, chapter));
      });

      sectionEl.appendChild(grid);
      dom.sheetBody.appendChild(sectionEl);
    });

    if (totalShown === 0) {
      const emptyBox = createEl("div", "sheet-empty-filter");
      emptyBox.appendChild(
        createEl("p", "", 'No formulas match "' + state.sheetFilter.trim() + '" in this chapter.')
      );
      const clearBtn = createEl("button", "btn btn-secondary", "Clear Filter");
      clearBtn.type = "button";
      clearBtn.addEventListener("click", function () {
        state.sheetFilter = "";
        dom.formulaFilterInput.value = "";
        renderActiveSheet(false);
      });
      emptyBox.appendChild(clearBtn);
      dom.sheetBody.appendChild(emptyBox);
    }

    dom.sheetFormulaCount.textContent = filterNorm
      ? "Showing " + totalShown + " of " + totalAvailable + " formulas"
      : totalAvailable + " formula" + (totalAvailable === 1 ? "" : "s");

    if (shouldScroll) {
      dom.sheetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function selectChapter(chapterId, shouldScroll) {
    const chapter = getChapterById(chapterId);
    if (!chapter) return;

    state.activeChapterId = chapter.id;
    state.sheetFilter = "";
    dom.formulaFilterInput.value = "";
    dom.chapterInput.value = chapter.chapter;
    dom.clearInputBtn.hidden = false;

    hideFeedback();
    closeSuggestions();
    renderChips();
    renderActiveSheet(shouldScroll);
  }

  function resetToHome() {
    state.activeChapterId = null;
    state.sheetFilter = "";
    dom.chapterInput.value = "";
    dom.clearInputBtn.hidden = true;
    dom.formulaFilterInput.value = "";
    closeCustomPanel();
    hideFeedback();
    closeSuggestions();
    renderChips();
    renderActiveSheet(false);
    dom.chapterInput.focus();
  }

  /* ------------------------------------------------------------------------
     Custom Formula Feature (localStorage)
     ------------------------------------------------------------------------ */

  function openCustomPanel() {
    if (!APP_CONFIG.enableCustomFormulas) return;
    dom.customFormError.hidden = true;
    dom.customFormulaPanel.hidden = false;
    dom.customName.focus();
  }

  function closeCustomPanel() {
    dom.customFormulaPanel.hidden = true;
    dom.customFormError.hidden = true;
    dom.customFormulaForm.reset();
  }

  function parseVariablesText(rawText) {
    const lines = String(rawText || "")
      .split(/\r?\n/)
      .map(function (line) { return line.trim(); })
      .filter(Boolean);

    return lines.map(function (line) {
      const sepIdx = line.indexOf("=") !== -1 ? line.indexOf("=") : line.indexOf("—");
      if (sepIdx === -1) {
        return { symbol: line.slice(0, 18), meaning: line, unit: "" };
      }

      const symbol = line.slice(0, sepIdx).trim();
      let meaning = line.slice(sepIdx + 1).trim();
      let unit = "";

      const unitMatch = meaning.match(/\(([^()]{1,24})\)\s*$/);
      if (unitMatch) {
        unit = unitMatch[1].trim();
        meaning = meaning.slice(0, unitMatch.index).trim();
      }

      return {
        symbol: symbol || "x",
        meaning: meaning || "Variable",
        unit: unit
      };
    });
  }

  function handleCustomFormulaSubmit(event) {
    event.preventDefault();
    const chapter = getChapterById(state.activeChapterId);
    if (!chapter) return;

    const name = dom.customName.value.trim();
    const subtopic = dom.customSubtopic.value.trim();
    const expression = dom.customExpression.value.trim();
    const explanation = dom.customExplanation.value.trim();
    const variables = parseVariablesText(dom.customVariables.value);
    const note = dom.customNote.value.trim();

    if (!name || !expression || !explanation) {
      dom.customFormError.textContent =
        "Please fill in the formula name, expression, and short explanation.";
      dom.customFormError.hidden = false;
      return;
    }

    const newFormula = {
      id: "custom-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      name: name,
      subtopic: subtopic || "My Custom Notes",
      expression: expression,
      explanation: explanation,
      variables: variables,
      note: note,
      isCustom: true
    };

    const existing = getCustomFormulasForChapter(chapter.id);
    existing.push(newFormula);
    saveCustomFormulasForChapter(chapter.id, existing);

    closeCustomPanel();
    renderActiveSheet(false);
    renderOverviewGrid();
    showToast('Added "' + name + '" to ' + chapter.chapter);
  }

  function deleteCustomFormula(chapterId, formulaId) {
    const existing = getCustomFormulasForChapter(chapterId);
    const next = existing.filter(function (item) {
      return item.id !== formulaId;
    });
    saveCustomFormulasForChapter(chapterId, next);
    renderActiveSheet(false);
    renderOverviewGrid();
    showToast("Custom formula removed.");
  }

  /* ------------------------------------------------------------------------
     Event Handlers
     ------------------------------------------------------------------------ */

  function handleSearchSubmit(event) {
    event.preventDefault();
    const rawInput = dom.chapterInput.value.trim();
    closeSuggestions();

    if (!rawInput) {
      showFeedback(
        "Please enter a chapter name or click one of the quick-select chapters below.",
        "warning",
        getFilteredChapters().slice(0, 4)
      );
      dom.chapterInput.focus();
      return;
    }

    // Search within selected subject first; fallback to all subjects if not found
    const scopedMatches = searchChapters(rawInput, state.subject);
    if (scopedMatches.length > 0) {
      selectChapter(scopedMatches[0].id, true);
      if (scopedMatches.length > 1) {
        showFeedback(
          'Showing "' + scopedMatches[0].chapter + '". Did you mean one of these?',
          "info",
          scopedMatches.slice(1, 4)
        );
      }
      return;
    }

    if (state.subject !== "All") {
      const globalMatches = searchChapters(rawInput, "All");
      if (globalMatches.length > 0) {
        showFeedback(
          'No match found under ' + state.subject + ', but found matching chapters in another subject:',
          "info",
          globalMatches.slice(0, 4)
        );
        return;
      }
    }

    showFeedback(
      'No chapter found matching "' + rawInput + '". Try one of our supported chapters:',
      "error",
      getFilteredChapters().slice(0, 6)
    );
  }

  function handleSubjectTabClick(tabBtn) {
    const selectedSubject = tabBtn.getAttribute("data-subject") || "All";
    state.subject = selectedSubject;

    dom.subjectTabs.forEach(function (btn) {
      const active = btn === tabBtn;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    hideFeedback();
    renderChips();
    if (!state.activeChapterId) {
      renderOverviewGrid();
    }
    if (document.activeElement === dom.chapterInput) {
      renderSuggestions();
    }
  }

  function handleInputKeydown(event) {
    if (dom.suggestionsList.hidden) {
      if (event.key === "ArrowDown") {
        renderSuggestions();
      }
      return;
    }

    const total = state.currentMatches.length;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (total > 0) {
        state.highlightedIndex = (state.highlightedIndex + 1) % total;
        updateHighlightedSuggestion();
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (total > 0) {
        state.highlightedIndex = (state.highlightedIndex - 1 + total) % total;
        updateHighlightedSuggestion();
      }
    } else if (event.key === "Enter" && state.highlightedIndex >= 0 && total > 0) {
      event.preventDefault();
      selectChapter(state.currentMatches[state.highlightedIndex].id, true);
    } else if (event.key === "Escape") {
      closeSuggestions();
    }
  }

  async function handleCopyEntireSheet() {
    const chapter = getChapterById(state.activeChapterId);
    if (!chapter) return;

    const groups = buildCombinedSubtopics(chapter);
    const lines = [
      chapter.subject.toUpperCase() + " — " + chapter.chapter,
      chapter.summary,
      ""
    ];

    let count = 1;
    groups.forEach(function (group) {
      lines.push("## " + group.title);
      group.formulas.forEach(function (f) {
        lines.push(count++ + ". " + buildFormulaTextForCopy(f));
        lines.push("");
      });
    });

    const ok = await copyTextToClipboard(lines.join("\n").trim());
    showToast(ok ? "Full formula sheet copied to clipboard!" : "Copy failed — please try Print / Save PDF.");
  }

  function bindEvents() {
    dom.brandHomeBtn.addEventListener("click", resetToHome);
    dom.themeToggle.addEventListener("click", toggleTheme);

    dom.subjectTabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleSubjectTabClick(btn);
      });
    });

    dom.searchForm.addEventListener("submit", handleSearchSubmit);

    dom.chapterInput.addEventListener("input", function () {
      dom.clearInputBtn.hidden = dom.chapterInput.value.length === 0;
      hideFeedback();
      renderSuggestions();
    });

    dom.chapterInput.addEventListener("focus", renderSuggestions);
    dom.chapterInput.addEventListener("blur", closeSuggestions);
    dom.chapterInput.addEventListener("keydown", handleInputKeydown);

    dom.clearInputBtn.addEventListener("click", function () {
      dom.chapterInput.value = "";
      dom.clearInputBtn.hidden = true;
      hideFeedback();
      dom.chapterInput.focus();
      renderSuggestions();
    });

    dom.formulaFilterInput.addEventListener("input", function () {
      state.sheetFilter = dom.formulaFilterInput.value;
      renderActiveSheet(false);
    });

    dom.toggleCustomFormBtn.addEventListener("click", function () {
      if (dom.customFormulaPanel.hidden) {
        openCustomPanel();
      } else {
        closeCustomPanel();
      }
    });

    dom.closeCustomFormBtn.addEventListener("click", closeCustomPanel);
    dom.cancelCustomFormBtn.addEventListener("click", closeCustomPanel);
    dom.customFormulaForm.addEventListener("submit", handleCustomFormulaSubmit);

    dom.copySheetBtn.addEventListener("click", handleCopyEntireSheet);
    dom.printSheetBtn.addEventListener("click", function () {
      window.print();
    });
    dom.resetSheetBtn.addEventListener("click", resetToHome);

    if (!APP_CONFIG.enableCustomFormulas) {
      dom.toggleCustomFormBtn.hidden = true;
    }

    // Close suggestions when clicking outside the search box
    document.addEventListener("click", function (event) {
      if (!dom.searchForm.contains(event.target)) {
        closeSuggestions();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */

  function init() {
    initTheme();
    bindEvents();
    renderChips();
    renderOverviewGrid();
  }

  init();
})();
