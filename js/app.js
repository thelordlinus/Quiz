import { CATEGORY_DEFINITIONS, loadAllCategories } from "./categories.js";
import { QuizSession, normalizeRange } from "./quiz-engine.js";

const { categoryMap, loadedStatus } = await loadAllCategories();

const els = {
  backTopBtn: document.getElementById("back-top-btn"),
  topSubtitle: document.getElementById("top-subtitle"),
  themeBtn: document.getElementById("theme-toggle-btn"),
  setupView: document.getElementById("setup-view"),
  quizView: document.getElementById("quiz-view"),
  resultView: document.getElementById("result-view"),
  availablePoolBadge: document.getElementById("available-pool-badge"),
  selectedCatsCount: document.getElementById("selected-cats-count"),
  totalQuestionsInput: document.getElementById("total-questions"),
  finalOrderSelect: document.getElementById("final-order"),
  secondsInput: document.getElementById("seconds-per-question"),
  expireBehaviorSelect: document.getElementById("expire-behavior"),
  selectAllCatsBtn: document.getElementById("select-all-cats"),
  clearAllCatsBtn: document.getElementById("clear-all-cats"),
  startQuizBtn: document.getElementById("start-quiz-btn"),
  categorySetupList: document.getElementById("category-setup-list"),
  questionCategoryChip: document.getElementById("question-category-chip"),
  questionCounterPill: document.getElementById("question-counter-pill"),
  streakBadge: document.getElementById("streak-badge"),
  scoreBadge: document.getElementById("score-badge"),
  wavyProgress: document.getElementById("wavy-progress"),
  timerLabel: document.getElementById("timer-label"),
  progressLabel: document.getElementById("progress-label"),
  questionPrompt: document.getElementById("question-prompt"),
  optionsList: document.getElementById("options-list"),
  feedbackBanner: document.getElementById("feedback-banner"),
  feedbackIcon: document.getElementById("feedback-icon"),
  feedbackText: document.getElementById("feedback-text"),
  prevQuestionBtn: document.getElementById("prev-question-btn"),
  pauseTimerBtn: document.getElementById("pause-timer-btn"),
  pauseIcon: document.getElementById("pause-icon"),
  nextQuestionBtn: document.getElementById("next-question-btn"),
  nextIcon: document.getElementById("next-icon"),
  finishEarlyBtn: document.getElementById("finish-early-btn"),
  resultTitle: document.getElementById("result-title"),
  resultSubtitle: document.getElementById("result-subtitle"),
  statsRow: document.getElementById("stats-row"),
  retrySameBtn: document.getElementById("retry-same-btn"),
  backToSetupBtn: document.getElementById("back-to-setup-btn"),
  reviewList: document.getElementById("review-list"),
  snackbar: document.getElementById("snackbar")
};

let lastConfig = null;
let snackbarTimer = null;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showSnackbar(msg) {
  els.snackbar.textContent = msg;
  els.snackbar.classList.add("is-visible");
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => els.snackbar.classList.remove("is-visible"), 2600);
}

function setSurfaceCategory(categoryKey) {
  if (categoryKey) {
    document.documentElement.setAttribute("data-cat-theme", categoryKey);
  } else {
    document.documentElement.removeAttribute("data-cat-theme");
  }
}

function initTheme() {
  const saved = localStorage.getItem("quiz-studio-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  const icon = els.themeBtn.querySelector(".material-symbols-rounded");
  if (icon) icon.textContent = saved === "dark" ? "light_mode" : "dark_mode";
}

els.themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("quiz-studio-theme", next);
  const icon = els.themeBtn.querySelector(".material-symbols-rounded");
  if (icon) icon.textContent = next === "dark" ? "light_mode" : "dark_mode";
});

function syncRowState(row) {
  const cb = row.querySelector(".cat-enabled");
  const isEnabled = Boolean(cb && !cb.disabled && cb.checked);
  row.classList.toggle("is-disabled", !cb || cb.disabled);
  row.classList.toggle("is-selected-cat", isEnabled);
}

