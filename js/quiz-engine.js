export function fisherYatesShuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function normalizeRange(totalLength, fromOneBased, toOneBased) {
  if (!Number.isInteger(totalLength) || totalLength <= 0) return null;

  const pFrom = Number(fromOneBased);
  const pTo = Number(toOneBased);

  let start = Number.isFinite(pFrom) && pFrom >= 1 ? Math.floor(pFrom) : 1;
  let end = Number.isFinite(pTo) && pTo >= 1 ? Math.floor(pTo) : totalLength;

  if (start < 1) start = 1;
  if (end > totalLength) end = totalLength;
  if (start > end) return null;

  return { startIdx: start - 1, endIdxInclusive: end - 1 };
}

export function buildQuizQuestions(categoryMap, config = {}) {
  const {
    selections = [],
    totalQuestions = 25,
    finalOrder = "index",
    dedupe = true
  } = config;

  const seenIds = new Set();
  const combined = [];

  for (const sel of selections) {
    if (!sel || !sel.category) continue;
    const rawList = categoryMap[sel.category];
    if (!Array.isArray(rawList) || rawList.length === 0) continue;

    const range = normalizeRange(rawList.length, sel.from ?? 1, sel.to ?? rawList.length);
    if (!range) continue;

    let slice = rawList
      .slice(range.startIdx, range.endIdxInclusive + 1)
      .map((q, idx) => ({
        ...q,
        _category: sel.category,
        _sourceIndex1Based: range.startIdx + idx + 1
      }));

    if (dedupe) {
      slice = slice.filter((q, i) => {
        if (!q || typeof q.question !== "string" || !Array.isArray(q.options)) return false;
        const uniqueKey = `${sel.category}::${q.id != null ? String(q.id) : range.startIdx + i + 1}`;
        if (seenIds.has(uniqueKey)) return false;
        seenIds.add(uniqueKey);
        q._uniqueKey = uniqueKey;
        return true;
      });
    } else {
      slice = slice.map((q, i) => ({
        ...q,
        _uniqueKey: `${sel.category}::${range.startIdx + i + 1}::${i}`
      }));
    }

    if (sel.order === "random") {
      slice = fisherYatesShuffle(slice);
    }

    combined.push(...slice);
  }

  const ordered = finalOrder === "random" ? fisherYatesShuffle(combined) : combined;
  const pTotal = Number(totalQuestions);
  const requested = Number.isFinite(pTotal) && pTotal >= 1 ? Math.floor(pTotal) : ordered.length;
  return ordered.slice(0, Math.min(requested, ordered.length));
}

export class QuestionTimer {
  constructor({ onTick, onExpire } = {}) {
    this.onTick = onTick;
    this.onExpire = onExpire;
    this.intervalId = null;
    this.remaining = 0;
    this.duration = 0;
    this.expired = false;
    this.paused = false;
  }

  start(seconds) {
    this.stop();
    const p = Number(seconds);
    const sec = Number.isFinite(p) && p > 0 ? Math.floor(p) : 0;

    this.duration = sec;
    this.remaining = sec;
    this.expired = false;
    this.paused = false;

    this.onTick?.(this.remaining, this.duration, this.paused);
    if (sec <= 0) return;

    this.intervalId = setInterval(() => {
      if (this.paused) return;

      if (this.remaining <= 1) {
        this.remaining = 0;
        this.stop();
        if (!this.expired) {
          this.expired = true;
          this.onTick?.(0, this.duration, this.paused);
          this.onExpire?.();
        }
        return;
      }

      this.remaining -= 1;
      this.onTick?.(this.remaining, this.duration, this.paused);
    }, 1000);
  }

  togglePause() {
    if (this.duration <= 0 || this.expired || this.intervalId === null) return this.paused;
    this.paused = !this.paused;
    this.onTick?.(this.remaining, this.duration, this.paused);
    return this.paused;
  }

  stop() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.paused = false;
  }
}

export class QuizSession {
  constructor(categoryMap, callbacks = {}) {
    this.categoryMap = categoryMap || {};
    this.callbacks = callbacks || {};

    this.questions = [];
    this.currentIndex = 0;
    this.answers = new Map();
    this.secondsPerQuestion = 30;
    this.expireBehavior = "auto-next";
    this.isFinished = false;
    this.hasStarted = false;

    this.timer = new QuestionTimer({
      onTick: (remaining, duration, paused) => {
        this.callbacks.onTimerTick?.(remaining, duration, paused, this.currentIndex);
      },
      onExpire: () => {
        const q = this.getCurrentQuestion();
        if (!q || this.isFinished) return;

        const key = q._uniqueKey || `${q._category || "q"}::${this.currentIndex + 1}`;
        const existing = this.answers.get(key);
        if (existing && existing.selectedIndex !== null) return;

        this.answers.set(key, {
          selectedIndex: null,
          timedOut: true,
          timeSpent: this.secondsPerQuestion
        });

        this.callbacks.onQuestionExpire?.(q, this.currentIndex);

        if (this.expireBehavior === "auto-next") {
          this.next();
        }
      }
    });
  }

