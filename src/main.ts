import './styles.css';
import {
  isSoundEnabled,
  playBell,
  playCelebration,
  playCorrect,
  playFlip,
  playWrong,
  setSoundEnabled,
  speakItalian,
  stopSpeaking,
} from './audio';
import { CHARACTERS, formatUserAdjective, renderIntroText, resolveCharacterGender } from './data/curriculum';
import { renderPortraitSvg } from './portraits';
import type {
  CharacterDefinition,
  CharacterGender,
  CharacterId,
  DatePreference,
  DateProgress,
  DateStage,
  QuizQuestion,
  Screen,
  UserGender,
  VocabWord,
} from './types';

const STORAGE_KEY = 'caffe-italiano-a1-v1';

interface SavedState {
  userGender: UserGender | null;
  datePreference: DatePreference | null;
  characterOverrides: Partial<Record<CharacterId, CharacterGender>>;
  progress: Partial<Record<CharacterId, DateProgress>>;
}

interface QuizSession {
  questions: Array<QuizQuestion & { options: string[] }>;
  index: number;
  selectedOption: string | null;
  answers: Array<{ question: QuizQuestion; chosen: string; isCorrect: boolean }>;
  showHint: boolean;
}

interface CardsSession {
  order: number[];
  cursor: number;
  flipped: boolean;
  filterReviewOnly: boolean;
}

interface RuntimeState extends SavedState {
  screen: Screen;
  activeCharacterId: CharacterId | null;
  stage: DateStage;
  showIntroTranslation: boolean;
  selectedWord: string | null;
  cards: CardsSession;
  quiz: QuizSession | null;
}

function loadSaved(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { userGender: null, datePreference: null, characterOverrides: {}, progress: {} };
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return {
      userGender: parsed.userGender ?? null,
      datePreference: parsed.datePreference ?? null,
      characterOverrides: parsed.characterOverrides ?? {},
      progress: parsed.progress ?? {},
    };
  } catch {
    return { userGender: null, datePreference: null, characterOverrides: {}, progress: {} };
  }
}

function persistState(): void {
  const toSave: SavedState = {
    userGender: state.userGender,
    datePreference: state.datePreference,
    characterOverrides: state.characterOverrides,
    progress: state.progress,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Ignore storage quota errors
  }
}

const saved = loadSaved();
const state: RuntimeState = {
  ...saved,
  screen: saved.userGender && saved.datePreference ? 'lounge' : 'setup',
  activeCharacterId: null,
  stage: 'intro',
  showIntroTranslation: false,
  selectedWord: null,
  cards: { order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], cursor: 0, flipped: false, filterReviewOnly: false },
  quiz: null,
};

const appEl = document.querySelector<HTMLElement>('#app');
if (!appEl) throw new Error('Missing #app in index.html');
const app = appEl;

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

function getProgress(id: CharacterId): DateProgress {
  return (
    state.progress[id] ?? {
      cardsKnown: [],
      cardsReview: [],
      bestScore: null,
      lastScore: null,
      completed: false,
    }
  );
}

function updateProgress(id: CharacterId, updater: (prev: DateProgress) => DateProgress): void {
  state.progress[id] = updater(getProgress(id));
  persistState();
}