function renderSetupRows() {
  els.categorySetupList.innerHTML = CATEGORY_DEFINITIONS.map((def) => {
    const len = categoryMap[def.key]?.length || 0;
    const hasItems = len > 0;
    const statusText = loadedStatus[def.key]?.loaded ? `${len} questions` : "missing / 0";

    return `
      <div class="setup-row ${hasItems ? "is-selected-cat" : "is-disabled"}" data-cat="${escapeHtml(def.key)}">
        <label class="cat-check-wrap">
          <input type="checkbox" class="cat-enabled" ${hasItems ? "checked" : "disabled"} />
          <span class="cat-icon-box"><span class="material-symbols-rounded">${escapeHtml(def.icon)}</span></span>
          <div>
            <div class="cat-title">${escapeHtml(def.label)}</div>
            <div class="cat-sub">${escapeHtml(statusText)}</div>
          </div>
        </label>

        <div class="range-controls">
          <input type="number" class="range-input cat-from" min="1" max="${Math.max(1, len)}" value="1" aria-label="From" ${hasItems ? "" : "disabled"} />
          <span class="muted">to</span>
          <input type="number" class="range-input cat-to" min="1" max="${Math.max(1, len)}" value="${Math.max(1, len)}" aria-label="To" ${hasItems ? "" : "disabled"} />
          <select class="order-select cat-order" ${hasItems ? "" : "disabled"}>
            <option value="index">Index</option>
            <option value="random">Random</option>
          </select>
        </div>
      </div>
    `;
  }).join("");

  updatePoolCount();
}

function getSelections() {
  const selections = [];
  els.categorySetupList.querySelectorAll(".setup-row").forEach((row) => {
    const cb = row.querySelector(".cat-enabled");
    if (!cb || cb.disabled || !cb.checked) return;

    const category = row.getAttribute("data-cat") || "";
    const len = categoryMap[category]?.length || 0;
    if (len === 0) return;

    const fromVal = Number(row.querySelector(".cat-from")?.value);
    const toVal = Number(row.querySelector(".cat-to")?.value);
    const norm = normalizeRange(len, fromVal, toVal);
    const order = row.querySelector(".cat-order")?.value === "random" ? "random" : "index";

    selections.push({
      category,
      from: norm ? norm.startIdx + 1 : 1,
      to: norm ? norm.endIdxInclusive + 1 : len,
      order
    });
  });
  return selections;
}

function updatePoolCount() {
  const selections = getSelections();
  let total = 0;
  for (const sel of selections) {
    const len = categoryMap[sel.category]?.length || 0;
    const norm = normalizeRange(len, sel.from, sel.to);
    if (norm) total += norm.endIdxInclusive - norm.startIdx + 1;
  }
  els.availablePoolBadge.textContent = `Pool: ${total}`;
  els.selectedCatsCount.textContent = `${selections.length} selected`;

  const dockLabel = document.getElementById("dock-pool-label");
  if (dockLabel) dockLabel.textContent = `${total} questions`;
}

function readConfig() {
  const selections = getSelections();
  const pTotal = Number(els.totalQuestionsInput.value);
  const totalQuestions = Number.isFinite(pTotal) && pTotal >= 1 ? Math.floor(pTotal) : 25;

  const pSec = Number(els.secondsInput.value);
  const secondsPerQuestion = Number.isFinite(pSec) && pSec >= 0 ? Math.floor(pSec) : 30;

  return {
    selections,
    totalQuestions,
    finalOrder: els.finalOrderSelect.value === "random" ? "random" : "index",
    secondsPerQuestion,
    expireBehavior: els.expireBehaviorSelect.value === "lock" ? "lock" : "auto-next",
    dedupe: true
  };
}

function updateHudStats() {
  const { score, streak } = session.getLiveStats();
  els.streakBadge.textContent = `Streak ${streak}`;
  els.scoreBadge.textContent = `${score} pts`;
}

function updateWavyProgress(idx, total) {
  const totalLength = 500;
  const pct = total > 0 ? (idx + 1) / total : 0;
  els.wavyProgress.style.strokeDashoffset = String(Math.max(0, totalLength * (1 - pct)));
  els.progressLabel.textContent = `Question ${idx + 1} of ${total}`;
}