  start(config = {}) {
    this.timer.stop();
    const pSec = Number(config.secondsPerQuestion);
    this.secondsPerQuestion = Number.isFinite(pSec) && pSec > 0 ? Math.floor(pSec) : 0;
    this.expireBehavior = config.expireBehavior === "lock" ? "lock" : "auto-next";

    this.questions = buildQuizQuestions(this.categoryMap, config);
    this.currentIndex = 0;
    this.answers.clear();
    this.hasStarted = true;
    this.isFinished = this.questions.length === 0;

    if (this.isFinished) {
      this.callbacks.onEmpty?.();
      return [];
    }

    this._renderCurrent();
    return this.questions;
  }

  getCurrentQuestion() {
    if (!this.hasStarted || this.isFinished) return null;
    if (this.currentIndex < 0 || this.currentIndex >= this.questions.length) return null;
    return this.questions[this.currentIndex];
  }

  selectOption(optionIndex) {
    const q = this.getCurrentQuestion();
    if (!q || this.isFinished) return;

    const idx = Number(optionIndex);
    if (!Number.isInteger(idx) || idx < 0 || idx >= q.options.length) return;

    const key = q._uniqueKey || `${q._category || "q"}::${this.currentIndex + 1}`;
    const prev = this.answers.get(key);

    // Lock answer once chosen or once timed out in lock mode
    if (prev && prev.selectedIndex !== null) return;
    if (this.expireBehavior === "lock" && prev?.timedOut) return;

    this.timer.stop();

    const elapsed = this.secondsPerQuestion > 0
      ? Math.max(0, this.secondsPerQuestion - this.timer.remaining)
      : 0;

    this.answers.set(key, {
      selectedIndex: idx,
      timedOut: false,
      timeSpent: elapsed
    });

    this.callbacks.onAnswer?.(q, idx, this.currentIndex);
  }

  togglePause() {
    return this.timer.togglePause();
  }

  next() {
    if (!this.hasStarted || this.isFinished) return;
    this.timer.stop();

    if (this.currentIndex + 1 < this.questions.length) {
      this.currentIndex += 1;
      this._renderCurrent();
    } else {
      this.finish();
    }
  }

  previous() {
    if (!this.hasStarted || this.isFinished || this.currentIndex <= 0) return;
    this.timer.stop();
    this.currentIndex -= 1;
    this._renderCurrent();
  }

  finish() {
    if (!this.hasStarted) return;
    this.timer.stop();
    this.isFinished = true;
    this.callbacks.onFinish?.(this.getSummary());
  }

  _renderCurrent() {
    const q = this.getCurrentQuestion();
    if (!q) {
      this.finish();
      return;
    }

    const key = q._uniqueKey || `${q._category || "q"}::${this.currentIndex + 1}`;
    const existingAnswer = this.answers.get(key) || null;
    this.callbacks.onQuestionChange?.(q, this.currentIndex, this.questions.length, existingAnswer);

    const alreadyDone = existingAnswer && (existingAnswer.selectedIndex !== null || existingAnswer.timedOut);
    if (this.secondsPerQuestion > 0 && !alreadyDone) {
      this.timer.start(this.secondsPerQuestion);
    } else {
      this.callbacks.onTimerTick?.(0, 0, false, this.currentIndex);
    }
  }

  getLiveStats() {
    let score = 0;
    let streak = 0;
    let bestStreak = 0;

    for (const q of this.questions) {
      const rec = this.answers.get(q._uniqueKey);
      if (!rec || rec.selectedIndex === null) {
        streak = 0;
      } else if (rec.selectedIndex === q.answerIndex) {
        streak += 1;
        bestStreak = Math.max(bestStreak, streak);
        score += 10 + streak * 2;
      } else {
        streak = 0;
      }
    }

    return { score, streak, bestStreak };
  }

  getSummary() {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    let timedOutCount = 0;

    const details = this.questions.map((q, idx) => {
      const key = q._uniqueKey || `${q._category || "q"}::${idx + 1}`;
      const rec = this.answers.get(key);
      const selected = rec ? rec.selectedIndex : null;
      const isCorrect = selected !== null && selected === q.answerIndex;

      if (selected === null) unanswered += 1;
      else if (isCorrect) correct += 1;
      else wrong += 1;

      if (rec?.timedOut) timedOutCount += 1;

      return {
        index: idx + 1,
        id: q.id ?? key,
        category: q._category,
        sourceIndex: q._sourceIndex1Based,
        question: q.question,
        options: q.options,
        selectedIndex: selected,
        correctIndex: q.answerIndex,
        isCorrect,
        timedOut: Boolean(rec?.timedOut),
        explanation: q.explanation || ""
      };
    });

    const { score, bestStreak } = this.getLiveStats();
    const total = this.questions.length;

    return {
      total,
      correct,
      wrong,
      unanswered,
      timedOutCount,
      score,
      bestStreak,
      accuracy: total > 0 ? Number(((correct / total) * 100).toFixed(1)) : 0,
      details
    };
  }
}