function getCharacterById(id: CharacterId): CharacterDefinition {
  const found = CHARACTERS.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown character: ${id}`);
  return found;
}

function getActiveGenderForCharacter(charId: CharacterId): CharacterGender {
  const idx = CHARACTERS.findIndex((c) => c.id === charId);
  return resolveCharacterGender(state.datePreference ?? 'any', idx, state.characterOverrides[charId]);
}

function totalMasteredWords(): number {
  const unique = new Set<string>();
  for (const char of CHARACTERS) {
    const prog = getProgress(char.id);
    for (const w of prog.cardsKnown) unique.add(`${char.id}:${w}`);
  }
  return unique.size;
}

function totalCompletedDates(): number {
  return CHARACTERS.filter((c) => getProgress(c.id).completed).length;
}

function genderLabelEn(g: UserGender | DatePreference): string {
  switch (g) {
    case 'female':
      return 'Woman';
    case 'male':
      return 'Man';
    case 'nonbinary':
      return 'Non-binary';
    case 'any':
      return 'Everyone';
  }
}

function highlightIntroHtml(intro: string, words: VocabWord[], selectedWord: string | null): string {
  const wordSet = new Map<string, VocabWord>();
  for (const w of words) {
    wordSet.set(w.word.toLowerCase(), w);
  }
  // Match Italian letter sequences including accented vowels
  const tokenRegex = /[A-Za-zÀ-ÖØ-öø-ÿ]+/g;
  let result = '';
  let lastIndex = 0;
  for (const match of intro.matchAll(tokenRegex)) {
    const idx = match.index ?? 0;
    result += escapeHtml(intro.slice(lastIndex, idx));
    const token = match[0];
    const vocab = wordSet.get(token.toLowerCase());
    if (vocab) {
      const isSelected = selectedWord?.toLowerCase() === vocab.word.toLowerCase();
      result += `<button type="button" class="vocab-highlight${isSelected ? ' selected' : ''}" data-inspect-word="${escapeHtml(vocab.word)}" title="${escapeHtml(vocab.english)}">${escapeHtml(token)}</button>`;
    } else {
      result += escapeHtml(token);
    }
    lastIndex = idx + token.length;
  }
  result += escapeHtml(intro.slice(lastIndex));
  return result;
}

function renderTopbar(): string {
  const mastered = totalMasteredWords();
  const completedDates = totalCompletedDates();
  const soundOn = isSoundEnabled();

  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">☕</div>
        <div>
          <h1 class="brand-title">
            Caffè Italiano · A1
            <span class="tricolor" aria-hidden="true">
              <i style="background:#2f5d46"></i>
              <i style="background:#f6f1e7;border:1px solid #d7cab8"></i>
              <i style="background:#c2412d"></i>
            </span>
          </h1>
          <p class="brand-sub">Speed Dating Language Course · 5 Dates, 50 Essential Words</p>
        </div>
      </div>
      <div class="topbar-actions">
        ${
          state.screen !== 'setup'
            ? `<span class="pill-stat" title="Words marked known">🃏 ${mastered} / 50 parole</span>
               <span class="pill-stat" title="Dates completed">💘 ${completedDates} / 5</span>
               <button type="button" class="btn-ghost" data-action="open-setup">⚙️ Profile</button>`
            : ''
        }
        <button type="button" class="btn-ghost" data-action="toggle-sound" aria-pressed="${soundOn}">
          ${soundOn ? '🔊 Sound On' : '🔇 Muted'}
        </button>
      </div>
    </header>
  `;
}

function renderSetup(): string {
  const previewGender: CharacterGender =
    state.datePreference && state.datePreference !== 'any' ? state.datePreference : 'female';
  const ready = Boolean(state.userGender && state.datePreference);

  return `
    ${renderTopbar()}
    <section class="setup-card">
      <div class="setup-hero">
        <div>
          <span class="eyebrow">Livello A1 · Serata Speed Date</span>
          <h2 class="setup-title">Learn Italian over five café speed dates.</h2>
          <p class="setup-lead">
            Pull up a chair at our Roman espresso bar. Meet five charming locals, listen to their A1 introductions,
            study <strong>10 vocabulary cards</strong> pulled from each conversation, and pass a
            <strong>fill-in-the-sentence test</strong> to spark a second date.
          </p>
          <div class="feature-pills">
            <span class="feature-pill">🩺 Doctor</span>
            <span class="feature-pill">💻 IT Nerd</span>
            <span class="feature-pill">🏃 Sport Freak</span>
            <span class="feature-pill">🧳 Travel Enthusiast</span>
            <span class="feature-pill">📚 Teacher</span>
          </div>
        </div>
        <div class="preview-strip">
          <div class="avatar-cluster">
            ${CHARACTERS.map((c, idx) =>
              renderPortraitSvg(
                c.id,
                resolveCharacterGender(state.datePreference ?? 'any', idx),
                64,
              ),
            ).join('')}
          </div>
          <span class="setup-hint">
            ${
              state.datePreference
                ? `Showing ${genderLabelEn(state.datePreference).toLowerCase()} matches · Italian grammar adapts to you`
                : `Pick your profile below to seat your ${previewGender === 'female' ? 'dates' : 'dates'}`
            }
          </span>
        </div>
      </div>

      <div class="setup-steps">
        <div class="choice-group">
          <h2>1. Your gender <span style="font-weight:400;color:var(--espresso-soft)">(Chi sei?)</span></h2>
          <p>Italian adjectives adapt to your grammatical gender (e.g. <em>pronta</em> vs <em>pronto</em>).</p>
          <div class="choice-grid">
            ${(
              [
                { id: 'female', it: 'Donna', en: 'Woman (she/her)' },
                { id: 'male', it: 'Uomo', en: 'Man (he/him)' },
                { id: 'nonbinary', it: 'Non-binario', en: 'Non-binary' },
              ] as const
            )
              .map(
                (opt) => `
              <button
                type="button"
                class="choice-btn${state.userGender === opt.id ? ' active' : ''}"
                data-user-gender="${opt.id}"
              >
                <strong>${opt.it}</strong>
                <span>${opt.en}</span>
              </button>
            `,
              )
              .join('')}
          </div>
        </div>

        <div class="choice-group">
          <h2>2. Who you want to meet <span style="font-weight:400;color:var(--espresso-soft)">(Chi cerchi?)</span></h2>
          <p>Choose the gender of the five characters waiting at the speed-dating tables.</p>
          <div class="choice-grid">
            ${(
              [
                { id: 'female', it: 'Donne', en: 'Women' },
                { id: 'male', it: 'Uomini', en: 'Men' },
                { id: 'nonbinary', it: 'Non-binari', en: 'Non-binary' },
                { id: 'any', it: 'Tutti', en: 'Mix / Choose per table' },
              ] as const
            )
              .map(
                (opt) => `
              <button
                type="button"
                class="choice-btn${state.datePreference === opt.id ? ' active' : ''}"
                data-date-pref="${opt.id}"
              >
                <strong>${opt.it}</strong>
                <span>${opt.en}</span>
              </button>
            `,
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="setup-footer">
        <span class="setup-hint">
          ${
            ready
              ? `Ready! You (${genderLabelEn(state.userGender!)}) meeting ${genderLabelEn(state.datePreference!)}.`
              : 'Select both options above to begin your evening.'
          }
        </span>
        <button type="button" class="btn-primary" data-action="enter-lounge" ${ready ? '' : 'disabled'}>
          🔔 Entra nel Caffè! (Start Speed Dating)
        </button>
      </div>
    </section>
  `;
}