const session = new QuizSession(categoryMap, {
  onTimerTick: (remaining, duration, paused) => {
    els.timerLabel.classList.remove("is-warning", "is-expired");
    if (duration <= 0) {
      els.timerLabel.textContent = "Timer Off";
      els.pauseTimerBtn.disabled = true;
      els.pauseIcon.textContent = "pause";
      return;
    }

    els.pauseTimerBtn.disabled = false;
    els.pauseIcon.textContent = paused ? "play_arrow" : "pause";
    els.timerLabel.textContent = paused ? `${remaining}s (Paused)` : `${remaining}s`;

    if (remaining === 0) els.timerLabel.classList.add("is-expired");
    else if (remaining <= Math.max(3, Math.ceil(duration * 0.25))) els.timerLabel.classList.add("is-warning");
  },

  onQuestionChange: (q, idx, total, existingAnswer) => {
    setSurfaceCategory(q._category || "");
    const def = CATEGORY_DEFINITIONS.find((c) => c.key === q._category);
    els.questionCategoryChip.textContent = `${def?.label || q._category} #${q._sourceIndex1Based}`;
    els.questionCounterPill.textContent = `${idx + 1} / ${total}`;
    els.questionPrompt.textContent = q.question;
    updateWavyProgress(idx, total);

    const letters = ["A", "B", "C", "D", "E", "F"];
    els.optionsList.innerHTML = "";

    q.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const keyEl = document.createElement("span");
      keyEl.className = "option-key";
      keyEl.textContent = letters[optIdx] || String(optIdx + 1);

      const textEl = document.createElement("span");
      textEl.textContent = opt;

      btn.append(keyEl, textEl);
      btn.addEventListener("click", () => session.selectOption(optIdx));
      els.optionsList.appendChild(btn);
    });

    if (existingAnswer && existingAnswer.selectedIndex !== null) {
      renderFeedback(q, existingAnswer.selectedIndex, false);
    } else if (existingAnswer?.timedOut) {
      renderFeedback(q, null, true);
    } else {
      els.feedbackBanner.hidden = true;
      els.feedbackText.innerHTML = "";
    }

    updateHudStats();
    els.prevQuestionBtn.disabled = idx === 0;
    els.nextIcon.textContent = idx + 1 === total ? "check" : "arrow_forward";
  },

  onAnswer: (q, optionIndex) => {
    renderFeedback(q, optionIndex, false);
    updateHudStats();
  },

  onQuestionExpire: (q) => {
    if (session.expireBehavior === "lock") {
      renderFeedback(q, null, true);
    }
  },

  onFinish: (summary) => {
    els.quizView.hidden = true;
    els.resultView.hidden = false;
    els.backTopBtn.hidden = false;
    els.topSubtitle.textContent = "Session Results";
    setSurfaceCategory("");
    renderResults(summary);
  }
});

function renderFeedback(q, selectedIndex, isTimedOut) {
  const buttons = els.optionsList.querySelectorAll(".option-btn");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.remove("is-correct", "is-wrong");
    if (idx === q.answerIndex) btn.classList.add("is-correct");
    if (selectedIndex !== null && idx === selectedIndex && idx !== q.answerIndex) {
      btn.classList.add("is-wrong");
    }
  });

  const rightText = q.options[q.answerIndex] ?? "";
  let headline = "Unanswered";
  let icon = "info";
  if (selectedIndex !== null) {
    const ok = selectedIndex === q.answerIndex;
    headline = ok ? "Correct" : "Incorrect";
    icon = ok ? "check_circle" : "cancel";
  } else if (isTimedOut) {
    headline = "Time Expired";
    icon = "schedule";
  }

  els.feedbackIcon.textContent = icon;
  els.feedbackBanner.hidden = false;
  els.feedbackText.innerHTML = `
    <strong>${escapeHtml(headline)}</strong> — Answer: <strong>${escapeHtml(rightText)}</strong>
    ${q.explanation ? `<p>${escapeHtml(q.explanation)}</p>` : ""}
  `;
}