function renderLounge(): string {
  const userGender = state.userGender ?? 'nonbinary';
  const datePref = state.datePreference ?? 'any';

  return `
    ${renderTopbar()}
    <section>
      <div class="lounge-header">
        <div>
          <span class="eyebrow">
            You: ${genderLabelEn(userGender)} · Meeting: ${genderLabelEn(datePref)}
          </span>
          <h1>Choose Your Table</h1>
          <p>Each date lasts 3 steps: listen to their A1 intro, flip 10 memory cards, and complete the sentence quiz.</p>
        </div>
        ${
          totalMasteredWords() > 0 || totalCompletedDates() > 0
            ? `<button type="button" class="btn-ghost" data-action="reset-progress">↺ Reset Progress</button>`
            : ''
        }
      </div>

      <div class="table-grid">
        ${CHARACTERS.map((char) => {
          const gender = getActiveGenderForCharacter(char.id);
          const persona = char.personas[gender];
          const prog = getProgress(char.id);
          const statusClass = prog.completed
            ? 'matched'
            : prog.cardsKnown.length > 0 || prog.cardsReview.length > 0
              ? 'in-progress'
              : 'fresh';
          const statusText = prog.completed
            ? `💘 Match · Best ${prog.bestScore ?? 0}/10`
            : prog.cardsKnown.length > 0
              ? `📖 ${prog.cardsKnown.length}/10 cards known`
              : '✨ New Date';

          return `
            <article class="table-card">
              <div class="table-card-top">
                ${renderPortraitSvg(char.id, gender, 84)}
                <div>
                  <span class="table-num">Table ${char.tableNumber} · ${char.emoji} ${char.archetypeEn}</span>
                  <h2 class="table-name">${escapeHtml(persona.name)}</h2>
                  <div class="table-role" style="color:${char.accentColor}">${escapeHtml(persona.roleLabel)}</div>
                </div>
              </div>
              <p class="table-tagline">${escapeHtml(persona.tagline)}</p>
              ${
                datePref === 'any'
                  ? `<div class="mini-gender-row">
                      <span>Seat:</span>
                      ${(['female', 'male', 'nonbinary'] as const)
                        .map(
                          (g) => `<button
                            type="button"
                            class="mini-gender-btn${gender === g ? ' active' : ''}"
                            data-char-gender="${char.id}:${g}"
                          >${g === 'female' ? 'Donna' : g === 'male' ? 'Uomo' : 'NB'}</button>`,
                        )
                        .join('')}
                    </div>`
                  : ''
              }
              <div class="table-meta">
                <span class="status-badge ${statusClass}">${statusText}</span>
                <button type="button" class="btn-primary" style="padding:0.55rem 1rem;font-size:0.88rem" data-start-date="${char.id}">
                  ${prog.completed ? 'Visit Again →' : 'Start Date →'}
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function renderDateHeader(char: CharacterDefinition, gender: CharacterGender): string {
  const persona = char.personas[gender];
  const stages: Array<{ id: DateStage; label: string }> = [
    { id: 'intro', label: '1. Presentazione' },
    { id: 'cards', label: '2. Carte Memoria (10)' },
    { id: 'quiz', label: '3. Test Finale' },
  ];

  return `
    <div class="date-nav">
      <button type="button" class="btn-ghost" data-action="back-lounge">← All 5 Tables</button>
      <div class="stepper" role="tablist" aria-label="Date stages">
        ${stages
          .map(
            (s) => `<button
              type="button"
              class="step-tab${state.stage === s.id || (state.stage === 'result' && s.id === 'quiz') ? ' active' : ''}"
              data-goto-stage="${s.id}"
            >${s.label}</button>`,
          )
          .join('')}
      </div>
      <span class="pill-stat">Table ${char.tableNumber} · ${escapeHtml(persona.name)}</span>
    </div>
  `;
}

function renderIntroStage(char: CharacterDefinition, gender: CharacterGender): string {
  const userGender = state.userGender ?? 'nonbinary';
  const persona = char.personas[gender];
  const introText = renderIntroText(persona.introIt, userGender);
  const inspected = state.selectedWord
    ? char.words.find((w) => w.word.toLowerCase() === state.selectedWord!.toLowerCase()) ?? null
    : null;

  return `
    <div class="intro-layout">
      <aside class="date-profile-card">
        ${renderPortraitSvg(char.id, gender, 128)}
        <h2>${escapeHtml(persona.name)}</h2>
        <div class="date-profile-role">${char.emoji} ${escapeHtml(persona.roleLabel)} (${char.archetypeEn})</div>
        <div class="date-bell-tag">🔔 Table ${char.tableNumber} · A1 Italian</div>
      </aside>

      <div>
        <div class="speech-box">
          <div class="speech-controls">
            <span class="eyebrow">Speed Date Intro · 10 Key Words Highlighted</span>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap">
              <button type="button" class="btn-ghost" data-action="speak-intro">🔊 Ascolta (Listen)</button>
              <button type="button" class="btn-ghost" data-action="toggle-translation">
                ${state.showIntroTranslation ? '🙈 Hide English' : '🇬🇧 English Translation'}
              </button>
            </div>
          </div>

          <p class="speech-text">${highlightIntroHtml(introText, char.words, state.selectedWord)}</p>

          ${
            state.showIntroTranslation
              ? `<div class="translation-box"><strong>English:</strong> ${escapeHtml(persona.introEn)}</div>`
              : ''
          }
        </div>

        ${
          inspected
            ? `<div class="word-inspector">
                <div>
                  <strong style="font-size:1.1rem">${escapeHtml(inspected.word)}</strong>
                  <span class="grammar-tag" style="margin-left:0.4rem">${escapeHtml(inspected.grammar)}</span>
                  <span style="margin-left:0.5rem;color:var(--espresso-soft)">/${escapeHtml(inspected.pronunciation)}/</span>
                  <div style="margin-top:0.25rem"><strong>Meaning:</strong> ${escapeHtml(inspected.english)}</div>
                </div>
                <button type="button" class="btn-ghost" data-speak-word="${escapeHtml(inspected.word)}">🔊 Pronounce</button>
              </div>`
            : `<p class="setup-hint" style="margin:0.9rem 0 0">💡 Tap any highlighted word in ${escapeHtml(persona.name.split(' ')[0] ?? 'their')}'s intro (or below) to preview its meaning and pronunciation.</p>`
        }

        <div class="word-chip-strip" aria-label="10 words from this introduction">
          ${char.words
            .map(
              (w) => `<button
                type="button"
                class="word-chip${state.selectedWord?.toLowerCase() === w.word.toLowerCase() ? ' selected' : ''}"
                data-inspect-word="${escapeHtml(w.word)}"
              >${escapeHtml(w.word)}</button>`,
            )
            .join('')}
        </div>

        <div class="stage-footer">
          <span class="setup-hint">10 words pulled directly from this introduction</span>
          <button type="button" class="btn-primary" data-goto-stage="cards">
            🃏 Study 10 Memory Cards →
          </button>
        </div>
      </div>
    </div>
  `;
}

function getFilteredOrder(char: CharacterDefinition): number[] {
  const prog = getProgress(char.id);
  if (!state.cards.filterReviewOnly) return state.cards.order;
  const filtered = state.cards.order.filter((idx) => {
    const word = char.words[idx]?.word;
    return word ? !prog.cardsKnown.includes(word) : false;
  });
  return filtered.length > 0 ? filtered : state.cards.order;
}

function renderCardsStage(char: CharacterDefinition): string {
  const prog = getProgress(char.id);
  const activeOrder = getFilteredOrder(char);
  const safeCursor = Math.min(state.cards.cursor, activeOrder.length - 1);
  state.cards.cursor = Math.max(0, safeCursor);

  const wordIdx = activeOrder[state.cards.cursor] ?? 0;
  const card = char.words[wordIdx]!;
  const isKnown = prog.cardsKnown.includes(card.word);
  const isReview = prog.cardsReview.includes(card.word);
  const knownCount = prog.cardsKnown.length;
  const pct = Math.round(((state.cards.cursor + 1) / activeOrder.length) * 100);

  return `
    <div class="cards-header">
      <div>
        <h2 style="margin:0;font-family:var(--font-display)">Memory Cards · ${knownCount} / 10 mastered</h2>
        <p style="margin:0.15rem 0 0;font-size:0.86rem;color:var(--espresso-soft)">
          Card ${state.cards.cursor + 1} of ${activeOrder.length} · Click card or press Space to flip · ←/→ to navigate
        </p>
      </div>
      <div style="display:flex;gap:0.45rem;flex-wrap:wrap">
        <button type="button" class="btn-ghost" data-action="shuffle-cards">🔀 Shuffle</button>
        <button type="button" class="btn-ghost" data-action="toggle-review-filter">
          ${state.cards.filterReviewOnly ? '📋 Show All 10' : `🎯 Still Learning (${Math.max(0, 10 - knownCount)})`}
        </button>
      </div>
    </div>

    <div class="progress-track" aria-hidden="true">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="flashcard-stage">
      <div
        class="flashcard${state.cards.flipped ? ' flipped' : ''}"
        role="button"
        tabindex="0"
        aria-label="Flashcard for ${escapeHtml(card.word)}. Press Space or click to flip."
        data-action="flip-card"
      >
        <div class="card-face card-front">
          <div class="card-top-row">
            <span class="grammar-tag">${escapeHtml(card.grammar)}</span>
            <button type="button" class="btn-ghost" data-speak-word="${escapeHtml(card.word)}">🔊 Ascolta</button>
          </div>
          <div class="card-center">
            <h3 class="card-word-it">${escapeHtml(card.word)}</h3>
            <p class="card-phonetic">/${escapeHtml(card.pronunciation)}/</p>
          </div>
          <div class="card-hint-bottom">
            ${isKnown ? '✅ Marked as known · ' : isReview ? '🔁 Marked for review · ' : ''}Click or press Space to see English
          </div>
        </div>

        <div class="card-face card-back">
          <div class="card-top-row">
            <span class="grammar-tag">${escapeHtml(card.word)} · ${escapeHtml(card.grammar)}</span>
            <button type="button" class="btn-ghost" data-speak-word="${escapeHtml(card.exampleIt)}">🔊 Example</button>
          </div>
          <div class="card-center">
            <h3 class="card-meaning">${escapeHtml(card.english)}</h3>
            <div class="card-example">
              <div><strong>${escapeHtml(card.exampleIt)}</strong></div>
              <div style="color:var(--espresso-soft);margin-top:0.2rem">${escapeHtml(card.exampleEn)}</div>
            </div>
          </div>
          <div class="card-hint-bottom">Rate your memory below or click to flip back</div>
        </div>
      </div>
    </div>

    <div class="cards-actions">
      <button type="button" class="btn-secondary" data-action="prev-card">← Prev</button>
      <button type="button" class="btn-secondary" data-mark-card="review">🔁 Ripassa (Practice)</button>
      <button type="button" class="btn-olive" data-mark-card="known">✅ Lo so! (Know it)</button>
      <button type="button" class="btn-secondary" data-action="next-card">Next →</button>
    </div>

    <div class="deck-dots" aria-label="Jump to word card">
      ${activeOrder
        .map((wIdx, pos) => {
          const w = char.words[wIdx]!;
          const cls = prog.cardsKnown.includes(w.word)
            ? 'known'
            : prog.cardsReview.includes(w.word)
              ? 'review'
              : '';
          return `<button
            type="button"
            class="deck-dot ${cls}${pos === state.cards.cursor ? ' current' : ''}"
            data-jump-card="${pos}"
          >${escapeHtml(w.word)}</button>`;
        })
        .join('')}
    </div>

    <div class="stage-footer">
      <button type="button" class="btn-ghost" data-goto-stage="intro">← Back to Intro</button>
      <button type="button" class="btn-primary" data-action="start-quiz">
        ✍️ Take Fill-in-the-Sentence Test →
      </button>
    </div>
  `;
}

function buildQuizSession(char: CharacterDefinition): QuizSession {
  const shuffledQuestions = shuffleArray(char.quiz).map((q) => ({
    ...q,
    options: shuffleArray([q.answer, ...q.distractors]),
  }));
  return {
    questions: shuffledQuestions,
    index: 0,
    selectedOption: null,
    answers: [],
    showHint: false,
  };
}

function renderQuizStage(): string {
  const quiz = state.quiz;
  if (!quiz) return '';
  const q = quiz.questions[quiz.index]!;
  const answered = quiz.selectedOption !== null;
  const isCorrect = answered && quiz.selectedOption === q.answer;
  const pct = Math.round(((quiz.index + (answered ? 1 : 0)) / quiz.questions.length) * 100);
  const fullSentence = `${q.before}${q.answer}${q.after}`;

  return `
    <div class="quiz-box">
      <div class="cards-header">
        <div>
          <h2 style="margin:0;font-family:var(--font-display)">Completa la frase · Question ${quiz.index + 1} / ${quiz.questions.length}</h2>
          <p style="margin:0.15rem 0 0;font-size:0.86rem;color:var(--espresso-soft)">
            Choose the right Italian word from this date to complete the sentence.
          </p>
        </div>
        <button type="button" class="btn-ghost" data-action="toggle-quiz-hint">
          ${quiz.showHint ? '🙈 Hide Clue' : '💡 English Clue'}
        </button>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="quiz-sentence-card">
        <p class="quiz-sentence">
          ${escapeHtml(q.before)}<span class="blank-slot${answered ? (isCorrect ? ' correct' : ' wrong') : ''}">${
            answered ? escapeHtml(quiz.selectedOption!) : '________'
          }</span>${escapeHtml(q.after)}
        </p>
        ${
          quiz.showHint || answered
            ? `<p style="margin:0.85rem 0 0;color:var(--espresso-soft);font-size:0.94rem">🇬🇧 ${escapeHtml(q.englishHint)}</p>`
            : ''
        }
      </div>

      <div class="quiz-options">
        ${q.options
          .map((opt, idx) => {
            let cls = '';
            if (answered) {
              if (opt === q.answer) cls = ' correct';
              else if (opt === quiz.selectedOption) cls = ' wrong';
            }
            return `
              <button
                type="button"
                class="option-btn${cls}"
                data-quiz-option="${escapeHtml(opt)}"
                ${answered ? 'disabled' : ''}
              >
                <span>${escapeHtml(opt)}</span>
                <span class="option-key">${idx + 1}</span>
              </button>
            `;
          })
          .join('')}
      </div>

      ${
        answered
          ? `<div class="quiz-feedback ${isCorrect ? 'correct' : 'wrong'}">
              <div>
                <strong>${isCorrect ? '✨ Esatto!' : `❌ Quasi! The right word is "${escapeHtml(q.answer)}".`}</strong>
                <div style="font-size:0.86rem;margin-top:0.15rem">${escapeHtml(fullSentence)}</div>
              </div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
                <button type="button" class="btn-ghost" data-speak-word="${escapeHtml(fullSentence)}">🔊 Listen</button>
                <button type="button" class="btn-primary" data-action="next-question">
                  ${quiz.index + 1 < quiz.questions.length ? 'Next Sentence →' : 'See Date Result 💘'}
                </button>
              </div>
            </div>`
          : `<div class="stage-footer">
              <button type="button" class="btn-ghost" data-goto-stage="cards">← Review Memory Cards</button>
              <span class="setup-hint">Press keys 1–4 to answer quickly</span>
            </div>`
      }
    </div>
  `;
}

function renderResultStage(char: CharacterDefinition, gender: CharacterGender): string {
  const quiz = state.quiz;
  if (!quiz) return '';
  const persona = char.personas[gender];
  const userGender = state.userGender ?? 'nonbinary';
  const score = quiz.answers.filter((a) => a.isCorrect).length;
  const total = quiz.questions.length;
  const simpatico = formatUserAdjective(userGender, { f: 'simpatica', m: 'simpatico', nb: 'brillante' });
  const bravo = formatUserAdjective(userGender, { f: 'brava', m: 'bravo', nb: 'in gamba' });

  let headline = '';
  let reaction = '';
  if (score >= 8) {
    headline = '💘 Scintilla! Second Date Unlocked!';
    reaction = `"Che chimica! Sei davvero ${simpatico} e molto ${bravo} in italiano. Prendiamo un altro caffè presto?"`;
  } else if (score >= 5) {
    headline = '☕ Ottimo Appuntamento!';
    reaction = `"Mi sono divertito molto a parlare con te! Con un piccolo ripasso sarai ancora più ${bravo}!"`;
  } else {
    headline = '📖 Ripassiamo insieme!';
    reaction = `"Nessun problema, l'italiano richiede pratica! Dai un'altra occhiata alle carte memoria e riproviamo."`;
  }

  const nextCharIndex = (CHARACTERS.findIndex((c) => c.id === char.id) + 1) % CHARACTERS.length;
  const nextChar = CHARACTERS[nextCharIndex]!;

  return `
    <div class="result-card">
      <div style="display:flex;justify-content:center;margin-bottom:0.75rem">
        ${renderPortraitSvg(char.id, gender, 96)}
      </div>
      <div class="score-ring">
        <strong>${score}/${total}</strong>
        <span>Score</span>
      </div>
      <h2 style="margin:0.2rem 0 0.45rem;font-family:var(--font-display);font-size:1.7rem">${headline}</h2>
      <p style="margin:0 auto;max-width:520px;color:var(--espresso-soft);font-style:italic">
        ${escapeHtml(persona.name)}: ${escapeHtml(reaction)}
      </p>

      <div class="review-list">
        ${quiz.answers
          .map(
            (a) => `
          <div class="review-item">
            <div>
              <span>${a.isCorrect ? '✅' : '❌'}</span>
              <span>${escapeHtml(a.question.before)}<strong>${escapeHtml(a.question.answer)}</strong>${escapeHtml(a.question.after)}</span>
              ${
                !a.isCorrect
                  ? `<span style="color:#991b1b;font-size:0.82rem"> (you picked: ${escapeHtml(a.chosen)})</span>`
                  : ''
              }
            </div>
            <button type="button" class="btn-ghost" data-speak-word="${escapeHtml(a.question.before + a.question.answer + a.question.after)}">🔊</button>
          </div>
        `,
          )
          .join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;margin-top:1.25rem">
        <button type="button" class="btn-secondary" data-goto-stage="cards">🃏 Review Memory Cards</button>
        <button type="button" class="btn-secondary" data-action="start-quiz">🔄 Retry Test</button>
        <button type="button" class="btn-primary" data-start-date="${nextChar.id}">
          🔔 Next Date: ${nextChar.emoji} ${nextChar.archetypeEn} →
        </button>
      </div>
    </div>
  `;
}

function renderDateScreen(): string {
  if (!state.activeCharacterId) return renderLounge();
  const char = getCharacterById(state.activeCharacterId);
  const gender = getActiveGenderForCharacter(char.id);

  let body = '';
  if (state.stage === 'intro') body = renderIntroStage(char, gender);
  else if (state.stage === 'cards') body = renderCardsStage(char);
  else if (state.stage === 'quiz') body = renderQuizStage();
  else body = renderResultStage(char, gender);

  return `
    ${renderTopbar()}
    <section class="date-shell">
      ${renderDateHeader(char, gender)}
      ${body}
    </section>
  `;
}

function render(): void {
  if (state.screen === 'setup') app.innerHTML = renderSetup();
  else if (state.screen === 'lounge') app.innerHTML = renderLounge();
  else app.innerHTML = renderDateScreen();
}

function startDate(id: CharacterId): void {
  playBell();
  state.activeCharacterId = id;
  state.screen = 'date';
  state.stage = 'intro';
  state.showIntroTranslation = false;
  state.selectedWord = null;
  state.cards = { order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], cursor: 0, flipped: false, filterReviewOnly: false };
  state.quiz = null;
  render();
}

function submitQuizAnswer(option: string): void {
  if (!state.quiz || state.quiz.selectedOption !== null || !state.activeCharacterId) return;
  const q = state.quiz.questions[state.quiz.index]!;
  const isCorrect = option === q.answer;
  state.quiz.selectedOption = option;
  state.quiz.answers.push({ question: q, chosen: option, isCorrect });
  if (isCorrect) playCorrect();
  else playWrong();
  render();
}

function advanceQuiz(): void {
  if (!state.quiz || !state.activeCharacterId) return;
  if (state.quiz.index + 1 < state.quiz.questions.length) {
    state.quiz.index += 1;
    state.quiz.selectedOption = null;
    state.quiz.showHint = false;
    render();
    return;
  }

  // Finished test
  const score = state.quiz.answers.filter((a) => a.isCorrect).length;
  const charId = state.activeCharacterId;
  updateProgress(charId, (prev) => ({
    ...prev,
    lastScore: score,
    bestScore: prev.bestScore === null ? score : Math.max(prev.bestScore, score),
    completed: true,
  }));
  state.stage = 'result';
  if (score >= 7) playCelebration();
  else playBell();
  render();
}

app.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const btn = target.closest<HTMLElement>('[data-action], [data-user-gender], [data-date-pref], [data-char-gender], [data-start-date], [data-goto-stage], [data-inspect-word], [data-speak-word], [data-mark-card], [data-jump-card], [data-quiz-option]');
  if (!btn) return;

  if (btn.dataset.userGender) {
    state.userGender = btn.dataset.userGender as UserGender;
    persistState();
    render();
    return;
  }

  if (btn.dataset.datePref) {
    state.datePreference = btn.dataset.datePref as DatePreference;
    state.characterOverrides = {};
    persistState();
    render();
    return;
  }

  if (btn.dataset.charGender) {
    const [charId, g] = btn.dataset.charGender.split(':') as [CharacterId, CharacterGender];
    state.characterOverrides[charId] = g;
    persistState();
    render();
    return;
  }

  if (btn.dataset.startDate) {
    startDate(btn.dataset.startDate as CharacterId);
    return;
  }

  if (btn.dataset.gotoStage && state.activeCharacterId) {
    const nextStage = btn.dataset.gotoStage as DateStage;
    if (nextStage === 'quiz') {
      const char = getCharacterById(state.activeCharacterId);
      state.quiz = buildQuizSession(char);
    }
    state.stage = nextStage;
    render();
    return;
  }

  if (btn.dataset.inspectWord && state.activeCharacterId) {
    const word = btn.dataset.inspectWord;
    state.selectedWord = word;
    speakItalian(word);
    render();
    return;
  }

  if (btn.dataset.speakWord) {
    event.stopPropagation();
    speakItalian(btn.dataset.speakWord);
    return;
  }

  if (btn.dataset.markCard && state.activeCharacterId) {
    const char = getCharacterById(state.activeCharacterId);
    const activeOrder = getFilteredOrder(char);
    const wordIdx = activeOrder[state.cards.cursor] ?? 0;
    const word = char.words[wordIdx]!.word;
    const mark = btn.dataset.markCard as 'known' | 'review';

    updateProgress(char.id, (prev) => {
      const known = new Set(prev.cardsKnown);
      const review = new Set(prev.cardsReview);
      if (mark === 'known') {
        known.add(word);
        review.delete(word);
        playCorrect();
      } else {
        review.add(word);
        known.delete(word);
        playFlip();
      }
      return { ...prev, cardsKnown: [...known], cardsReview: [...review] };
    });

    const newOrder = getFilteredOrder(char);
    state.cards.flipped = false;
    state.cards.cursor = (state.cards.cursor + 1) % newOrder.length;
    render();
    return;
  }

  if (btn.dataset.jumpCard !== undefined) {
    state.cards.cursor = Number(btn.dataset.jumpCard);
    state.cards.flipped = false;
    render();
    return;
  }

  if (btn.dataset.quizOption) {
    submitQuizAnswer(btn.dataset.quizOption);
    return;
  }

  const action = btn.dataset.action;
  switch (action) {
    case 'toggle-sound':
      setSoundEnabled(!isSoundEnabled());
      render();
      break;
    case 'open-setup':
      stopSpeaking();
      state.screen = 'setup';
      render();
      break;
    case 'enter-lounge':
      if (state.userGender && state.datePreference) {
        playBell();
        state.screen = 'lounge';
        render();
      }
      break;
    case 'reset-progress':
      state.progress = {};
      persistState();
      render();
      break;
    case 'back-lounge':
      stopSpeaking();
      state.screen = 'lounge';
      state.activeCharacterId = null;
      render();
      break;
    case 'speak-intro':
      if (state.activeCharacterId) {
        const char = getCharacterById(state.activeCharacterId);
        const gender = getActiveGenderForCharacter(char.id);
        const text = renderIntroText(char.personas[gender].introIt, state.userGender ?? 'nonbinary');
        speakItalian(text, 0.9, gender);
      }
      break;
    case 'toggle-translation':
      state.showIntroTranslation = !state.showIntroTranslation;
      render();
      break;
    case 'flip-card':
      state.cards.flipped = !state.cards.flipped;
      playFlip();
      render();
      break;
    case 'next-card':
      if (state.activeCharacterId) {
        const len = getFilteredOrder(getCharacterById(state.activeCharacterId)).length;
        state.cards.cursor = (state.cards.cursor + 1) % len;
        state.cards.flipped = false;
        render();
      }
      break;
    case 'prev-card':
      if (state.activeCharacterId) {
        const len = getFilteredOrder(getCharacterById(state.activeCharacterId)).length;
        state.cards.cursor = (state.cards.cursor - 1 + len) % len;
        state.cards.flipped = false;
        render();
      }
      break;
    case 'shuffle-cards':
      state.cards.order = shuffleArray(state.cards.order);
      state.cards.cursor = 0;
      state.cards.flipped = false;
      render();
      break;
    case 'toggle-review-filter':
      state.cards.filterReviewOnly = !state.cards.filterReviewOnly;
      state.cards.cursor = 0;
      state.cards.flipped = false;
      render();
      break;
    case 'start-quiz':
      if (state.activeCharacterId) {
        const char = getCharacterById(state.activeCharacterId);
        state.quiz = buildQuizSession(char);
        state.stage = 'quiz';
        render();
      }
      break;
    case 'toggle-quiz-hint':
      if (state.quiz) {
        state.quiz.showHint = !state.quiz.showHint;
        render();
      }
      break;
    case 'next-question':
      advanceQuiz();
      break;
  }
});

document.addEventListener('keydown', (event) => {
  if (state.screen !== 'date' || !state.activeCharacterId) return;

  if (state.stage === 'cards') {
    const len = getFilteredOrder(getCharacterById(state.activeCharacterId)).length;
    if (event.code === 'Space') {
      event.preventDefault();
      state.cards.flipped = !state.cards.flipped;
      playFlip();
      render();
    } else if (event.key === 'ArrowRight') {
      state.cards.cursor = (state.cards.cursor + 1) % len;
      state.cards.flipped = false;
      render();
    } else if (event.key === 'ArrowLeft') {
      state.cards.cursor = (state.cards.cursor - 1 + len) % len;
      state.cards.flipped = false;
      render();
    }
  } else if (state.stage === 'quiz' && state.quiz) {
    if (state.quiz.selectedOption === null) {
      const idx = ['1', '2', '3', '4'].indexOf(event.key);
      if (idx !== -1) {
        const opt = state.quiz.questions[state.quiz.index]?.options[idx];
        if (opt) submitQuizAnswer(opt);
      }
    } else if (event.key === 'Enter') {
      advanceQuiz();
    }
  }
});

render();