function renderResults(summary) {
  els.resultTitle.textContent = `${summary.correct} / ${summary.total} Correct`;
  els.resultSubtitle.textContent = `Accuracy ${summary.accuracy}% · Best streak ${summary.bestStreak} · ${summary.score} pts`;

  els.statsRow.innerHTML = `
    <div class="stat-box"><span class="stat-label">Correct</span><span class="stat-num">${summary.correct}</span></div>
    <div class="stat-box"><span class="stat-label">Wrong</span><span class="stat-num">${summary.wrong}</span></div>
    <div class="stat-box"><span class="stat-label">Timed Out</span><span class="stat-num">${summary.timedOutCount}</span></div>
    <div class="stat-box"><span class="stat-label">Skipped</span><span class="stat-num">${summary.unanswered}</span></div>
  `;

  els.reviewList.innerHTML = summary.details.map((d) => {
    const userLabel = d.selectedIndex !== null
      ? d.options[d.selectedIndex]
      : (d.timedOut ? "Timed out" : "Not answered");
    const rightLabel = d.options[d.correctIndex] ?? "";
    const cls = d.isCorrect ? "is-correct" : "is-wrong";

    return `
      <div class="review-item ${cls}">
        <div><strong>Q${d.index}.</strong> <span class="muted">[${escapeHtml(d.category)} #${d.sourceIndex}]</span> ${escapeHtml(d.question)}</div>
        <div style="margin-top:6px"><strong>You:</strong> ${escapeHtml(userLabel)} · <strong>Correct:</strong> ${escapeHtml(rightLabel)}</div>
        ${d.explanation ? `<div class="muted" style="margin-top:4px">${escapeHtml(d.explanation)}</div>` : ""}
      </div>
    `;
  }).join("");
}

function startSessionWithConfig(cfg) {
  if (!cfg.selections || cfg.selections.length === 0) {
    showSnackbar("Select at least one category first.");
    return;
  }

  const started = session.start(cfg);
  if (!started || started.length === 0) {
    showSnackbar("No questions matched your selected ranges.");
    return;
  }

  lastConfig = cfg;
  els.setupView.hidden = true;
  els.resultView.hidden = true;
  els.quizView.hidden = false;
  els.backTopBtn.hidden = false;
  els.topSubtitle.textContent = "Playing Session";

  if (started.length < cfg.totalQuestions) {
    showSnackbar(`Started with ${started.length} available questions.`);
  }
}

function returnToSetup() {
  session.timer.stop();
  setSurfaceCategory("");
  els.quizView.hidden = true;
  els.resultView.hidden = true;
  els.setupView.hidden = false;
  els.backTopBtn.hidden = true;
  els.topSubtitle.textContent = "14 Categories · Custom Ranges";
  updatePoolCount();
}

els.categorySetupList.addEventListener("change", (e) => {
  const row = e.target?.closest(".setup-row");
  if (row) syncRowState(row);
  updatePoolCount();
});
els.categorySetupList.addEventListener("input", updatePoolCount);

els.selectAllCatsBtn.addEventListener("click", () => {
  els.categorySetupList.querySelectorAll(".setup-row").forEach((row) => {
    const cb = row.querySelector(".cat-enabled");
    if (cb && !cb.disabled) cb.checked = true;
    syncRowState(row);
  });
  updatePoolCount();
});

els.clearAllCatsBtn.addEventListener("click", () => {
  els.categorySetupList.querySelectorAll(".setup-row").forEach((row) => {
    const cb = row.querySelector(".cat-enabled");
    if (cb && !cb.disabled) cb.checked = false;
    syncRowState(row);
  });
  updatePoolCount();
});

els.totalQuestionsInput.addEventListener("input", () => {
  document.querySelectorAll("[data-preset-count]").forEach((b) => b.classList.remove("is-selected"));
});

document.querySelectorAll("[data-preset-count]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-preset-count]").forEach((b) => b.classList.remove("is-selected"));
    btn.classList.add("is-selected");
    els.totalQuestionsInput.value = btn.getAttribute("data-preset-count");
  });
});

els.startQuizBtn.addEventListener("click", () => startSessionWithConfig(readConfig()));
els.pauseTimerBtn.addEventListener("click", () => session.togglePause());
els.prevQuestionBtn.addEventListener("click", () => session.previous());
els.nextQuestionBtn.addEventListener("click", () => session.next());
els.finishEarlyBtn.addEventListener("click", () => session.finish());
els.backTopBtn.addEventListener("click", returnToSetup);
els.backToSetupBtn.addEventListener("click", returnToSetup);
els.retrySameBtn.addEventListener("click", () => startSessionWithConfig(lastConfig || readConfig()));

initTheme();
renderSetupRows();
