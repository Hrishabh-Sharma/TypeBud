/**
 * TypeBud — Modern Browser-Based Typing Speed Game & Beginner Typing Academy
 * Tagline: Practice. Improve. Type Faster.
 * Pure Vanilla JavaScript (No frameworks, no external libraries)
 */

(function () {
  'use strict';
// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function setTheme(theme) {
  const isLight = theme === 'light';

  document.body.classList.toggle('light-theme', isLight);

  themeIcon.textContent = isLight ? '🌙' : '☀️';

  themeToggle.setAttribute(
    'aria-label',
    isLight ? 'Switch to dark theme' : 'Switch to light theme'
  );

  themeToggle.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';

  localStorage.setItem('typebud-theme', theme);
}

setTheme(localStorage.getItem('typebud-theme') || 'light');

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.contains('light-theme');
  setTheme(isLight ? 'dark' : 'light');
});


// Size the practice rail from the top of the settings row down to the
// bottom of the keyboard guide. This runs after the rail is inserted.
function syncPracticeRailHeight(panel){
  const settings=document.querySelector('.settings-bar');
  const content=document.querySelector('.arena-card');
  if(!panel||!settings||!content) return;
  const update=()=>{
    if(window.matchMedia('(max-width: 760px)').matches){
      panel.style.removeProperty('--tb-practice-match-height');
      return;
    }
    const top=settings.getBoundingClientRect().top;
    const bottom=content.getBoundingClientRect().bottom;
    const h=Math.round(bottom-top);
    if(h>0) panel.style.setProperty('--tb-practice-match-height',h+'px');
  };
  update();
  if('ResizeObserver' in window){
    const ro=new ResizeObserver(update);
    [settings,content].filter(Boolean).forEach(el=>ro.observe(el));
  }
  window.addEventListener('resize',update,{passive:true});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(update);
}
  // ==========================================================================
  // BEGINNER TYPING CURRICULUM (10 Step-by-Step Lessons)
  // ==========================================================================

  const BEGINNER_LESSONS = [
    {
      id: 1,
      title: "Home Row Anchors (F & J)",
      instruction: "Rest your left index finger on F and right index finger on J. Feel the small raised bump on each key! Keep wrists floating comfortably.",
      drill: "f j f j ff jj fff jjj fj jf fj fj jf jf ff jj fj fj"
    },
    {
      id: 2,
      title: "Inner Home Row (D & K)",
      instruction: "Left middle finger stays on D; right middle finger stays on K. Strike with a light, rhythmic tap.",
      drill: "d k dk kd dd kk f d j k fd jk dk fj kf jd dk jk fd kj"
    },
    {
      id: 3,
      title: "Ring Finger Keys (S & L)",
      instruction: "Left ring finger rests on S; right ring finger rests on L. Keep all other fingers gently anchored on their home keys.",
      drill: "s l sl ls ss ll as ld sk fl dslk lskd sl fl ks ld sl"
    },
    {
      id: 4,
      title: "Pinky Anchor Keys (A & ;)",
      instruction: "Rest left pinky on A and right pinky on semicolon (;). All 8 home row fingers are now established in home position!",
      drill: "a ; aa ;; a; ;a fa ja da ka sa la a; ;a fa la ka da sa"
    },
    {
      id: 5,
      title: "Full Home Row Words",
      instruction: "Form real English words using solely home row keys without moving your hand base away from home row.",
      drill: "as ask all fall salad flask dads sad lad salads falls flasks"
    },
    {
      id: 6,
      title: "Top Row Vowels (E & I)",
      instruction: "Reach left middle finger upward to E; reach right middle finger upward to I. Always return immediately to home row (D & K).",
      drill: "e i ee ii fe ji de ki see side life like leaf desk idea file"
    },
    {
      id: 7,
      title: "Top Row Index Reach (R & U)",
      instruction: "Reach left index finger up to R; reach right index finger up to U. Quick upward glance, then snap fingers back to F & J.",
      drill: "r u rr uu fr ju red use run rule sure true full dark fire pure"
    },
    {
      id: 8,
      title: "Bottom Row Index Reach (V, B, N, M)",
      instruction: "Reach left index down to V and B; reach right index down to N and M. Keep finger posture curved and relaxed.",
      drill: "v b n m fv jm fb jn van man men vine beam view mask verb fine"
    },
    {
      id: 9,
      title: "Common Sight Words",
      instruction: "Seamlessly combine home row, top row, and bottom row letters. Keep your eyes on the screen, not your hands!",
      drill: "the and that have with this from they word time make good know"
    },
    {
      id: 10,
      title: "Capital Letters & Punctuation",
      instruction: "Hold Shift with your opposite pinky to capitalize letters cleanly, and finish statements with a crisp period.",
      drill: "The sun is out. A quick start helps. Keep it up. Practice daily."
    },
    { id: 11, title: "Top Row Reach: Q W O P", instruction: "Reach with the pinky and ring fingers while keeping your other fingers near the home row.", drill: "q w o p qw op pow wow pop quit power proper" },
    { id: 12, title: "Bottom Row: Z X C", instruction: "Move down from the home row and return after each reach.", drill: "z x c zx xc cz mix box taxi exact exercise" },
    { id: 13, title: "Bottom Row: N M", instruction: "Use the right index finger for N and M, returning to J between reaches.", drill: "n m nm mn man men mine name moon many" },
    { id: 14, title: "Difficult Letter Pairs", instruction: "Practise common transitions slowly first, then build a steady rhythm.", drill: "th he in er an re on at en nd ti es or te of" },
    { id: 15, title: "Common Short Words", instruction: "Focus on accuracy and even spacing between short words.", drill: "this that with from have were they your make just" },
    { id: 16, title: "Longer Words", instruction: "Keep your wrists relaxed and avoid looking down at the keyboard.", drill: "practice keyboard movement accuracy comfortable improve" },
    { id: 17, title: "Numbers Row", instruction: "Reach carefully for each number and return your fingers to the home row.", drill: "12345 67890 2026 13579 24680 102938 564738" },
    { id: 18, title: "Punctuation Practice", instruction: "Use the correct fingers for punctuation and keep spaces consistent.", drill: "Wait, what? Yes! It works. Type; pause, then continue." },
    { id: 19, title: "Sentence Flow", instruction: "Type complete sentences with consistent rhythm and clean punctuation.", drill: "Small steps create steady progress. Accuracy comes before speed." },
    { id: 20, title: "Final Mixed Assessment", instruction: "Combine letters, numbers and punctuation while maintaining control.", drill: "TypeBud 2026: practise with focus, build accuracy, and improve every day."
    }
  ];

  // ==========================================================================
  // TOUCH TYPING FINGER MAPPINGS & HANDS INTEGRATION
  // ==========================================================================

  const FINGER_MAP = {
    // Numbers
    '1': { finger: 'Left Pinky', class: 'finger-pinky', fingerId: 'left-pinky' },
    '2': { finger: 'Left Ring', class: 'finger-ring', fingerId: 'left-ring' },
    '3': { finger: 'Left Middle', class: 'finger-middle', fingerId: 'left-middle' },
    '4': { finger: 'Left Index', class: 'finger-index', fingerId: 'left-index' },
    '5': { finger: 'Left Index', class: 'finger-index', fingerId: 'left-index' },
    '6': { finger: 'Right Index', class: 'finger-index', fingerId: 'right-index' },
    '7': { finger: 'Right Index', class: 'finger-index', fingerId: 'right-index' },
    '8': { finger: 'Right Middle', class: 'finger-middle', fingerId: 'right-middle' },
    '9': { finger: 'Right Ring', class: 'finger-ring', fingerId: 'right-ring' },
    '0': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },
    '-': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },
    '=': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },

    // Top Row
    'q': { finger: 'Left Pinky', class: 'finger-pinky', fingerId: 'left-pinky' },
    'w': { finger: 'Left Ring', class: 'finger-ring', fingerId: 'left-ring' },
    'e': { finger: 'Left Middle', class: 'finger-middle', fingerId: 'left-middle' },
    'r': { finger: 'Left Index', class: 'finger-index', fingerId: 'left-index' },
    't': { finger: 'Left Index', class: 'finger-index', fingerId: 'left-index' },
    'y': { finger: 'Right Index', class: 'finger-index', fingerId: 'right-index' },
    'u': { finger: 'Right Index', class: 'finger-index', fingerId: 'right-index' },
    'i': { finger: 'Right Middle', class: 'finger-middle', fingerId: 'right-middle' },
    'o': { finger: 'Right Ring', class: 'finger-ring', fingerId: 'right-ring' },
    'p': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },
    '[': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },
    ']': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },

    // Home Row
    'a': { finger: 'Left Pinky', class: 'finger-pinky', fingerId: 'left-pinky' },
    's': { finger: 'Left Ring', class: 'finger-ring', fingerId: 'left-ring' },
    'd': { finger: 'Left Middle', class: 'finger-middle', fingerId: 'left-middle' },
    'f': { finger: 'Left Index', class: 'finger-index', fingerId: 'left-index', isAnchor: true },
    'g': { finger: 'Left Index', class: 'finger-index', fingerId: 'left-index' },
    'h': { finger: 'Right Index', class: 'finger-index', fingerId: 'right-index' },
    'j': { finger: 'Right Index', class: 'finger-index', fingerId: 'right-index', isAnchor: true },
    'k': { finger: 'Right Middle', class: 'finger-middle', fingerId: 'right-middle' },
    'l': { finger: 'Right Ring', class: 'finger-ring', fingerId: 'right-ring' },
    ';': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },
    '\'': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },

    // Bottom Row
    'z': { finger: 'Left Pinky', class: 'finger-pinky', fingerId: 'left-pinky' },
    'x': { finger: 'Left Ring', class: 'finger-ring', fingerId: 'left-ring' },
    'c': { finger: 'Left Middle', class: 'finger-middle', fingerId: 'left-middle' },
    'v': { finger: 'Left Index', class: 'finger-index', fingerId: 'left-index' },
    'b': { finger: 'Left Index', class: 'finger-index', fingerId: 'left-index' },
    'n': { finger: 'Right Index', class: 'finger-index', fingerId: 'right-index' },
    'm': { finger: 'Right Index', class: 'finger-index', fingerId: 'right-index' },
    ',': { finger: 'Right Middle', class: 'finger-middle', fingerId: 'right-middle' },
    '.': { finger: 'Right Ring', class: 'finger-ring', fingerId: 'right-ring' },
    '/': { finger: 'Right Pinky', class: 'finger-pinky', fingerId: 'right-pinky' },

    // Space
    ' ': { finger: 'Thumb (Left/Right)', class: 'finger-thumb', fingerId: 'left-thumb' }
  };

  const KEYBOARD_LAYOUT = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', '\''],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
    [' ']
  ];

  // ==========================================================================
  // WORD CORPORA & PRESETS
  // ==========================================================================

  const CORPORA = {
    easy: [
      "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
      "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
      "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
      "an", "will", "my", "one", "all", "would", "there", "their", "what",
      "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
      "when", "make", "can", "like", "time", "no", "just", "him", "know",
      "take", "people", "into", "year", "your", "good", "some", "could",
      "them", "see", "other", "than", "then", "now", "look", "only", "come",
      "its", "over", "think", "also", "back", "after", "use", "two", "how",
      "our", "work", "first", "well", "way", "even", "new", "want", "because",
      "any", "these", "give", "day", "most", "us", "water", "long", "find",
      "very", "still", "world", "hand", "life", "tell", "write", "call", "home",
      "small", "found", "place", "read", "line", "point", "help", "great",
      "under", "name", "show", "play", "air", "away", "large", "move", "book",
      "need", "land", "differ", "turn", "house", "city", "kind", "off", "page",
      "stand", "own", "earth", "head", "high", "light", "right", "side", "walk",
      "open", "stop", "start", "sound", "draw", "press", "night", "keep", "real",
      "sea", "tree", "plant", "food", "sun", "state", "door", "room", "grow",
      "fast", "road", "plan", "form", "hard", "left", "run", "learn", "close",
      "never", "next", "few", "idea", "river", "care", "mile", "late", "face"
    ],

    medium: [
      "Clean code always looks like it was written by someone who cares.",
      "Consistency is the true foundation upon which all great skills are built.",
      "Typing with precision allows your thoughts to flow straight to the screen.",
      "The quick brown fox jumps gracefully over the lazy dog every single morning.",
      "Technology is best when it brings people together and solves real problems.",
      "Every master was once a beginner who refused to surrender to frustration.",
      "Focus on accuracy first, and the speed will naturally follow with practice.",
      "Great software engineering requires patience, clarity, and thoughtful design.",
      "A journey of a thousand miles begins with a single deliberate step forward.",
      "The beautiful thing about learning is that nobody can take it away from you.",
      "Simplicity is prerequisite for reliability in modern computer systems.",
      "Pay attention to the rhythm of your fingers across the mechanical keyboard.",
      "Clear communication is often much harder than writing complex algorithms.",
      "Small daily improvements over time lead to stunning long-term results.",
      "Do not measure your progress using someone else's ruler or timeline.",
      "The keyboard is an instrument that translates human intent into digital reality.",
      "Stay curious, keep practicing every day, and never fear making mistakes.",
      "Success is the sum of small efforts repeated day in and day out.",
      "Creativity is intelligence having fun while exploring new possibilities.",
      "Deep focus is a rare superpower in a world full of digital distractions.",
      "Write programs that do one thing well and cooperate cleanly with others.",
      "Take a deep breath, relax your shoulders, and let your fingers glide smoothly."
    ],

    hard: [
      "The quintessential aspect of synchronization lies in harmonious concurrency; race-conditions (e.g., thread locks) cause catastrophic failures.",
      "According to Moore's Law (circa 1965), computational micro-architecture undergoes exponential density scaling every 18-24 months.",
      "Phenomenological observations suggest that cognitive flow states emerge when task challenge matches personal capability precisely.",
      "Algorithmic efficiency—specifically O(n log n) versus O(n^2)—distinguishes scalable infrastructure from fragile prototypes.",
      "\"Simplicity is the ultimate sophistication,\" remarked Leonardo da Vinci, an axiom revered throughout modern software design.",
      "Cryptographic hashes (such as SHA-256) ensure irreversible integrity verification across decentralized, peer-to-peer distributed ledgers.",
      "Juxtaposed against archaic paradigms, modern asynchronous programming provides non-blocking I/O operations under heavy network loads.",
      "The labyrinthine intricacies of natural language processing encompass syntactic parsing, semantic vectors, and transformer attention mechanisms.",
      "High-performance computing demands conscientious memory management, minimizing cache-misses and eliminating redundant garbage collection cycles.",
      "Ubiquitous computing platforms require multi-faceted security protocols: OAuth 2.0 tokens, TLS 1.3 handshakes, and strict zero-trust architectures."
    ]
  };

  const PRESETS = {
    tech: "Clean architecture and modular design empower modern software systems to scale gracefully under pressure. High cohesion and loose coupling ensure that independent components can evolve without triggering cascading failures across distributed clusters. By prioritizing readable, testable code over clever shortcuts, engineering teams build sustainable technology that stands the test of time.",
    stoic: "Waste no more time arguing about what a good man should be. Be one. When you arise in the morning, think of what a precious privilege it is to be alive—to breathe, to think, to enjoy, to love. You have power over your mind, not outside events. Realize this, and you will find radiant strength and tranquility.",
    prose: "In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since. Whenever you feel like criticizing anyone, he told me, just remember that all the people in this world haven't had the advantages that you've had. In consequence, I'm inclined to reserve all judgments."
  };

  // ==========================================================================
  // STATE MANAGEMENT
  // ==========================================================================

  const state = {
    difficulty: 'easy', // 'beginner' | 'easy' | 'medium' | 'hard' | 'custom'
    contentMode: 'time', // selected typing content format
    selectedPassageIndex: 0,
    timeLimit: 60,        // 60, 180, 300, 600, 900... 3600, or 0 (Untimed/Complete)
    timeRemaining: 60,
    timeElapsedUntimed: 0,
    timerInterval: null,
    isTestActive: false,
    hasStarted: false,

    // Pause timer state
    isPaused: false,
    pausedDuration: 0,
    pauseStartTime: null,
    
    // Beginner Academy & Hands
    currentLessonId: 1,
    isKeyboardVisible: true,

    // Custom / PDF template
    customTemplateText: '',
    customTemplateName: 'Custom Document',
    
    // Words and character tracking
    words: [],
    currentWordIndex: 0,
    currentCharIndex: 0,

    // Performance metrics
    startTime: null,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    incorrectKeystrokes: 0,
    wpmSamples: [],
    
    // Preferences
    soundEnabled: true,
    portfolioUrl: 'https://hrishabh.cc.cd',
    
    // Cached DOM elements
    elements: {}
  };

  const STORAGE_KEY = 'typebud_user_records_v1';
  const SOUND_KEY = 'typebud_sound_pref_v1';
  const LESSON_KEY = 'typebud_beginner_progress_v1';
  const PORTFOLIO_KEY = 'typebud_portfolio_url_v1';
  const AVATAR_KEY = 'typebud_creator_avatar_v1';

  // ==========================================================================
  // AUDIO SYNTHESIZER (Web Audio API - 100% Offline, Zero Assets)
  // ==========================================================================

  class SoundEngine {
    constructor() {
      this.ctx = null;
    }

    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playClick() {
      if (!state.soundEnabled) return;
      try {
        this.init();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, this.ctx.currentTime + 0.035);

        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.035);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.035);
      } catch (e) {}
    }

    playError() {
      if (!state.soundEnabled) return;
      try {
        this.init();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(110, this.ctx.currentTime + 0.07);

        gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.07);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.07);
      } catch (e) {}
    }
  }

  const audioEngine = new SoundEngine();

  // ==========================================================================
  // INITIALIZATION & CACHING
  // ==========================================================================

  function initApp() {
    state.difficulty = 'easy';
    state.currentLessonId = 1;
    cacheElements();
    loadPreferences();
    buildVisualKeyboard();
    populateLessonDropdown();
    bindEvents();
    resetGame();
    renderPersonalRecordsTable();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  function cacheElements() {
    state.elements = {
      // Header
      gameContainer: document.querySelector('.game-container'),
      soundToggle: document.getElementById('soundToggle'),
      soundOnIcon: document.querySelector('.sound-on-icon'),
      soundOffIcon: document.querySelector('.sound-off-icon'),
      recordsBtn: document.getElementById('recordsBtn'),
      aboutBtn: document.getElementById('aboutBtn'),
      shortcutsBtn: document.getElementById('shortcutsBtn'),

      // Settings
      difficultyPills: document.querySelectorAll('#difficultyGroup .mode-pill'),
      timePills: document.querySelectorAll('#timeGroup .mode-pill'),
      moreTimeSelect: document.getElementById('moreTimeSelect'),
      restartTimeBtn: document.getElementById('restartTimeBtn'),
      customModePill: document.getElementById('customModePill'),
      beginnerModePill: document.getElementById('beginnerModePill'),

      // Beginner Tutor Panel
      beginnerPanel: document.getElementById('beginnerPanel'),
      beginnerLessonList: document.getElementById('beginnerLessonList'),
      beginnerRailProgress: document.getElementById('beginnerRailProgress'),
      lessonStepBadge: document.getElementById('lessonStepBadge'),
      lessonTitle: document.getElementById('lessonTitle'),
      lessonInstruction: document.getElementById('lessonInstruction'),
      lessonSelect: document.getElementById('lessonSelect'),
      prevLessonBtn: document.getElementById('prevLessonBtn'),
      nextLessonBtn: document.getElementById('nextLessonBtn'),
      hudTargetKey: document.getElementById('hudTargetKey'),
      hudTargetFinger: document.getElementById('hudTargetFinger'),

      // Visual Keyboard & Hands
      visualKeyboardCard: document.getElementById('visualKeyboardCard'),
      keyboardGrid: document.getElementById('keyboardGrid'),
      toggleKeyboardGlobalBtn: document.getElementById('toggleKeyboardGlobalBtn'),
      keyboardToggleText: document.getElementById('keyboardToggleText'),
      handsDiagramContainer: document.getElementById('handsDiagramContainer'),
      leftHandVisual: document.getElementById('leftHandVisual'),
      rightHandVisual: document.getElementById('rightHandVisual'),

      // Pause Controls
      pauseTimerBtn: document.getElementById('pauseTimerBtn'),
      pauseIcon: document.querySelector('.pause-icon'),
      playIcon: document.querySelector('.play-icon'),
      pauseBtnLabel: document.getElementById('pauseBtnLabel'),
      pauseOverlay: document.getElementById('pauseOverlay'),
      resumeTestBtn: document.getElementById('resumeTestBtn'),

      // Lesson Passed Modal
      lessonPassedModal: document.getElementById('lessonPassedModal'),
      lessonPassedTitle: document.getElementById('lessonPassedTitle'),
      lessonPassedSubtitle: document.getElementById('lessonPassedSubtitle'),
      lessonPassedAcc: document.getElementById('lessonPassedAcc'),
      lessonPassedWpm: document.getElementById('lessonPassedWpm'),
      retryLessonBtn: document.getElementById('retryLessonBtn'),
      advanceLessonBtn: document.getElementById('advanceLessonBtn'),

      // Live HUD
      hudTimer: document.getElementById('hudTimer'),
      hudTimerUnit: document.getElementById('hudTimerUnit'),
      hudTimerLabel: document.getElementById('hudTimerLabel'),
      timerProgressRing: document.getElementById('timerProgressRing'),
      timerProgressBar: document.getElementById('timerProgressBar'),
      hudWpm: document.getElementById('hudWpm'),
      hudAccuracy: document.getElementById('hudAccuracy'),
      hudCorrect: document.getElementById('hudCorrect'),
      hudIncorrect: document.getElementById('hudIncorrect'),

      // Arena
      arenaCard: document.getElementById('arenaCard'),
      customBanner: document.getElementById('customBanner'),
      customTemplateName: document.getElementById('customTemplateName'),
      editCustomTemplateBtn: document.getElementById('editCustomTemplateBtn'),
      wordsViewport: document.getElementById('wordsViewport'),
      wordsContainer: document.getElementById('wordsContainer'),
      smoothCaret: document.getElementById('smoothCaret'),
      hiddenInput: document.getElementById('hiddenInput'),
      capsIndicator: document.getElementById('capsIndicator'),
      focusOverlay: document.getElementById('focusOverlay'),
      restartBtn: document.getElementById('restartBtn'),

      // Results Modal
      resultsModal: document.getElementById('resultsModal'),
      resultTierBadge: document.getElementById('resultTierBadge'),
      newPbBadge: document.getElementById('newPbBadge'),
      resultModeMeta: document.getElementById('resultModeMeta'),
      finalWpm: document.getElementById('finalWpm'),
      finalRawWpm: document.getElementById('finalRawWpm'),
      finalAccuracy: document.getElementById('finalAccuracy'),
      finalConsistency: document.getElementById('finalConsistency'),
      finalTotalChars: document.getElementById('finalTotalChars'),
      finalCorrectChars: document.getElementById('finalCorrectChars'),
      finalIncorrectChars: document.getElementById('finalIncorrectChars'),
      finalTimeElapsed: document.getElementById('finalTimeElapsed'),
      finalKeystrokePace: document.getElementById('finalKeystrokePace'),
      modalRestartBtn: document.getElementById('modalRestartBtn'),
      modalCloseBtn: document.getElementById('modalCloseBtn'),
      modalChangeDiffBtn: document.getElementById('modalChangeDiffBtn'),
      modalShareBtn: document.getElementById('modalShareBtn'),
      shareBtnText: document.getElementById('shareBtnText'),

      // Personal Records Modal
      recordsModal: document.getElementById('recordsModal'),
      closeRecordsBtn: document.getElementById('closeRecordsBtn'),
      recordsDoneBtn: document.getElementById('recordsDoneBtn'),
      clearRecordsBtn: document.getElementById('clearRecordsBtn'),
      recordBestWpm: document.getElementById('recordBestWpm'),
      recordBestWpmMode: document.getElementById('recordBestWpmMode'),
      recordBestAccuracy: document.getElementById('recordBestAccuracy'),
      recordBestAccMode: document.getElementById('recordBestAccMode'),
      recordTotalTests: document.getElementById('recordTotalTests'),
      recordsTableBody: document.getElementById('recordsTableBody'),
      exportBackupBtn: document.getElementById('exportBackupBtn'),
      importBackupBtn: document.getElementById('importBackupBtn'),
      backupFileInput: document.getElementById('backupFileInput'),

      // Custom Template / PDF Modal
      customTemplateModal: document.getElementById('customTemplateModal'),
      closeCustomModalBtn: document.getElementById('closeCustomModalBtn'),
      cancelCustomBtn: document.getElementById('cancelCustomBtn'),
      applyCustomBtn: document.getElementById('applyCustomBtn'),
      fileDropzone: document.getElementById('fileDropzone'),
      templateFileInput: document.getElementById('templateFileInput'),
      customTextarea: document.getElementById('customTextarea'),
      templateWordCount: document.getElementById('templateWordCount'),
      templateCharCount: document.getElementById('templateCharCount'),
      templateEstTime: document.getElementById('templateEstTime'),
      presetButtons: document.querySelectorAll('.preset-btn'),

      // About Modal & Avatar Upload
      aboutModal: document.getElementById('aboutModal'),
      closeAboutBtn: document.getElementById('closeAboutBtn'),
      aboutDoneBtn: document.getElementById('aboutDoneBtn'),
      creatorImage: document.getElementById('creatorImage'),
      creatorPhotoUploadInput: document.getElementById('creatorPhotoUploadInput'),
      creatorCardPortfolioLink: document.getElementById('creatorCardPortfolioLink'),
      editPortfolioUrlBtn: document.getElementById('editPortfolioUrlBtn'),

      // Privacy Modal
      privacyModal: document.getElementById('privacyModal'),
      closePrivacyBtn: document.getElementById('closePrivacyBtn'),
      privacyDoneBtn: document.getElementById('privacyDoneBtn'),

      // Terms Modal
      termsModal: document.getElementById('termsModal'),
      closeTermsBtn: document.getElementById('closeTermsBtn'),
      termsDoneBtn: document.getElementById('termsDoneBtn'),

      // Shortcuts Modal
      shortcutsModal: document.getElementById('shortcutsModal'),
      closeShortcutsBtn: document.getElementById('closeShortcutsBtn'),
      shortcutsDoneBtn: document.getElementById('shortcutsDoneBtn'),

      // Footer Links
      footerAboutBtn: document.getElementById('footerAboutBtn'),
      footerPrivacyBtn: document.getElementById('footerPrivacyBtn'),
      footerTermsBtn: document.getElementById('footerTermsBtn'),
      footerTutorBtn: document.getElementById('footerTutorBtn'),
      footerCustomBtn: document.getElementById('footerCustomBtn'),
      footerPortfolioLink: document.getElementById('footerPortfolioLink'),
      footerPortfolioText: document.getElementById('footerPortfolioText')
    };
  }

  // ==========================================================================
  // VISUAL KEYBOARD & HANDS DIAGRAM ENGINE
  // ==========================================================================

  function buildVisualKeyboard() {
    const grid = state.elements.keyboardGrid;
    grid.innerHTML = '';

    KEYBOARD_LAYOUT.forEach(rowKeys => {
      const rowDiv = document.createElement('div');
      rowDiv.className = 'keyboard-row';

      rowKeys.forEach(k => {
        const keycap = document.createElement('div');
        keycap.className = 'keycap';
        keycap.dataset.key = k;

        const info = FINGER_MAP[k];
        if (info) {
          keycap.classList.add(info.class);
          if (info.isAnchor) {
            keycap.classList.add('home-anchor');
          }
        }

        if (k === ' ') {
          keycap.classList.add('key-space');
          keycap.textContent = 'Space';
        } else {
          keycap.textContent = k.toUpperCase();
        }

        rowDiv.appendChild(keycap);
      });

      grid.appendChild(rowDiv);
    });
  }

  function updateVisualTargetKey() {
    const currentWordEl = state.elements.wordsContainer.children[state.currentWordIndex];
    if (!currentWordEl) return;

    const currentWordText = state.words[state.currentWordIndex];
    let targetChar = '';

    if (state.currentCharIndex < currentWordText.length) {
      targetChar = currentWordText[state.currentCharIndex];
    } else {
      targetChar = ' ';
    }

    const lookupChar = targetChar.toLowerCase();
    const info = FINGER_MAP[lookupChar];

    // Update text callout
    state.elements.hudTargetKey.textContent = targetChar === ' ' ? 'Space' : targetChar.toUpperCase();
    state.elements.hudTargetFinger.textContent = info ? info.finger : 'Free choice';

    // 1. Highlight Key on Keyboard
    const prevTargets = state.elements.keyboardGrid.querySelectorAll('.keycap.active-target');
    prevTargets.forEach(el => el.classList.remove('active-target'));

    const targetKeyCap = state.elements.keyboardGrid.querySelector(`.keycap[data-key="${lookupChar}"]`);
    if (targetKeyCap) {
      targetKeyCap.classList.add('active-target');
    }

    // 2. Highlight Exact Finger on Flanking Hands SVGs
    const prevSvgFingers = document.querySelectorAll('.finger-group.active-finger, .finger-col.active-finger');
    prevSvgFingers.forEach(el => el.classList.remove('active-finger'));

    if (lookupChar === ' ') {
      const leftThumb = document.getElementById('finger-left-thumb');
      const rightThumb = document.getElementById('finger-right-thumb');
      if (leftThumb) leftThumb.classList.add('active-finger');
      if (rightThumb) rightThumb.classList.add('active-finger');
    } else if (info && info.fingerId) {
      const activeSvgFinger = document.getElementById(`finger-${info.fingerId}`);
      if (activeSvgFinger) {
        activeSvgFinger.classList.add('active-finger');
      }
      if (state.elements.handsDiagramContainer) {
        const activeFingerCol = state.elements.handsDiagramContainer.querySelector(`.finger-col[data-finger-id="${info.fingerId}"]`);
        if (activeFingerCol) {
          activeFingerCol.classList.add('active-finger');
        }
      }
    }
  }

  function flashPressedKeycap(key, isCorrect) {
    const lookupChar = (key === ' ' || key === 'Spacebar') ? ' ' : key.toLowerCase();
    const keycap = state.elements.keyboardGrid.querySelector(`.keycap[data-key="${lookupChar}"]`);
    if (keycap) {
      keycap.classList.add('key-pressed');
      setTimeout(() => keycap.classList.remove('key-pressed'), 120);
    }
  }

  function setKeyboardVisibility(show) {
    state.isKeyboardVisible = show;
    if (show) {
      state.elements.visualKeyboardCard.classList.remove('hidden');
      state.elements.keyboardToggleText.textContent = "Hide Keyboard Guide";
    } else {
      state.elements.visualKeyboardCard.classList.add('hidden');
      state.elements.keyboardToggleText.textContent = "Show Keyboard Guide";
    }
    state.elements.toggleKeyboardGlobalBtn.setAttribute('aria-expanded', String(show));
  }

  // ==========================================================================
  // TIMER PAUSE / RESUME LOGIC
  // ==========================================================================

  function togglePause() {
    if (!state.isTestActive) return;

    if (state.isPaused) {
      resumeGame();
    } else {
      pauseGame();
    }
  }

  function pauseGame() {
    if (!state.isTestActive || state.isPaused) return;

    state.isPaused = true;
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.pauseStartTime = Date.now();

    // UI Updates
    state.elements.pauseIcon.classList.add('hidden');
    state.elements.playIcon.classList.remove('hidden');
    state.elements.pauseBtnLabel.textContent = "Resume";
    state.elements.pauseTimerBtn.classList.add('paused');
    state.elements.pauseOverlay.classList.remove('hidden');
    state.elements.arenaCard.classList.remove('active-typing');
  }

  function resumeGame() {
    if (!state.isPaused) return;

    state.isPaused = false;
    if (state.pauseStartTime) {
      state.pausedDuration += (Date.now() - state.pauseStartTime);
      state.pauseStartTime = null;
    }

    // UI Updates
    state.elements.pauseIcon.classList.remove('hidden');
    state.elements.playIcon.classList.add('hidden');
    state.elements.pauseBtnLabel.textContent = "Pause";
    state.elements.pauseTimerBtn.classList.remove('paused');
    state.elements.pauseOverlay.classList.add('hidden');
    state.elements.arenaCard.classList.add('active-typing');

    // Restart Interval
    state.timerInterval = setInterval(() => {
      if (state.timeLimit === 0 || state.difficulty === 'beginner') {
        state.timeElapsedUntimed++;
        updateTimerDisplay();
        updateLiveStats();
      } else {
        state.timeRemaining--;

        updateTimerDisplay();
        updateLiveStats();

        if (state.timeRemaining <= 0) {
          clearInterval(state.timerInterval);
          state.timerInterval = null;
          finishTest();
        }
      }
    }, 1000);

    focusInput();
  }

  // ==========================================================================
  // BEGINNER TUTOR LESSON CONTROLLER
  // ==========================================================================

  function populateLessonDropdown() {
    const select = state.elements.lessonSelect;
    const lessonList = state.elements.beginnerLessonList;
    select.innerHTML = '';
    if (lessonList) lessonList.innerHTML = '';

    BEGINNER_LESSONS.forEach(lesson => {
      const opt = document.createElement('option');
      opt.value = lesson.id;
      opt.textContent = `Lesson ${lesson.id}: ${lesson.title}`;
      select.appendChild(opt);

      if (lessonList) {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'beginner-lesson-item';
        item.dataset.lessonId = String(lesson.id);
        item.setAttribute('aria-label', `Open lesson ${lesson.id}: ${lesson.title}`);
        const number = document.createElement('span');
        number.className = 'beginner-lesson-number';
        number.textContent = String(lesson.id).padStart(2, '0');
        const title = document.createElement('span');
        title.className = 'beginner-lesson-item-title';
        title.textContent = lesson.title;
        const arrow = document.createElement('span');
        arrow.className = 'beginner-lesson-arrow';
        arrow.textContent = '›';
        item.append(number, title, arrow);
        item.addEventListener('click', () => loadLesson(lesson.id));
        lessonList.appendChild(item);
      }
    });
  }

  function updateBeginnerLessonRail() {
    const list = state.elements.beginnerLessonList;
    if (state.elements.beginnerRailProgress) {
      state.elements.beginnerRailProgress.textContent = `Lesson ${state.currentLessonId} of ${BEGINNER_LESSONS.length}`;
    }
    if (!list) return;
    list.querySelectorAll('.beginner-lesson-item').forEach(item => {
      const active = Number(item.dataset.lessonId) === state.currentLessonId;
      item.classList.toggle('active', active);
      if (active) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
  }

  function loadLesson(lessonId) {
    const lesson = BEGINNER_LESSONS.find(l => l.id === lessonId) || BEGINNER_LESSONS[0];
    state.currentLessonId = lesson.id;

    state.elements.lessonStepBadge.textContent = `Lesson ${lesson.id} of ${BEGINNER_LESSONS.length}`;
    state.elements.lessonTitle.textContent = lesson.title;
    state.elements.lessonInstruction.innerHTML = lesson.instruction;
    state.elements.lessonSelect.value = lesson.id;
    updateBeginnerLessonRail();

    state.elements.prevLessonBtn.disabled = lesson.id <= 1;
    state.elements.nextLessonBtn.disabled = lesson.id >= BEGINNER_LESSONS.length;

    try {
      localStorage.setItem(LESSON_KEY, lesson.id.toString());
    } catch (e) {}

    resetGame();
  }

  // ==========================================================================
  // TEXT GENERATION & CUSTOM TEMPLATES
  // ==========================================================================

  function generateText(difficulty) {
    // Beginner Tutor always uses the active lesson drill, never a previous content selection.
    if (difficulty === 'beginner') {
      const currentLesson = BEGINNER_LESSONS.find(l => l.id === state.currentLessonId) || BEGINNER_LESSONS[0];
      return currentLesson.drill.trim().split(/\s+/).filter(w => w.length > 0);
    }
    if (state.contentMode && state.contentMode !== 'time' && difficulty !== 'custom') {
      const mode = state.contentMode;
      const pools = {
        words: ['steady','practice','keyboard','accuracy','rhythm','focus','improve','typing','simple','bright','quick','smooth','learning','progress','repeat','strong','better','daily','skill','confidence','effort','result','habit','speed','control','precision','challenge','consistent','develop','master'],
        quote: [
          'Small progress is still progress. Keep showing up and let consistency do the work.',
          'Accuracy builds speed. Patience builds skill. Practice builds confidence.',
          'The secret of getting ahead is getting started. Stay focused and keep moving.',
          'Great things are done by a series of small things brought together.'
        ],
        paragraph: [
          'Typing is a skill that improves through deliberate practice. Begin slowly, keep your fingers relaxed, and focus on accuracy. As the movements become familiar, your speed will increase naturally. A short daily session is more useful than rushing through one long practice.',
          'A comfortable typing rhythm comes from balanced movement and attention. Keep your wrists relaxed, return to the home row, and avoid looking down at the keyboard. When you make a mistake, notice it and continue without losing your pace.'
        ],
        code: [
          'const scores = [12, 18, 24];\nconst average = scores.reduce((sum, value) => sum + value, 0) / scores.length;\nconsole.log(`Average: ${average}`);',
          'function greet(name) {\n  if (!name) return "Hello, guest!";\n  return `Hello, ${name}!`;\n}\nconsole.log(greet("TypeBud"));',
          'for (let index = 0; index < 5; index++) {\n  const value = index * 2;\n  console.log(value);\n}'
        ],
        numbers: ['0123456789 9876543210 2026 13579 24680 112233 445566 778899 10.25 99.90 123-456-7890 42 100 2048'],
        punctuation: ['Wait, what? Yes! It works: type slowly; check accuracy, then build speed. “Practice” matters — every day.', 'Name: Alex; score: 98%. Result = passed! Try again? Absolutely. Keep going...'],
        accuracy: ['the and that have with this from they word time make good know people little where when your about there which their would could should'],
        sentence: [
          'A calm mind and steady hands make every practice session more useful.',
          'The small habits we repeat each day shape the skills we build over time.',
          'Look at the screen, relax your shoulders, and let your fingers find their rhythm.'
        ],
        vocabulary: ['curious deliberate resilient precise thoughtful steady vivid observe discover improve reliable patient confident'],
        difficult: ['accommodation conscientious miscellaneous perseverance rhythm questionnaire supersede entrepreneur pronunciation'],
        story: [
          'Mira found a small brass key beneath the old staircase. It was warm, although the house had been empty for years. She searched every room until she noticed a narrow door behind a faded curtain. The key turned easily. Beyond it was a quiet library filled with maps, journals, and letters addressed to people who had not yet been born. Mira understood that the house had been waiting for someone willing to read its secrets.',
          'At the edge of a mountain village stood a clock tower that had stopped on the night of a great storm. Every morning, people passed beneath it without looking up. One winter, a young repairer named Arun climbed the tower and found a note tucked behind the clock face. It asked whoever discovered it to listen carefully at midnight. When the hour arrived, the gears began to move, and the tower rang out a melody the village had almost forgotten.'
        ],
        book: [
          'The morning was bright and unusually still. A narrow road wound between fields, disappearing beyond a line of trees. A traveller paused beside the gate and considered the distance ahead. There was no hurry now; the journey had become as important as the destination. He opened his notebook, recorded what he could see, and continued with a lighter step.',
          'In a quiet room, the rain traced silver lines down the window. A book lay open on the desk, its pages filled with journeys, difficult choices, and unexpected kindness. Outside, the town carried on with its ordinary business, unaware that a reader had just discovered a new way to understand the world.'
        ],
        fantasy: [
          'At the edge of the Moonlit Kingdom, a young mapmaker discovered a road that appeared only beneath the stars. The old atlas showed no such path, yet its silver ink began to glow whenever she touched the page. With a lantern, a compass, and a letter from her missing brother, she stepped through the ancient gate. Beyond it, floating islands drifted above a violet sea, and a sleeping dragon guarded the bridge to the northern citadel.',
          'When the last star fell from the sky, the magic of Elderglen began to fade. Rowan, an apprentice keeper, found the star resting in the roots of the oldest tree. A whisper rose from the leaves and spoke of a crown hidden beneath the mountain. To restore the light, Rowan had to cross the whispering forest, solve the riddle of the stone giants, and reach the mountain before the winter moon disappeared.',
          'The library of lost spells stood behind a waterfall that flowed upward. Every book inside contained a forgotten piece of magic, but the shelves rearranged themselves whenever someone spoke. Mira searched for the spell that could break the storm above her village. A tiny fox made of blue flame offered to guide her, asking only that she return a name that had been erased from every story.',
          'The Starfall Crown was said to appear only when six constellations aligned. In a quiet village above the clouds, an apprentice astronomer named Elian found a fragment of silver glass that showed a sky no one else could see. Guided by its shifting light, Elian climbed the observatory stairs and discovered a hidden door. Beyond it waited a crown of starlight and a choice that would change the night forever.'
        ],
        biography: [
          'Marie Curie was a pioneering scientist whose careful experiments transformed the study of radioactivity. Her work demanded patience, precision, and persistence in difficult conditions. She became the first woman to receive a Nobel Prize and remains the only person to receive Nobel Prizes in two different scientific fields. Her achievements helped open new paths for research and medicine.',
          'A. P. J. Abdul Kalam was an aerospace scientist and the eleventh President of India. He was widely admired for his work in science, his humility, and his encouragement of young people. He believed education and curiosity could help build a stronger future, and he spent much of his life speaking with students.'
        ],
        mystery: [
          'The envelope arrived without a stamp. Inside was a photograph of the railway station, taken that morning, and a sentence written in blue ink: Do not board the last train. The station clock showed six minutes to midnight. Nia looked toward the empty platform and noticed a second photograph sliding from the envelope. This one showed her standing exactly where she was now.',
          'Every evening, one light appeared in the abandoned lighthouse. The keeper had vanished decades earlier, and the power lines had been removed. When Dev finally climbed the spiral stairs, he found fresh footprints in the dust and a radio quietly repeating tomorrow’s weather.'
        ],
        adventure: [
          'The team crossed the river before sunrise, carrying only water, maps, and the tools they could not replace. Beyond the ridge, a hidden valley waited beneath a blanket of cloud. Their route was difficult, but each marker confirmed they were moving in the right direction. By afternoon, the first stone arch appeared between the trees.',
          'A sudden gust filled the sail, and the little boat surged toward the open sea. Leena checked the compass while her brother secured the supplies. Ahead, the island looked like a dark shape against the sunset. They had one chance to reach its sheltered cove before the tide turned.'
        ]
      };
      const source = mode === 'daily' ? getDailyTestPassage() : (pools[mode] || pools.words);
      const selectable = ['story','book','mystery','adventure','fantasy','biography'].includes(mode);
      const chosenIndex = selectable ? Math.min(Number(state.selectedPassageIndex) || 0, source.length - 1) : -1;
      const text = mode === 'daily' ? source : (selectable ? source[chosenIndex] : source[Math.floor(Math.random() * source.length)]);
      return text.trim().split(/\s+/).filter(Boolean);
    }
    if (difficulty === 'custom') {
      if (state.customTemplateText && state.customTemplateText.trim().length > 0) {
        return state.customTemplateText.trim().split(/\s+/).filter(w => w.length > 0);
      }
      return PRESETS.tech.split(/\s+/);
    }

    if (difficulty === 'easy') {
      const bank = CORPORA.easy;
      const result = [];
      for (let i = 0; i < 90; i++) {
        const randWord = bank[Math.floor(Math.random() * bank.length)];
        result.push(randWord);
      }
      return result;
    }

    if (difficulty === 'medium') {
      const shuffledSentences = [...CORPORA.medium].sort(() => 0.5 - Math.random());
      const selected = shuffledSentences.slice(0, 5).join(" ");
      return selected.split(/\s+/).filter(w => w.length > 0);
    }

    if (difficulty === 'hard') {
      const shuffledHard = [...CORPORA.hard].sort(() => 0.5 - Math.random());
      const selected = shuffledHard.slice(0, 4).join(" ");
      return selected.split(/\s+/).filter(w => w.length > 0);
    }

    return CORPORA.easy.slice(0, 50);
  }

  // ==========================================================================
  // CLIENT-SIDE PDF & DOCUMENT PARSER
  // ==========================================================================

  async function extractTextFromPDF(file) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const uint8 = new Uint8Array(arrayBuffer);

      let binary = '';
      const chunkSize = 8192;
      for (let i = 0; i < uint8.length; i += chunkSize) {
        binary += String.fromCharCode.apply(null, uint8.subarray(i, i + chunkSize));
      }

      let extractedText = '';

      const btRegex = /BT[\s\S]*?ET/g;
      let match;
      while ((match = btRegex.exec(binary)) !== null) {
        const block = match[0];
        const tjRegex = /\(([^)]*)\)\s*Tj/g;
        let tjMatch;
        while ((tjMatch = tjRegex.exec(block)) !== null) {
          extractedText += tjMatch[1] + ' ';
        }
        const arrayTjRegex = /\[(.*?)\]\s*TJ/g;
        let atjMatch;
        while ((atjMatch = arrayTjRegex.exec(block)) !== null) {
          const inner = atjMatch[1];
          const innerRegex = /\(([^)]*)\)/g;
          let inMatch;
          while ((inMatch = innerRegex.exec(inner)) !== null) {
            extractedText += inMatch[1] + ' ';
          }
        }
      }

      if (extractedText.trim().length < 40 && typeof DecompressionStream !== 'undefined') {
        const streamStartRegex = /stream\r?\n/g;
        let sMatch;
        let streamCount = 0;

        while ((sMatch = streamStartRegex.exec(binary)) !== null && streamCount < 20) {
          streamCount++;
          const streamStart = sMatch.index + sMatch[0].length;
          const streamEnd = binary.indexOf('endstream', streamStart);

          if (streamEnd > streamStart && streamEnd - streamStart < 500000) {
            try {
              let streamData = uint8.subarray(streamStart, streamEnd);
              if (streamData.length > 2 && streamData[0] === 0x78) {
                streamData = streamData.subarray(2);
              }

              const ds = new DecompressionStream('deflate-raw');
              const writer = ds.writable.getWriter();
              writer.write(streamData);
              writer.close();

              const decompressed = await new Response(ds.readable).arrayBuffer();
              const decUint8 = new Uint8Array(decompressed);

              let decStr = '';
              for (let j = 0; j < decUint8.length; j += chunkSize) {
                decStr += String.fromCharCode.apply(null, decUint8.subarray(j, j + chunkSize));
              }

              let dMatch;
              while ((dMatch = btRegex.exec(decStr)) !== null) {
                const block = dMatch[0];
                const tjRegex = /\(([^)]*)\)\s*Tj/g;
                let tjMatch;
                while ((tjMatch = tjRegex.exec(block)) !== null) {
                  extractedText += tjMatch[1] + ' ';
                }
                const arrayTjRegex = /\[(.*?)\]\s*TJ/g;
                let atjMatch;
                while ((atjMatch = arrayTjRegex.exec(block)) !== null) {
                  const inner = atjMatch[1];
                  const innerRegex = /\(([^)]*)\)/g;
                  let inMatch;
                  while ((inMatch = innerRegex.exec(inner)) !== null) {
                    extractedText += inMatch[1] + ' ';
                  }
                }
              }
            } catch (err) {}
          }
        }
      }

      extractedText = extractedText
        .replace(/\\([()\\])/g, '$1')
        .replace(/\\r/g, ' ')
        .replace(/\\n/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      return extractedText;
    } catch (err) {
      console.warn('PDF extraction notice:', err);
      return '';
    }
  }

  function handleFileUpload(file) {
    if (!file) return;

    const fileName = file.name || 'Custom Document';

    if (file.name.toLowerCase().endsWith('.pdf')) {
      state.elements.customTextarea.value = 'Extracting text from PDF client-side...';
      extractTextFromPDF(file).then(text => {
        if (text && text.length > 20) {
          state.elements.customTextarea.value = text;
          state.customTemplateName = fileName;
        } else {
          state.elements.customTextarea.value = `[Notice: We could not extract readable text streams directly from ${fileName}. It may contain scanned image pages. You can paste the text directly here.]`;
        }
        updateTemplateStats();
      }).catch(() => {
        state.elements.customTextarea.value = `Could not parse ${fileName}. Please paste your custom text directly below.`;
        updateTemplateStats();
      });
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        state.elements.customTextarea.value = e.target.result;
        state.customTemplateName = fileName;
        updateTemplateStats();
      };
      reader.readAsText(file);
    }
  }

  function updateTemplateStats() {
    const text = state.elements.customTextarea.value.trim();
    const words = text ? text.split(/\s+/).filter(w => w.length > 0) : [];
    const wordCount = words.length;
    const charCount = text.length;
    const estMinutes = wordCount > 0 ? (wordCount / 60).toFixed(1) : 0;

    state.elements.templateWordCount.textContent = `${wordCount} words`;
    state.elements.templateCharCount.textContent = `${charCount} characters`;
    state.elements.templateEstTime.textContent = `Est. ~${estMinutes} min`;
  }

  // ==========================================================================
  // GAME SETUP & RESET
  // ==========================================================================

  function resetGame() {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.isTestActive = false;
    state.hasStarted = false;
    state.isPaused = false;
    state.pausedDuration = 0;
    state.pauseStartTime = null;

    state.timeRemaining = state.timeLimit;
    state.timeElapsedUntimed = 0;
    state.startTime = null;
    state.totalKeystrokes = 0;
    state.correctKeystrokes = 0;
    state.incorrectKeystrokes = 0;
    state.currentWordIndex = 0;
    state.currentCharIndex = 0;
    state.wpmSamples = [];

    // Reset Pause UI
    state.elements.pauseIcon.classList.remove('hidden');
    state.elements.playIcon.classList.add('hidden');
    state.elements.pauseBtnLabel.textContent = "Pause";
    state.elements.pauseTimerBtn.classList.remove('paused');
    state.elements.pauseOverlay.classList.add('hidden');

    // Beginner Mode Setup: reclaim the left rail gutter when the practice panel is hidden.
    state.elements.gameContainer?.classList.toggle('beginner-active', state.difficulty === 'beginner');
    if (state.difficulty === 'beginner') {
      state.elements.beginnerPanel.classList.remove('hidden');
      setKeyboardVisibility(true);
    } else {
      state.elements.beginnerPanel.classList.add('hidden');
      if (!state.isKeyboardVisible) {
        state.elements.visualKeyboardCard.classList.add('hidden');
      }
    }

    // Custom template UI indication
    if (state.difficulty === 'custom') {
      state.elements.customBanner.classList.remove('hidden');
      state.elements.customTemplateName.textContent = state.customTemplateName || 'Document';
    } else {
      state.elements.customBanner.classList.add('hidden');
    }

    // Reset UI displays
    updateTimerDisplay();
    updateLiveStats();
    resetProgressBar();

    // Generate and render fresh words
    state.words = generateText(state.difficulty);
    renderWordsDOM();

    // Reset container scroll offset
    state.elements.wordsContainer.style.top = '0px';

    setTimeout(() => {
      updateCaretPosition();
      updateVisualTargetKey();
    }, 15);

    hideModal(state.elements.resultsModal);
    hideModal(state.elements.lessonPassedModal);

    focusInput();
  }

  function renderWordsDOM() {
    const container = state.elements.wordsContainer;
    container.innerHTML = '';

    state.words.forEach((wordText, wIdx) => {
      const wordDiv = document.createElement('div');
      wordDiv.className = 'word' + (wIdx === 0 ? ' active' : '');
      wordDiv.dataset.index = wIdx;

      for (let cIdx = 0; cIdx < wordText.length; cIdx++) {
        const charSpan = document.createElement('span');
        charSpan.className = 'char';
        charSpan.textContent = wordText[cIdx];
        charSpan.dataset.charIndex = cIdx;
        wordDiv.appendChild(charSpan);
      }

      container.appendChild(wordDiv);
    });
  }

  function appendMoreWords() {
    if (state.difficulty === 'custom' || state.difficulty === 'beginner' || (state.contentMode && state.contentMode !== 'time')) return;

    const additionalWords = generateText(state.difficulty);
    const container = state.elements.wordsContainer;
    const startIndex = state.words.length;

    state.words.push(...additionalWords);

    additionalWords.forEach((wordText, idx) => {
      const wIdx = startIndex + idx;
      const wordDiv = document.createElement('div');
      wordDiv.className = 'word';
      wordDiv.dataset.index = wIdx;

      for (let cIdx = 0; cIdx < wordText.length; cIdx++) {
        const charSpan = document.createElement('span');
        charSpan.className = 'char';
        charSpan.textContent = wordText[cIdx];
        charSpan.dataset.charIndex = cIdx;
        wordDiv.appendChild(charSpan);
      }

      container.appendChild(wordDiv);
    });
  }

  // ==========================================================================
  // INPUT HANDLING & CORE TYPING LOGIC
  // ==========================================================================

  function handleKeyDown(e) {
    if (e.getModifierState) {
      const isCaps = e.getModifierState('CapsLock');
      toggleCapsLockWarning(isCaps);
    }

    // Global Shortcuts
    if (e.key === 'Tab') {
      e.preventDefault();
      resetGame();
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      resetGame();
      return;
    }

    // Alt + Space: Toggle Pause
    if (e.altKey && (e.code === 'Space' || e.key === ' ')) {
      e.preventDefault();
      togglePause();
      return;
    }

    if (e.altKey && (e.key === 'm' || e.key === 'M')) {
      e.preventDefault();
      toggleSound();
      return;
    }

    if (e.altKey && (e.key === 'p' || e.key === 'P')) {
      e.preventDefault();
      showModal(state.elements.customTemplateModal);
      return;
    }

    if (e.altKey && (e.key === 'b' || e.key === 'B')) {
      e.preventDefault();
      activateBeginnerMode();
      return;
    }

    if (e.altKey && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      setKeyboardVisibility(!state.isKeyboardVisible);
      return;
    }

    // If game is paused, hitting any key unpauses!
    if (state.isPaused) {
      e.preventDefault();
      resumeGame();
      return;
    }

    // Enter handles retry or advance
    if (!state.elements.resultsModal.classList.contains('hidden') || !state.elements.lessonPassedModal.classList.contains('hidden')) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!state.elements.lessonPassedModal.classList.contains('hidden')) {
          advanceToNextLesson();
        } else {
          resetGame();
        }
        return;
      }
    }

    // Ignore typing when modals are open
    if (!state.elements.customTemplateModal.classList.contains('hidden') ||
        !state.elements.recordsModal.classList.contains('hidden') ||
        !state.elements.aboutModal.classList.contains('hidden') ||
        !state.elements.privacyModal.classList.contains('hidden') ||
        !state.elements.termsModal.classList.contains('hidden') ||
        !state.elements.shortcutsModal.classList.contains('hidden') ||
        !state.elements.lessonPassedModal.classList.contains('hidden')) {
      return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length > 1 && e.key !== 'Backspace' && e.key !== ' ') return;

    if (!state.hasStarted && !state.isTestActive) {
      if (e.key === 'Backspace') return;
      startTestTimer();
    }

    if (!state.isTestActive) return;

    processKey(e.key, e);
  }

  function processKey(key, originalEvent) {
    const currentWordEl = state.elements.wordsContainer.children[state.currentWordIndex];
    if (!currentWordEl) return;

    const currentWordText = state.words[state.currentWordIndex];
    const chars = currentWordEl.querySelectorAll('.char');

    // Case 1: Backspace
    if (key === 'Backspace') {
      if (originalEvent) originalEvent.preventDefault();

      if (state.currentCharIndex > 0) {
        state.currentCharIndex--;
        const targetChar = chars[state.currentCharIndex];

        if (targetChar.classList.contains('extra')) {
          targetChar.remove();
        } else {
          targetChar.classList.remove('correct', 'incorrect');
        }

        updateCaretPosition();
        updateVisualTargetKey();
      } else if (state.currentCharIndex === 0 && state.currentWordIndex > 0) {
        const prevWordEl = state.elements.wordsContainer.children[state.currentWordIndex - 1];
        if (prevWordEl && prevWordEl.classList.contains('has-error')) {
          currentWordEl.classList.remove('active');
          state.currentWordIndex--;
          prevWordEl.classList.add('active');
          prevWordEl.classList.remove('has-error');

          const prevChars = prevWordEl.querySelectorAll('.char');
          state.currentCharIndex = prevChars.length;
          adjustWordScroll();
          requestAnimationFrame(updateCaretPosition);
          updateVisualTargetKey();
        }
      }
      return;
    }

    // Case 2: Spacebar (Word Completion)
    if (key === ' ' || key === 'Spacebar') {
      if (originalEvent) originalEvent.preventDefault();

      if (state.currentCharIndex === 0) return;

      state.totalKeystrokes++;
      flashPressedKeycap(' ', true);

      let wordHasError = false;
      const currentWordChars = currentWordEl.querySelectorAll('.char');

      if (state.currentCharIndex < currentWordText.length) {
        wordHasError = true;
        for (let i = state.currentCharIndex; i < currentWordText.length; i++) {
          currentWordChars[i].classList.add('incorrect');
          state.incorrectKeystrokes++;
        }
      }

      currentWordChars.forEach(c => {
        if (c.classList.contains('incorrect') || c.classList.contains('extra')) {
          wordHasError = true;
        }
      });

      if (wordHasError) {
        currentWordEl.classList.add('has-error');
        state.incorrectKeystrokes++;
        // Character-level mistakes already played the error sound when typed.
        // Space only submits the word; it must not replay that sound.
      } else {
        state.correctKeystrokes++;
        audioEngine.playClick();
      }

      currentWordEl.classList.remove('active');
      state.currentWordIndex++;
      state.currentCharIndex = 0;

      if (state.currentWordIndex >= state.words.length) {
        finishTest();
        return;
      }

      if (state.difficulty !== 'custom' && state.difficulty !== 'beginner' && state.currentWordIndex >= state.words.length - 10) {
        appendMoreWords();
      }

      const nextWordEl = state.elements.wordsContainer.children[state.currentWordIndex];
      if (nextWordEl) {
        nextWordEl.classList.add('active');
      }

      adjustWordScroll();
      requestAnimationFrame(updateCaretPosition);
      updateLiveStats();
      updateVisualTargetKey();
      return;
    }

    // Case 3: Standard Character Typed
    if (originalEvent) originalEvent.preventDefault();
    state.totalKeystrokes++;

    if (state.currentCharIndex < currentWordText.length) {
      const expectedChar = currentWordText[state.currentCharIndex];
      const charSpan = chars[state.currentCharIndex];

      if (key === expectedChar) {
        charSpan.classList.add('correct');
        charSpan.classList.remove('incorrect');
        state.correctKeystrokes++;
        audioEngine.playClick();
        flashPressedKeycap(key, true);
      } else {
        charSpan.classList.add('incorrect');
        charSpan.classList.remove('correct');
        state.incorrectKeystrokes++;
        try {
          const keyStats = JSON.parse(localStorage.getItem('typebud_key_stats_v1') || '{}');
          const normalized = String(expectedChar).toLowerCase();
          keyStats[normalized] = (Number(keyStats[normalized]) || 0) + 1;
          localStorage.setItem('typebud_key_stats_v1', JSON.stringify(keyStats));
        } catch (_) {}
        audioEngine.playError();
        flashPressedKeycap(key, false);
      }

      state.currentCharIndex++;

      if (state.currentWordIndex === state.words.length - 1 && state.currentCharIndex === currentWordText.length) {
        if (state.timeLimit === 0 || state.difficulty === 'beginner') {
          finishTest();
          return;
        }
      }
    } else {
      // Word is complete — only space should advance; ignore extra chars
      // Count as an error but don't add extra span characters
      state.incorrectKeystrokes++;
      audioEngine.playError();
      flashPressedKeycap(key, false);
    }

    updateCaretPosition();
    updateLiveStats();
    updateVisualTargetKey();
  }

  // ==========================================================================
  // CARET & SCROLL POSITIONING
  // ==========================================================================

  function updateCaretPosition() {
    const caret = state.elements.smoothCaret;
    const currentWordEl = state.elements.wordsContainer.children[state.currentWordIndex];
    if (!currentWordEl) return;

    caret.classList.add('typing');
    clearTimeout(caret._typingTimer);
    caret._typingTimer = setTimeout(() => caret.classList.remove('typing'), 500);

    const chars = currentWordEl.querySelectorAll('.char');
    const viewportRect = state.elements.wordsViewport.getBoundingClientRect();

    if (state.currentCharIndex < chars.length) {
      const targetChar = chars[state.currentCharIndex];
      const charRect = targetChar.getBoundingClientRect();

      caret.style.left = `${charRect.left - viewportRect.left}px`;
      caret.style.top = `${charRect.top - viewportRect.top}px`;
      caret.style.height = `${charRect.height}px`;
    } else if (chars.length > 0) {
      const lastChar = chars[chars.length - 1];
      const charRect = lastChar.getBoundingClientRect();

      caret.style.left = `${charRect.right - viewportRect.left}px`;
      caret.style.top = `${charRect.top - viewportRect.top}px`;
      caret.style.height = `${charRect.height}px`;
    } else {
      const wordRect = currentWordEl.getBoundingClientRect();
      caret.style.left = `${wordRect.left - viewportRect.left}px`;
      caret.style.top = `${wordRect.top - viewportRect.top}px`;
      caret.style.height = `${wordRect.height || 28}px`;
    }
  }

  function adjustWordScroll() {
    const currentWordEl = state.elements.wordsContainer.children[state.currentWordIndex];
    if (!currentWordEl) return;

    const currentWordTop = currentWordEl.offsetTop;
    const wordsContainer = state.elements.wordsContainer;

    if (currentWordTop > 45) {
      const shiftY = currentWordTop - 40;
      wordsContainer.style.top = `-${shiftY}px`;
    } else {
      wordsContainer.style.top = '0px';
    }
  }

  // ==========================================================================
  // TIMER & LIVE METRICS
  // ==========================================================================

  function startTestTimer() {
    state.hasStarted = true;
    state.isTestActive = true;
    state.isPaused = false;
    state.pausedDuration = 0;
    state.startTime = Date.now();
    state.elements.arenaCard.classList.add('active-typing');

    state.timerInterval = setInterval(() => {
      if (state.timeLimit === 0 || state.difficulty === 'beginner') {
        state.timeElapsedUntimed++;
        updateTimerDisplay();
        updateLiveStats();
      } else {
        state.timeRemaining--;

        updateTimerDisplay();
        updateLiveStats();

        if (state.timeRemaining <= 0) {
          clearInterval(state.timerInterval);
          state.timerInterval = null;
          finishTest();
        }
      }
    }, 1000);
  }

  function formatTimerValue(totalSeconds) {
    if (totalSeconds < 60) return { value: String(totalSeconds), unit: 's' };
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return { value: `${mins}:${String(secs).padStart(2, '0')}`, unit: '' };
  }

  function updateTimerDisplay() {
    if (state.timeLimit === 0 || state.difficulty === 'beginner') {
      state.elements.hudTimerLabel.textContent = "Elapsed";
      const fmt = formatTimerValue(state.timeElapsedUntimed);
      state.elements.hudTimer.textContent = fmt.value;
      state.elements.hudTimerUnit.textContent = fmt.unit;

      const totalWords = state.words.length || 1;
      const progress = Math.min(1, state.currentWordIndex / totalWords);
      state.elements.timerProgressBar.style.transform = `scaleX(${progress})`;

      const ring = state.elements.timerProgressRing;
      const circumference = 2 * Math.PI * 18;
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${circumference * (1 - progress)}`;
      ring.classList.remove('warning');
    } else {
      state.elements.hudTimerLabel.textContent = "Time Left";
      const fmt = formatTimerValue(state.timeRemaining);
      state.elements.hudTimer.textContent = fmt.value;
      state.elements.hudTimerUnit.textContent = fmt.unit;

      const radius = 18;
      const circumference = 2 * Math.PI * radius;
      const progress = state.timeRemaining / state.timeLimit;
      const offset = circumference * (1 - progress);

      const ring = state.elements.timerProgressRing;
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${offset}`;

      if (state.timeRemaining <= 5 && state.isTestActive) {
        ring.classList.add('warning');
      } else {
        ring.classList.remove('warning');
      }

      state.elements.timerProgressBar.style.transform = `scaleX(${progress})`;
    }
  }

  function resetProgressBar() {
    state.elements.timerProgressBar.style.transform = 'scaleX(1)';
    const ring = state.elements.timerProgressRing;
    ring.classList.remove('warning');
    const circumference = 2 * Math.PI * 18;
    ring.style.strokeDashoffset = '0';
  }

  function calculateWPM() {
    if (!state.startTime) return 0;

    const actualTimeMs = (Date.now() - state.startTime) - state.pausedDuration;
    const elapsedSeconds = actualTimeMs / 1000;
    if (elapsedSeconds < 1) return 0;

    const minutes = elapsedSeconds / 60;
    const correctChars = state.correctKeystrokes;
    const netWpm = Math.round((correctChars / 5) / minutes);

    return Math.max(0, netWpm);
  }

  function calculateRawWPM() {
    if (!state.startTime) return 0;
    const actualTimeMs = (Date.now() - state.startTime) - state.pausedDuration;
    const elapsedSeconds = actualTimeMs / 1000;
    if (elapsedSeconds < 1) return 0;
    const minutes = elapsedSeconds / 60;
    const rawWpm = Math.round((state.totalKeystrokes / 5) / minutes);
    return Math.max(0, rawWpm);
  }

  function calculateAccuracy() {
    if (state.totalKeystrokes === 0) return 100;
    const acc = Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100);
    return Math.min(100, Math.max(0, acc));
  }

  function updateLiveStats() {
    const liveWpm = calculateWPM();
    const liveAcc = calculateAccuracy();

    state.elements.hudWpm.textContent = liveWpm;
    state.elements.hudAccuracy.textContent = liveAcc;
    state.elements.hudCorrect.textContent = state.correctKeystrokes;
    state.elements.hudIncorrect.textContent = state.incorrectKeystrokes;

    if (state.isTestActive && !state.isPaused) {
      state.wpmSamples.push(liveWpm);
    }
  }

  // ==========================================================================
  // TEST COMPLETION & RESULTS
  // ==========================================================================

  function finishTest() {
    state.isTestActive = false;
    state.isPaused = false;
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.elements.arenaCard.classList.remove('active-typing');

    const totalActiveMs = state.startTime ? ((Date.now() - state.startTime) - state.pausedDuration) : 30000;
    const actualElapsed = Math.max(1, totalActiveMs / 1000);
    const effectiveTime = (state.timeLimit === 0 || state.difficulty === 'beginner') ? Math.round(actualElapsed) : (state.timeRemaining <= 0 ? state.timeLimit : Math.round(actualElapsed));
    const minutes = effectiveTime / 60;

    const finalWpmVal = minutes > 0 ? Math.max(0, Math.round((state.correctKeystrokes / 5) / minutes)) : 0;
    const finalRawWpmVal = minutes > 0 ? Math.max(0, Math.round((state.totalKeystrokes / 5) / minutes)) : 0;
    const finalAccuracyVal = calculateAccuracy();
    const totalChars = state.totalKeystrokes;
    const correctChars = state.correctKeystrokes;
    const incorrectChars = state.incorrectKeystrokes;

    if (state.difficulty === 'beginner') {
      handleBeginnerLessonCompletion(finalWpmVal, finalAccuracyVal);
      return;
    }

    const consistencyVal = calculateConsistency(state.wpmSamples);

    const isNewPB = saveRecord({
      difficulty: state.difficulty,
      timeLimit: state.timeLimit === 0 ? 'Untimed' : state.timeLimit,
      wpm: finalWpmVal,
      rawWpm: finalRawWpmVal,
      accuracy: finalAccuracyVal,
      consistency: consistencyVal,
      correctChars,
      incorrectChars,
      totalChars,
      elapsedSeconds: effectiveTime,
      date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    });

    const tier = getSpeedTier(finalWpmVal);

    state.elements.resultTierBadge.textContent = tier.title;
    state.elements.resultTierBadge.style.color = tier.color;

    if (isNewPB) {
      state.elements.newPbBadge.classList.remove('hidden');
    } else {
      state.elements.newPbBadge.classList.add('hidden');
    }

    const diffLabel = state.difficulty.charAt(0).toUpperCase() + state.difficulty.slice(1);
    const timeLabel = state.timeLimit === 0 ? "Complete Document" : `${state.timeLimit} Seconds`;
    state.elements.resultModeMeta.textContent = `${diffLabel} Mode • ${timeLabel}`;

    state.elements.finalWpm.textContent = finalWpmVal;
    state.elements.finalRawWpm.textContent = `Raw: ${finalRawWpmVal} WPM`;
    state.elements.finalAccuracy.textContent = finalAccuracyVal;
    state.elements.finalConsistency.textContent = `Consistency: ${consistencyVal}%`;

    state.elements.finalTotalChars.textContent = totalChars;
    state.elements.finalCorrectChars.textContent = `${correctChars} correct`;
    state.elements.finalIncorrectChars.textContent = `${incorrectChars} wrong`;

    state.elements.finalTimeElapsed.textContent = effectiveTime;
    const kps = effectiveTime > 0 ? (totalChars / effectiveTime).toFixed(1) : 0;
    state.elements.finalKeystrokePace.textContent = `${kps} keys/sec`;

    showModal(state.elements.resultsModal);
    renderPersonalRecordsTable();
  }

  function handleBeginnerLessonCompletion(wpm, accuracy) {
    const passed = accuracy >= 85;

    state.elements.lessonPassedAcc.textContent = `${accuracy}%`;
    state.elements.lessonPassedWpm.textContent = `${wpm} WPM`;

    if (passed) {
      state.elements.lessonPassedTitle.textContent = "Lesson Passed! 🎉";
      state.elements.lessonPassedSubtitle.textContent = `Excellent finger discipline! Ready for Lesson ${Math.min(BEGINNER_LESSONS.length, state.currentLessonId + 1)}.`;
      state.elements.advanceLessonBtn.classList.remove('hidden');
    } else {
      state.elements.lessonPassedTitle.textContent = "Keep Practicing! 💪";
      state.elements.lessonPassedSubtitle.textContent = "Touch typing takes patience. Aim for 85%+ accuracy to master this finger reach.";
      state.elements.advanceLessonBtn.classList.add('hidden');
    }

    showModal(state.elements.lessonPassedModal);
  }

  function advanceToNextLesson() {
    hideModal(state.elements.lessonPassedModal);
    if (state.currentLessonId < BEGINNER_LESSONS.length) {
      loadLesson(state.currentLessonId + 1);
    } else {
      alert("🏆 Congratulations! You have completed all 10 Beginner Touch Typing Lessons! You are now ready for Easy, Medium, and Hard challenges.");
      activateMode('easy');
    }
  }

  function calculateConsistency(samples) {
    if (!samples || samples.length <= 1) return 96;
    const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
    if (avg === 0) return 100;
    const variance = samples.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / samples.length;
    const stdDev = Math.sqrt(variance);
    const coefficientOfVariation = (stdDev / avg) * 100;
    const consistency = Math.round(100 - coefficientOfVariation);
    return Math.min(100, Math.max(30, consistency));
  }

  function getSpeedTier(wpm) {
    if (wpm >= 120) return { title: "⚡ Godspeed Legend", color: "#38bdf8" };
    if (wpm >= 90) return { title: "🚀 Master Typer", color: "#22d3ee" };
    if (wpm >= 70) return { title: "🔥 Pro Typist", color: "#10b981" };
    if (wpm >= 50) return { title: "✨ Fluent Typer", color: "#34d399" };
    if (wpm >= 35) return { title: "🌱 Speed Apprentice", color: "#f59e0b" };
    return { title: "🐣 Beginner Bud", color: "#94a3b8" };
  }

  // ==========================================================================
  // LOCAL STORAGE & PERSONAL RECORDS
  // ==========================================================================

  function getSavedRecords() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid records');
        parsed.categories = parsed.categories && typeof parsed.categories === 'object' ? parsed.categories : {};
        parsed.history = Array.isArray(parsed.history) ? parsed.history : [];
        return parsed;
      }
    } catch (e) {
      console.warn('LocalStorage unavailable');
    }

    return {
      bestWpm: 0,
      bestWpmMode: 'None',
      bestAccuracy: 0,
      bestAccMode: 'None',
      totalTests: 0,
      categories: {},
      history: []
    };
  }

  function saveRecord(result) {
    const store = getSavedRecords();
    let isNewBest = false;

    store.totalTests = (store.totalTests || 0) + 1;
    store.history = Array.isArray(store.history) ? store.history : [];
    store.history.unshift({ ...result, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, timestamp: new Date().toISOString() });
    store.history = store.history.slice(0, 500);

    const catKey = `${result.difficulty}_${result.timeLimit}`;
    const existingCat = store.categories[catKey];

    if (!existingCat || result.wpm > existingCat.wpm) {
      store.categories[catKey] = {
        wpm: result.wpm,
        accuracy: result.accuracy,
        date: result.date
      };
      isNewBest = true;
    }

    if (result.wpm > (store.bestWpm || 0)) {
      store.bestWpm = result.wpm;
      store.bestWpmMode = `${result.difficulty.toUpperCase()} ${result.timeLimit}${typeof result.timeLimit === 'number' ? 's' : ''}`;
      isNewBest = true;
    }

    if (result.accuracy > (store.bestAccuracy || 0)) {
      store.bestAccuracy = result.accuracy;
      store.bestAccMode = `${result.difficulty.toUpperCase()} ${result.timeLimit}${typeof result.timeLimit === 'number' ? 's' : ''}`;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      console.warn('Could not save to LocalStorage');
    }

    return isNewBest;
  }

  function renderPersonalRecordsTable() {
    const store = getSavedRecords();

    state.elements.recordBestWpm.textContent = store.bestWpm || 0;
    state.elements.recordBestWpmMode.textContent = store.bestWpmMode || 'No records yet';

    state.elements.recordBestAccuracy.textContent = store.bestAccuracy || 0;
    state.elements.recordBestAccMode.textContent = store.bestAccMode || 'No records yet';

    state.elements.recordTotalTests.textContent = store.totalTests || 0;

    const tbody = state.elements.recordsTableBody;
    tbody.innerHTML = '';

    const categories = ['easy', 'medium', 'hard', 'custom'];
    const timeLimits = [15, 30, 60, 120, 180, 300, 'Untimed'];
    let hasAnyCategory = false;

    categories.forEach(diff => {
      timeLimits.forEach(time => {
        const key = `${diff}_${time}`;
        const record = store.categories && store.categories[key];

        if (record) {
          hasAnyCategory = true;
          const tr = document.createElement('tr');
          const timeDisplay = typeof time === 'number' ? `${time}s` : time;
          tr.innerHTML = `
            <td style="text-transform: capitalize; font-weight: 600;">${diff}</td>
            <td>${timeDisplay}</td>
            <td style="color: var(--accent-cyan); font-weight: 700;">${record.wpm} WPM</td>
            <td style="color: var(--accent-emerald-bright);">${record.accuracy}%</td>
            <td style="color: var(--text-muted); font-size: 0.8rem;">${record.date}</td>
          `;
          tbody.appendChild(tr);
        }
      });
    });

    if (!hasAnyCategory) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">
          No tests logged yet. Complete a test to establish your first record!
        </td>
      `;
      tbody.appendChild(tr);
    }
  }

  // Export/import is deliberately local-only: no account or server is involved.
  function exportTypeBudBackup() {
    const keys = Object.keys(localStorage).filter(key => key.startsWith('typebud_') || key.startsWith('typebud-'));
    const data = {};
    keys.forEach(key => { data[key] = localStorage.getItem(key); });
    const backup = { app: 'TypeBud', schemaVersion: 1, exportedAt: new Date().toISOString(), data };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `typebud-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function importTypeBudBackup(file) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('That backup file is too large to be a valid TypeBud backup.');
      return;
    }
    try {
      const backup = JSON.parse(await file.text());
      if (!backup || backup.app !== 'TypeBud' || backup.schemaVersion !== 1 || !backup.data || typeof backup.data !== 'object' || Array.isArray(backup.data)) {
        throw new Error('This file is not a supported TypeBud backup.');
      }
      const entries = Object.entries(backup.data);
      if (!entries.length || entries.some(([key, value]) => !(key.startsWith('typebud_') || key.startsWith('typebud-')) || typeof value !== 'string')) {
        throw new Error('The backup contains invalid data.');
      }
      // Validate the records payload before writing anything.
      const recordsEntry = entries.find(([key]) => key === STORAGE_KEY);
      if (recordsEntry) {
        const parsedRecords = JSON.parse(recordsEntry[1]);
        if (!parsedRecords || typeof parsedRecords !== 'object' || Array.isArray(parsedRecords)) throw new Error('The records in this backup are invalid.');
      }
      const mode = confirm(`Backup from ${backup.exportedAt ? new Date(backup.exportedAt).toLocaleString() : 'an unknown date'} contains ${entries.length} saved items.

Choose OK to REPLACE matching TypeBud data on this device. Choose Cancel to MERGE only missing items.`);
      if (mode) {
        entries.forEach(([key, value]) => localStorage.setItem(key, value));
      } else {
        entries.forEach(([key, value]) => {
          if (key !== STORAGE_KEY && localStorage.getItem(key) === null) localStorage.setItem(key, value);
        });
        if (recordsEntry) {
          const incoming = JSON.parse(recordsEntry[1]);
          const current = getSavedRecords();
          const merged = { ...current };
          merged.totalTests = Math.max(0, Number(current.totalTests) || 0) + Math.max(0, Number(incoming.totalTests) || 0);
          merged.bestWpm = Math.max(Number(current.bestWpm) || 0, Number(incoming.bestWpm) || 0);
          if ((Number(incoming.bestWpm) || 0) > (Number(current.bestWpm) || 0)) merged.bestWpmMode = incoming.bestWpmMode || 'Imported backup';
          merged.bestAccuracy = Math.max(Number(current.bestAccuracy) || 0, Number(incoming.bestAccuracy) || 0);
          if ((Number(incoming.bestAccuracy) || 0) > (Number(current.bestAccuracy) || 0)) merged.bestAccMode = incoming.bestAccMode || 'Imported backup';
          merged.categories = { ...(incoming.categories || {}), ...(current.categories || {}) };
          Object.entries(incoming.categories || {}).forEach(([category, record]) => {
            const existing = current.categories && current.categories[category];
            if (!existing || Number(record.wpm) > Number(existing.wpm)) merged.categories[category] = record;
          });
          const historyById = new Map();
          [...(current.history || []), ...(incoming.history || [])].forEach(item => {
            const id = item.id || `${item.timestamp || item.date}-${item.difficulty}-${item.timeLimit}-${item.wpm}`;
            historyById.set(id, item);
          });
          merged.history = [...historyById.values()].sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0)).slice(0, 500);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        }
      }
      renderPersonalRecordsTable();
      alert(mode ? 'TypeBud backup restored. Matching saved data was replaced.' : 'TypeBud backup merged. Existing data was kept.');
    } catch (error) {
      alert(error.message || 'Could not read this backup file.');
    } finally {
      state.elements.backupFileInput.value = '';
    }
  }

  function clearAllRecords() {
    if (confirm('Are you sure you want to clear your TypeBud personal records? This cannot be undone.')) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      renderPersonalRecordsTable();
    }
  }

  // ==========================================================================
  // PREFERENCES & PORTFOLIO
  // ==========================================================================

  function loadPreferences() {
    try {
      const savedSound = localStorage.getItem(SOUND_KEY);
      if (savedSound !== null) {
        state.soundEnabled = savedSound === 'true';
      }
      // Start the Beginner Tutor at Lesson 1 whenever it is opened.
      state.currentLessonId = 1;
      const savedPortfolio = localStorage.getItem(PORTFOLIO_KEY);
      if (savedPortfolio) {
        state.portfolioUrl = savedPortfolio;
      }
    } catch (e) {}

    updateSoundUI();
    updatePortfolioUI();
  }

  function updatePortfolioUI() {
    if (state.elements.creatorCardPortfolioLink) {
      state.elements.creatorCardPortfolioLink.href = state.portfolioUrl;
    }
    if (state.elements.footerPortfolioLink) {
      state.elements.footerPortfolioLink.href = state.portfolioUrl;
    }
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    try {
      localStorage.setItem(SOUND_KEY, state.soundEnabled ? 'true' : 'false');
    } catch (e) {}
    updateSoundUI();
  }

  function updateSoundUI() {
    if (state.soundEnabled) {
      state.elements.soundOnIcon.classList.remove('hidden');
      state.elements.soundOffIcon.classList.add('hidden');
      state.elements.soundToggle.setAttribute('title', 'Mute Sound (Alt + M)');
    } else {
      state.elements.soundOnIcon.classList.add('hidden');
      state.elements.soundOffIcon.classList.remove('hidden');
      state.elements.soundToggle.setAttribute('title', 'Enable Sound (Alt + M)');
    }
  }

  // ==========================================================================
  // MODALS & OVERLAYS
  // ==========================================================================

  function showModal(modalEl) {
    modalEl.classList.remove('hidden');
  }

  function hideModal(modalEl) {
    modalEl.classList.add('hidden');
  }

  function toggleCapsLockWarning(isCaps) {
    if (isCaps) {
      state.elements.capsIndicator.classList.remove('hidden');
    } else {
      state.elements.capsIndicator.classList.add('hidden');
    }
  }

  function focusInput() {
    if (state.elements.hiddenInput && !state.isPaused) {
      state.elements.hiddenInput.focus();
    }
  }

  function handleBlur() {
    // No focus overlay - silently handle blur
  }

  function copyResultsSummary() {
    const wpm = state.elements.finalWpm.textContent;
    const acc = state.elements.finalAccuracy.textContent;
    const diff = state.difficulty.toUpperCase();
    const time = state.timeLimit === 0 ? "Complete" : `${state.timeLimit}s`;
    const summary = `⚡ TypeBud Result ⚡\nSpeed: ${wpm} WPM | Accuracy: ${acc}%\nMode: ${diff} (${time})\nPractice. Improve. Type Faster.`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).then(() => {
        state.elements.shareBtnText.textContent = 'Copied to Clipboard!';
        setTimeout(() => {
          state.elements.shareBtnText.textContent = 'Copy Result';
        }, 2000);
      }).catch(() => fallbackCopy(summary));
    } else {
      fallbackCopy(summary);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      state.elements.shareBtnText.textContent = 'Copied!';
      setTimeout(() => {
        state.elements.shareBtnText.textContent = 'Copy Result';
      }, 2000);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function activateBeginnerMode() {
    state.difficulty = 'beginner';
    state.contentMode = 'time';
    state.selectedPassageIndex = 0;
    const practicePanel = document.getElementById('tbPracticePanel');
    if (practicePanel) {
      practicePanel.querySelectorAll('.tb-practice-option').forEach(btn => {
        const active = btn.dataset.mode === 'time';
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      const hint = practicePanel.querySelector('#tbContentHint');
      if (hint) hint.textContent = 'Standard typing practice using your selected difficulty.';
      const passagePicker = practicePanel.querySelector('.tb-passage-picker');
      if (passagePicker) passagePicker.hidden = true;
    }
    syncContentModeVisibility();
    state.elements.difficultyPills.forEach(p => {
      p.classList.toggle('active', p.dataset.difficulty === 'beginner');
    });
    loadLesson(1);
  }

  function activateMode(diff) {
    state.difficulty = diff;
    if (diff !== 'beginner') {
      state.contentMode = 'time';
      if (state.timeLimit === 0) state.timeLimit = 60;
      const contentSelect = document.querySelector('#tbPracticePanel [data-mode="time"]');
      if (contentSelect) { document.querySelectorAll('#tbPracticePanel .tb-practice-option').forEach(b=>{const active=b===contentSelect;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}); }
      state.elements.timePills.forEach(p => { const active = Number(p.dataset.time) === state.timeLimit; p.classList.toggle('active', active); p.setAttribute('aria-pressed', String(active)); });
      if (state.elements.moreTimeSelect) state.elements.moreTimeSelect.value = '';
    }
    syncContentModeVisibility();
    state.elements.difficultyPills.forEach(p => {
      p.classList.toggle('active', p.dataset.difficulty === diff);
    });
    resetGame();
  }

  // ==========================================================================
  // EVENT BINDINGS
  // ==========================================================================

  function bindEvents() {
    window.addEventListener('keydown', handleKeyDown);

    state.elements.hiddenInput.addEventListener('input', (e) => {
      // Auto-start the timer on mobile when the first character is typed
      if (!state.hasStarted && !state.isTestActive && (e.data || e.inputType)) {
        startTestTimer();
      }

      if (!state.isPaused && state.isTestActive) {
        // Handle standard soft keyboard character input
        if (e.data) {
          for (let i = 0; i < e.data.length; i++) {
            processKey(e.data[i]);
          }
        } 
        // Handle mobile backspace (delete) actions
        else if (e.inputType === 'deleteContentBackward') {
          processKey('Backspace');
        }
      }

      state.elements.hiddenInput.value = '';
    });
    state.elements.arenaCard.addEventListener('click', focusInput);
    window.addEventListener('blur', handleBlur);

    state.elements.restartBtn.addEventListener('click', () => {
      resetGame();
      focusInput();
    });
    state.elements.restartTimeBtn.addEventListener('click', () => {
      resetGame();
      focusInput();
    });

    // Pause timer controls
    state.elements.pauseTimerBtn.addEventListener('click', togglePause);
    state.elements.resumeTestBtn.addEventListener('click', resumeGame);

    state.elements.soundToggle.addEventListener('click', toggleSound);

    state.elements.footerTutorBtn.addEventListener('click', activateBeginnerMode);

    // Mode Selection Pills
    state.elements.difficultyPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const targetDiff = pill.dataset.difficulty;
        if (targetDiff === 'beginner') {
          activateBeginnerMode();
          return;
        }

        if (targetDiff === 'custom') {
          if (!state.customTemplateText) {
            state.elements.customTextarea.value = PRESETS.tech;
            updateTemplateStats();
            showModal(state.elements.customTemplateModal);
            return;
          }
        }

        state.elements.difficultyPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.difficulty = targetDiff;
        if (targetDiff !== 'beginner') {
          state.contentMode = 'time';
          if (state.timeLimit === 0) state.timeLimit = 60;
          const contentSelect = document.querySelector('#tbPracticePanel [data-mode="time"]');
          if (contentSelect) { document.querySelectorAll('#tbPracticePanel .tb-practice-option').forEach(b=>{const active=b===contentSelect;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}); }
          state.elements.timePills.forEach(p => { const active = Number(p.dataset.time) === state.timeLimit; p.classList.toggle('active', active); p.setAttribute('aria-pressed', String(active)); });
          state.elements.moreTimeSelect.value = '';
        }
        syncContentModeVisibility();
        resetGame();
      });
    });

    // Common duration presets
    state.elements.timePills.forEach(pill => {
      pill.addEventListener('click', () => {
        state.elements.timePills.forEach(p => {
          p.classList.remove('active');
          p.setAttribute('aria-pressed', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-pressed', 'true');
        state.elements.moreTimeSelect.value = '';
        state.timeLimit = parseInt(pill.dataset.time, 10);
        resetGame();
      });
    });

    state.elements.moreTimeSelect.addEventListener('change', (event) => {
      if (event.target.value === '') return;
      state.elements.timePills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', 'false');
      });
      state.timeLimit = parseInt(event.target.value, 10);
      resetGame();
    });

    // Beginner Lesson Navigation
    state.elements.prevLessonBtn.addEventListener('click', () => {
      if (state.currentLessonId > 1) {
        loadLesson(state.currentLessonId - 1);
      }
    });

    state.elements.nextLessonBtn.addEventListener('click', () => {
      if (state.currentLessonId < BEGINNER_LESSONS.length) {
        loadLesson(state.currentLessonId + 1);
      }
    });

    state.elements.lessonSelect.addEventListener('change', (e) => {
      loadLesson(parseInt(e.target.value, 10));
    });

    // Lesson Passed Modal Buttons
    state.elements.retryLessonBtn.addEventListener('click', () => {
      hideModal(state.elements.lessonPassedModal);
      resetGame();
    });

    state.elements.advanceLessonBtn.addEventListener('click', advanceToNextLesson);

    // Visual Keyboard Toggle
    state.elements.toggleKeyboardGlobalBtn.addEventListener('click', () => {
      setKeyboardVisibility(!state.isKeyboardVisible);
    });

    // Custom text remains available from the Mode selector and footer.

    state.elements.editCustomTemplateBtn.addEventListener('click', () => {
      showModal(state.elements.customTemplateModal);
    });

    state.elements.closeCustomModalBtn.addEventListener('click', () => {
      hideModal(state.elements.customTemplateModal);
      focusInput();
    });

    state.elements.cancelCustomBtn.addEventListener('click', () => {
      hideModal(state.elements.customTemplateModal);
      focusInput();
    });

    // Dropzone & File Input
    state.elements.templateFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFileUpload(e.target.files[0]);
      }
    });

    const dropzone = state.elements.fileDropzone;
    ['dragenter', 'dragover'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
      });
    });

    dropzone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      if (dt.files && dt.files[0]) {
        handleFileUpload(dt.files[0]);
      }
    });

    // Presets
    state.elements.presetButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const presetKey = btn.dataset.preset;
        if (PRESETS[presetKey]) {
          state.elements.customTextarea.value = PRESETS[presetKey];
          state.customTemplateName = btn.textContent.replace(/^[^\w]+/, '').trim();
          updateTemplateStats();
        }
      });
    });

    state.elements.customTextarea.addEventListener('input', updateTemplateStats);

    state.elements.applyCustomBtn.addEventListener('click', () => {
      const text = state.elements.customTextarea.value.trim();
      if (!text) {
        alert('Please enter or upload text to use as a template.');
        return;
      }

      state.customTemplateText = text;
      state.difficulty = 'custom';

      state.elements.difficultyPills.forEach(p => {
        p.classList.toggle('active', p.dataset.difficulty === 'custom');
      });

      hideModal(state.elements.customTemplateModal);
      resetGame();
      focusInput();
    });

    // Results Modal Buttons
    state.elements.modalRestartBtn.addEventListener('click', resetGame);
    state.elements.modalCloseBtn.addEventListener('click', () => {
      hideModal(state.elements.resultsModal);
    });
    state.elements.modalShareBtn.addEventListener('click', copyResultsSummary);
    state.elements.modalChangeDiffBtn.addEventListener('click', () => {
      hideModal(state.elements.resultsModal);
      const diffs = ['beginner', 'easy', 'medium', 'hard'];
      const nextIdx = (diffs.indexOf(state.difficulty) + 1) % diffs.length;
      activateMode(diffs[nextIdx]);
    });

    // Records Modal
    state.elements.recordsBtn.addEventListener('click', () => {
      renderPersonalRecordsTable();
      showModal(state.elements.recordsModal);
    });

    state.elements.closeRecordsBtn.addEventListener('click', () => {
      hideModal(state.elements.recordsModal);
      focusInput();
    });

    state.elements.recordsDoneBtn.addEventListener('click', () => {
      hideModal(state.elements.recordsModal);
      focusInput();
    });

    state.elements.clearRecordsBtn.addEventListener('click', clearAllRecords);
    state.elements.exportBackupBtn.addEventListener('click', exportTypeBudBackup);
    state.elements.importBackupBtn.addEventListener('click', () => state.elements.backupFileInput.click());
    state.elements.backupFileInput.addEventListener('change', event => importTypeBudBackup(event.target.files && event.target.files[0]));

    // About Modal, Photo Upload & Portfolio Link Customizer
    state.elements.aboutBtn.addEventListener('click', () => showModal(state.elements.aboutModal));
    state.elements.footerAboutBtn.addEventListener('click', () => showModal(state.elements.aboutModal));
    state.elements.closeAboutBtn.addEventListener('click', () => {
      hideModal(state.elements.aboutModal);
      focusInput();
    });
    state.elements.aboutDoneBtn.addEventListener('click', () => {
      hideModal(state.elements.aboutModal);
      focusInput();
    });

    // Privacy Modal
    state.elements.footerPrivacyBtn.addEventListener('click', () => showModal(state.elements.privacyModal));
    state.elements.closePrivacyBtn.addEventListener('click', () => {
      hideModal(state.elements.privacyModal);
      focusInput();
    });
    state.elements.privacyDoneBtn.addEventListener('click', () => {
      hideModal(state.elements.privacyModal);
      focusInput();
    });

    // Terms Modal
    state.elements.footerTermsBtn.addEventListener('click', () => showModal(state.elements.termsModal));
    state.elements.closeTermsBtn.addEventListener('click', () => {
      hideModal(state.elements.termsModal);
      focusInput();
    });
    state.elements.termsDoneBtn.addEventListener('click', () => {
      hideModal(state.elements.termsModal);
      focusInput();
    });

    // Footer custom button
    state.elements.footerCustomBtn.addEventListener('click', () => {
      if (!state.elements.customTextarea.value) {
        state.elements.customTextarea.value = PRESETS.tech;
      }
      updateTemplateStats();
      showModal(state.elements.customTemplateModal);
    });

    // Shortcuts Modal
    state.elements.shortcutsBtn.addEventListener('click', () => showModal(state.elements.shortcutsModal));
    state.elements.closeShortcutsBtn.addEventListener('click', () => {
      hideModal(state.elements.shortcutsModal);
      focusInput();
    });
    state.elements.shortcutsDoneBtn.addEventListener('click', () => {
      hideModal(state.elements.shortcutsModal);
      focusInput();
    });

    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          hideModal(modal);
          focusInput();
        }
      });
    });

    window.addEventListener('resize', () => {
      adjustWordScroll();
      requestAnimationFrame(updateCaretPosition);
    });
  }


  // ========================================================================
  // PROGRESS DASHBOARD, DAILY GOALS, ACHIEVEMENTS & ADAPTIVE PRACTICE
  // All data remains local to this browser.
  // ========================================================================
  function installProgressHub() {
    const recordsModal = document.getElementById('recordsModal');
    if (!recordsModal || document.getElementById('progressHub')) return;
    const panel = document.createElement('section');
    panel.id = 'progressHub';
    panel.className = 'tb-progress-hub';
    panel.innerHTML = `
      <div class="tb-hub-head"><div><h3 class="records-section-title">Progress dashboard</h3><p class="backup-help-text">Your practice trends, goals and achievements — stored on this device.</p></div><button type="button" class="secondary-btn" id="tbAdaptiveBtn">Practise weak keys</button></div>
      <div class="tb-hub-stats" id="tbHubStats"></div>
      <div class="tb-hub-grid"><div class="tb-hub-box"><h4>Recent WPM</h4><div id="tbWpmChart" class="tb-wpm-chart"></div></div><div class="tb-hub-box"><h4>Daily goal</h4><div id="tbGoalContent"></div><label class="tb-goal-label" for="tbGoalSelect">Daily target</label><select id="tbGoalSelect"><option value="1">1 test</option><option value="2">2 tests</option><option value="3">3 tests</option><option value="5">5 tests</option></select></div></div>
      <div class="tb-hub-grid"><div class="tb-hub-box"><h4>Keys to practise</h4><div id="tbWeakKeys"></div></div><div class="tb-hub-box"><h4>Achievements</h4><div id="tbAchievements"></div></div></div>
      <div class="tb-hub-grid"><div class="tb-hub-box"><h4>Daily Test</h4><div id="tbDailyTestInfo"></div><button type="button" class="secondary-btn" id="tbDailyTestBtn">Start today’s test</button></div><div class="tb-hub-box"><h4>Daily challenge</h4><div id="tbDailyChallenge"></div><button type="button" class="secondary-btn" id="tbChallengeBtn">Start challenge</button></div><div class="tb-hub-box"><h4>Finger practice</h4><p class="backup-help-text">Choose a finger group for a focused drill.</p><div class="tb-finger-actions"><button type="button" data-finger-drill="left">Left hand</button><button type="button" data-finger-drill="right">Right hand</button><button type="button" data-finger-drill="home">Home row</button></div><button type="button" class="secondary-btn" id="tbFullscreenBtn">Distraction-free mode</button></div></div><div class="tb-hub-box tb-history-box"><h4>Practice calendar</h4><div id="tbPracticeCalendar"></div></div><div class="tb-hub-box tb-history-box"><h4>Recent sessions</h4><div id="tbHistory"></div></div>`;
    const backup = recordsModal.querySelector('.records-backup-panel');
    (backup || recordsModal.querySelector('.records-footer')).before(panel);
    const goalKey = 'typebud_daily_goal_v1';
    const goalSelect = panel.querySelector('#tbGoalSelect');
    goalSelect.value = localStorage.getItem(goalKey) || '1';
    goalSelect.addEventListener('change', () => { localStorage.setItem(goalKey, goalSelect.value); renderProgressHub(); });
    panel.querySelector('#tbAdaptiveBtn').addEventListener('click', startAdaptivePractice);
    panel.querySelector('#tbChallengeBtn').addEventListener('click', startDailyChallenge);
    panel.querySelector('#tbDailyTestBtn').addEventListener('click', startDailyTest);
    panel.querySelector('#tbFullscreenBtn').addEventListener('click', toggleDistractionFree);
    panel.querySelectorAll('[data-finger-drill]').forEach(button => button.addEventListener('click', () => startFingerDrill(button.dataset.fingerDrill)));
    renderProgressHub();
  }

  function renderProgressHub() {
    const root = document.getElementById('progressHub');
    if (!root) return;
    const store = getSavedRecords();
    const history = Array.isArray(store.history) ? store.history : [];
    const recent = history.slice(0, 7).reverse();
    const avgWpm = history.length ? Math.round(history.reduce((sum, item) => sum + (Number(item.wpm) || 0), 0) / history.length) : 0;
    const avgAcc = history.length ? Math.round(history.reduce((sum, item) => sum + (Number(item.accuracy) || 0), 0) / history.length) : 0;
    const totalSeconds = history.reduce((sum, item) => sum + (Number(item.elapsedSeconds) || 0), 0);
    const today = new Date().toLocaleDateString();
    const todayCount = history.filter(item => new Date(item.timestamp || 0).toLocaleDateString() === today).length;
    const goal = Number(localStorage.getItem('typebud_daily_goal_v1') || 1);
    const dates = new Set(history.map(item => new Date(item.timestamp || 0).toLocaleDateString()));
    let streak = 0; const cursor = new Date();
    if (!dates.has(cursor.toLocaleDateString())) cursor.setDate(cursor.getDate()-1);
    while (dates.has(cursor.toLocaleDateString()) && streak < 365) { streak++; cursor.setDate(cursor.getDate()-1); }
    const startOfWeek = new Date(); startOfWeek.setHours(0,0,0,0); startOfWeek.setDate(startOfWeek.getDate() - ((startOfWeek.getDay()+6)%7));
    const startOfMonth = new Date(); startOfMonth.setHours(0,0,0,0); startOfMonth.setDate(1);
    const weeklyTests = history.filter(item => new Date(item.timestamp || 0) >= startOfWeek).length;
    const monthlyTests = history.filter(item => new Date(item.timestamp || 0) >= startOfMonth).length;
    root.querySelector('#tbHubStats').innerHTML = [
      ['Average speed', `${avgWpm} WPM`], ['Average accuracy', `${avgAcc}%`], ['Practice time', `${Math.round(totalSeconds/60)} min`], ['Current streak', `${streak} day${streak===1?'':'s'}`], ['Tests this week', weeklyTests], ['Tests this month', monthlyTests]
    ].map(([label,value])=>`<div class="tb-hub-stat"><span>${label}</span><strong>${value}</strong></div>`).join('');
    root.querySelector('#tbGoalContent').innerHTML = `<strong>${todayCount} / ${goal} tests</strong><div class="tb-goal-track"><span style="width:${Math.min(100,todayCount/goal*100)}%"></span></div><small>${todayCount>=goal?'Daily goal completed.':'Keep going to reach today’s goal.'}</small>`;
    root.querySelector('#tbWpmChart').innerHTML = recent.length ? recent.map(item=>`<div class="tb-chart-col"><span>${Math.max(4,Math.min(100,(Number(item.wpm)||0)))}%</span><i style="height:${Math.max(4,Math.min(100,(Number(item.wpm)||0)))}%"></i><small>${Number(item.wpm)||0}</small></div>`).join('') : '<p class="backup-help-text">Complete a test to see your WPM trend.</p>';
    let keyStats = {}; try { keyStats = JSON.parse(localStorage.getItem('typebud_key_stats_v1') || '{}'); } catch (_) {}
    const weak = Object.entries(keyStats).sort((a,b)=>b[1]-a[1]).slice(0,8);
    root.querySelector('#tbWeakKeys').innerHTML = weak.length ? weak.map(([key,count])=>`<span class="tb-key-chip">${key===' '?'Space':key.toUpperCase()} <small>${count} misses</small></span>`).join('') : '<p class="backup-help-text">Mistyped keys will appear here as you practise.</p>';
    const achievements = [
      ['First steps', history.length>=1, 'Complete your first test'], ['Getting consistent', history.length>=5, 'Complete 5 tests'], ['Speed 30', history.some(x=>x.wpm>=30), 'Reach 30 WPM'], ['Speed 50', history.some(x=>x.wpm>=50), 'Reach 50 WPM'], ['Accuracy ace', history.some(x=>x.accuracy>=98), 'Score 98% accuracy'], ['Dedicated', streak>=3, 'Practise 3 days in a row']
    ];
    root.querySelector('#tbAchievements').innerHTML = achievements.map(([name,done,desc])=>`<div class="tb-achievement ${done?'is-earned':''}"><span>${done?'✓':'○'}</span><div><strong>${name}</strong><small>${desc}</small></div></div>`).join('');
    root.querySelector('#tbHistory').innerHTML = history.length ? history.slice(0,8).map(item=>`<div class="tb-history-row"><span>${item.difficulty||'Test'} · ${item.timeLimit==='Untimed'?'Untimed':(item.timeLimit||0)+'s'}</span><strong>${item.wpm||0} WPM</strong><span>${item.accuracy||0}%</span><small>${item.date||''}</small></div>`).join('') : '<p class="backup-help-text">Your completed sessions will be listed here.</p>';
    const dailyKey = 'typebud_daily_test_' + getLocalDateKey();
    let dailyResult = null; try { dailyResult = JSON.parse(localStorage.getItem(dailyKey) || 'null'); } catch (_) {}
    root.querySelector('#tbDailyTestInfo').innerHTML = dailyResult ? `<strong>Completed today ✓</strong><p>${dailyResult.wpm} WPM · ${dailyResult.accuracy}% accuracy</p><small>Only your first completed attempt counts.</small>` : '<strong>One fresh passage every day</strong><p>Three-minute standardised test. Your first completed attempt becomes today’s official result.</p><small>New passage at local midnight.</small>';
    const challenge = getDailyChallenge();
    const done = localStorage.getItem('typebud_challenge_done_' + new Date().toISOString().slice(0,10)) === '1';
    root.querySelector('#tbDailyChallenge').innerHTML = `<strong>${challenge.title}</strong><p>${challenge.description}</p><small>${done ? 'Completed today ✓' : 'Complete the challenge to build consistency.'}</small>`;
    const days = Array.from({length:28},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(27-i));return d;});
    root.querySelector('#tbPracticeCalendar').innerHTML = `<div class="tb-calendar-grid">${days.map(d=>`<span class="${dates.has(d.toLocaleDateString())?'is-practised':''}" title="${d.toDateString()}">${d.getDate()}</span>`).join('')}</div><small>Last 28 days · highlighted days contain a completed test</small>`;
  }

  function startAdaptivePractice() {
    let keyStats = {}; try { keyStats = JSON.parse(localStorage.getItem('typebud_key_stats_v1') || '{}'); } catch (_) {}
    const weak = Object.entries(keyStats).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([key])=>key);
    const focus = weak.length ? weak : ['e','a','s','t','i','n'];
    const words = ['fast','ease','seat','test','taste','state','least','asset','assist','instant','steady','stint','east','safe','site','start','finish','listen','silent','sense'];
    const filtered = words.filter(word=>focus.some(key=>word.includes(key)));
    const drill = (filtered.length ? filtered : words).concat(words).join(' ');
    const customArea = document.getElementById('customTextarea');
    if (customArea) customArea.value = drill;
    const name = document.getElementById('customTemplateName');
    if (name) name.textContent = 'Adaptive weak-key drill';
    if (typeof updateTemplateStats === 'function') updateTemplateStats();
    const modal = document.getElementById('customTemplateModal');
    if (modal && typeof showModal === 'function') showModal(modal);
    else document.getElementById('customModePill')?.click();
  }

  function getLocalDateKey(date = new Date()) {
    const y = date.getFullYear(); const m = String(date.getMonth()+1).padStart(2,'0'); const d = String(date.getDate()).padStart(2,'0');
    return `${y}-${m}-${d}`;
  }

  // A deterministic daily passage: every visitor receives the same passage for the same local calendar date.
  function getDailyTestPassage() {
    const passages = [
      'A useful skill is built through small actions repeated with care. Each practice session offers a chance to notice a mistake, make an adjustment, and try again. Progress is not always dramatic, but steady effort makes difficult movements feel natural. Stay relaxed, keep your eyes on the text, and let accuracy guide your speed.',
      'The old observatory stood above the town, where the air was clear and the nights were quiet. Every evening, its windows glowed as researchers studied the movement of distant stars. They recorded each observation with patience, knowing that a single detail could lead to a better question and a new discovery.',
      'A good journey begins with curiosity. Maps can show the direction, but careful attention reveals the details along the way. A bridge, a winding path, or a conversation with a stranger may change the plan. The most valuable discoveries often happen when people remain open to learning.'
    ];
    const key = getLocalDateKey(); let hash = 0;
    for (let i=0;i<key.length;i++) hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0;
    return passages[Math.abs(hash) % passages.length];
  }

  function startDailyTest() {
    const key = 'typebud_daily_test_' + getLocalDateKey();
    if (localStorage.getItem(key)) { alert('You have already completed today’s official Daily Test. You can still practise the passage in normal mode.'); return; }
    const easy = document.querySelector('[data-difficulty="easy"]');
    if (easy && state.difficulty !== 'easy') easy.click();
    state.contentMode = 'daily'; state.timeLimit = 180;
    document.querySelectorAll('#tbPracticePanel .tb-practice-option').forEach(b=>{const active=b.dataset.mode==='daily';b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    const hint=document.getElementById('tbContentHint'); if(hint) hint.textContent='A fresh shared daily passage. Complete it once to save today’s official result.';
    document.querySelectorAll('#timeGroup .mode-pill').forEach(p => { const active = Number(p.dataset.time) === 180; p.classList.toggle('active', active); p.setAttribute('aria-pressed', String(active)); });
    const more = document.getElementById('moreTimeSelect'); if (more) more.value = '';
    resetGame(); document.getElementById('wordsViewport')?.scrollIntoView({behavior:'smooth',block:'center'}); focusInput();
  }

  function getDailyChallenge() {
    const challenges = [
      { title: 'Accuracy first', description: 'Complete one test with at least 95% accuracy.' },
      { title: 'Steady practice', description: 'Complete two typing tests today.' },
      { title: 'Build your rhythm', description: 'Complete a 3-minute test without pausing.' },
      { title: 'Speed checkpoint', description: 'Try to reach 30 WPM in any timed test.' },
      { title: 'Clean typing', description: 'Complete a test with no more than 5 mistakes.' }
    ];
    const day = Math.floor(Date.now() / 86400000);
    return challenges[day % challenges.length];
  }

  function startDailyChallenge() {
    const challenge = getDailyChallenge();
    localStorage.setItem('typebud_active_challenge_v1', JSON.stringify({ date: new Date().toISOString().slice(0,10), title: challenge.title }));
    const easy = document.querySelector('[data-difficulty="easy"]');
    if (easy) easy.click();
    const time = document.querySelector('[data-time="180"]') || document.querySelector('[data-time="60"]');
    if (time) time.click();
    document.getElementById('wordsViewport')?.scrollIntoView({behavior:'smooth',block:'center'});
    document.getElementById('hiddenInput')?.focus();
  }

  function startFingerDrill(which) {
    const drills = {
      left: 'a s d f q w e r z x c v as df qw er zx cv safe read fast',
      right: 'j k l ; u i o p n m , . jk l; ui op nm, right jump moon',
      home: 'asdf jkl; asdf jkl; fj dk sl a; sad ask fall all flask'
    };
    const area = document.getElementById('customTextarea');
    if (!area) return;
    area.value = drills[which] || drills.home;
    const name = document.getElementById('customTemplateName');
    if (name) name.textContent = `${which[0].toUpperCase()+which.slice(1)} finger drill`;
    if (typeof updateTemplateStats === 'function') updateTemplateStats();
    const modal = document.getElementById('customTemplateModal');
    if (modal && typeof showModal === 'function') showModal(modal);
  }

  function toggleDistractionFree() {
    const active = !document.body.classList.contains('tb-distraction-free');
    document.body.classList.toggle('tb-distraction-free', active);
    if (active && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {
        // Keep the in-page distraction-free toggle usable if fullscreen is blocked.
      });
    } else if (!active && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  // Browsers also let users leave fullscreen with Esc or the system fullscreen
  // control. Always clear the page-level class when that happens so the header,
  // Records, theme and account controls become visible again.
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
      document.body.classList.remove('tb-distraction-free');
    }
  });

  function syncContentModeVisibility() {
    const group = document.getElementById('tbPracticePanel');
    if (!group) return;
    group.classList.toggle('hidden', state.difficulty === 'beginner');
  }

  function installContentModes() {
    const settings = document.querySelector('.settings-bar');
    if (!settings || document.getElementById('tbPracticePanel')) return;
    const panel = document.createElement('aside');
    panel.id = 'tbPracticePanel';
    panel.className = 'tb-practice-panel';
    panel.setAttribute('aria-label', 'Practice content type');
    panel.innerHTML = `
      <div class="tb-practice-heading"><span class="tb-content-eyebrow">PRACTICE CONTENT</span><h2>Choose your practice</h2><p>Select a format to begin.</p><button type="button" class="tb-mobile-practice-toggle" aria-expanded="false">Show practice options <span aria-hidden="true">＋</span></button></div>
      <section class="tb-practice-section" data-section="quick"><button type="button" class="tb-practice-section-title" aria-expanded="true"><span>01</span> Quick Practice <b>−</b></button><div class="tb-practice-options"></div></section>
      <section class="tb-practice-section" data-section="stories"><button type="button" class="tb-practice-section-title" aria-expanded="true"><span>02</span> Stories & Reading <b>−</b></button><div class="tb-practice-options"></div></section>
      <section class="tb-practice-section" data-section="focus"><button type="button" class="tb-practice-section-title" aria-expanded="true"><span>03</span> Focused Practice <b>−</b></button><div class="tb-practice-options"></div></section>
      <div class="tb-passage-picker" hidden><label for="tbPassageChoice">Choose a passage</label><select id="tbPassageChoice"></select></div>
      <p class="tb-practice-hint" id="tbContentHint">Standard typing practice using your selected difficulty.</p>`;
    settings.parentElement.insertBefore(panel, settings);
    const mobilePracticeToggle = panel.querySelector('.tb-mobile-practice-toggle');
    if (mobilePracticeToggle) {
      mobilePracticeToggle.addEventListener('click', () => {
        const expanded = panel.classList.toggle('mobile-expanded');
        mobilePracticeToggle.setAttribute('aria-expanded', String(expanded));
        mobilePracticeToggle.innerHTML = expanded
          ? 'Hide practice options <span aria-hidden="true">−</span>'
          : 'Show practice options <span aria-hidden="true">＋</span>';
      });
    }
    // Keep the Practice Content rail as the left column. Group only the
    // existing settings and live statistics into one compact top row.
    const game = settings.parentElement;
    const liveHud = game.querySelector('.live-hud');
    if (liveHud && !game.querySelector('.tb-top-controls')) {
      const topControls = document.createElement('div');
      topControls.className = 'tb-top-controls';
      game.insertBefore(topControls, settings);
      topControls.appendChild(settings);
      topControls.appendChild(liveHud);
    }
    syncPracticeRailHeight(panel);
    const sections = {
      quick: [['time','Standard timed test'],['daily','Daily Test'],['words','Words'],['sentence','Sentences'],['quote','Quotes'],['vocabulary','Vocabulary'],['difficult','Difficult words']],
      stories: [['paragraph','Paragraphs'],['story','Short stories'],['book','Book-style passages'],['mystery','Mystery'],['adventure','Adventure'],['fantasy','Fantasy'],['biography','Biographies']],
      focus: [['code','Programming code'],['numbers','Numbers'],['punctuation','Symbols & punctuation'],['accuracy','Accuracy practice']]
    };
    const passageNames = {
      story:['The Brass Key','The Clock Tower'], book:['The Road Beyond the Fields','A Room Full of Rain'],
      mystery:['The Last Train','The Lighthouse Signal'], adventure:['The Hidden Valley','The Island at Dusk'],
      fantasy:['The Map of the Moonlit Kingdom','The Dragon Beneath the Mountain','The Library of Lost Spells','The Starfall Crown'],
      biography:['Marie Curie','A. P. J. Abdul Kalam']
    };
    const hints = {daily:'A fresh shared daily passage. Complete it once to save today’s official result.',time:'Standard typing practice using your selected difficulty.',words:'Build rhythm with a focused list of words.',sentence:'Type complete sentences and build consistency.',quote:'Practice with memorable quotations.',paragraph:'Longer reading passages for flow and endurance.',story:'Choose a short story to type.',book:'Choose a book-style reading passage.',mystery:'Choose a mystery passage.',adventure:'Choose an adventure passage.',fantasy:'Explore an original fantasy story with magical worlds and quests.',biography:'Choose a short biography.',vocabulary:'Practice useful vocabulary.',difficult:'Train with challenging spellings.',code:'Practice punctuation and common programming syntax.',numbers:'Build accuracy with digits and number patterns.',punctuation:'Practice symbols and punctuation marks.',accuracy:'Prioritise clean, accurate typing.'};
    const passageWrap = panel.querySelector('.tb-passage-picker');
    const passageSelect = panel.querySelector('#tbPassageChoice');
    function syncPassageChoices(mode) {
      const names = passageNames[mode];
      passageWrap.hidden = !names;
      if (names) {
        passageSelect.innerHTML = names.map((name,index)=>`<option value="${index}">${name}</option>`).join('');
        passageSelect.value = '0'; state.selectedPassageIndex = 0;
      } else { passageSelect.innerHTML=''; state.selectedPassageIndex=0; }
    }
    function chooseMode(mode) {
      if (mode === 'daily') { startDailyTest(); panel.querySelectorAll('.tb-practice-option').forEach(btn=>{const active=btn.dataset.mode==='daily';btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));}); panel.querySelector('#tbContentHint').textContent=hints.daily; return; }
      state.contentMode = mode;
      state.timeLimit = mode === 'time' ? 60 : 0;
      syncPassageChoices(mode);
      panel.querySelectorAll('.tb-practice-option').forEach(btn=>{
        const active = btn.dataset.mode === mode; btn.classList.toggle('active',active); btn.setAttribute('aria-pressed',String(active));
      });
      panel.querySelector('#tbContentHint').textContent = hints[mode] || 'Choose a focused typing exercise.';
      document.querySelectorAll('#timeGroup .mode-pill').forEach(btn=>{const active=Number(btn.dataset.time)===state.timeLimit;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));});
      const more=document.getElementById('moreTimeSelect'); if(more) more.value='';
      resetGame();
      const label=document.getElementById('hudTimerLabel'); if(label) label.textContent=mode==='time'?'Time Left':'Elapsed';
      focusInput();
    }
    Object.entries(sections).forEach(([key,items])=>{
      const section=panel.querySelector(`[data-section="${key}"] .tb-practice-options`);
      items.forEach(([mode,label])=>{
        const btn=document.createElement('button'); btn.type='button'; btn.className='tb-practice-option'; btn.dataset.mode=mode; btn.textContent=label;
        btn.setAttribute('aria-pressed','false'); btn.addEventListener('click',()=>chooseMode(mode)); section.appendChild(btn);
      });
    });
    panel.querySelectorAll('.tb-practice-section-title').forEach(btn=>btn.addEventListener('click',()=>{
      const section=btn.closest('.tb-practice-section'); const options=section.querySelector('.tb-practice-options');
      const open=btn.getAttribute('aria-expanded')==='true'; btn.setAttribute('aria-expanded',String(!open)); options.hidden=open; btn.querySelector('b').textContent=open?'+':'−';
    }));
    passageSelect.addEventListener('change',()=>{state.selectedPassageIndex=Number(passageSelect.value)||0;resetGame();focusInput();});
    const initial = state.contentMode || 'time'; syncPassageChoices(initial); panel.querySelector('#tbContentHint').textContent=hints[initial] || hints.time;
    const active=panel.querySelector(`[data-mode="${initial}"]`); if(active){active.classList.add('active');active.setAttribute('aria-pressed','true');}
  }

  function installResultInsights() {
    const modal = document.getElementById('resultsModal');
    if (!modal || document.getElementById('tbResultInsights')) return;
    const actions = modal.querySelector('.result-actions');
    const panel = document.createElement('section');
    panel.id = 'tbResultInsights'; panel.className = 'tb-result-insights';
    panel.innerHTML = `<h3>Session analysis</h3><div id="tbResultBreakdown"></div><div id="tbResultWpm" class="tb-result-wpm"></div><div class="tb-result-actions-extra"><button type="button" class="secondary-btn" id="tbRetryPassage">Retry same passage</button><button type="button" class="secondary-btn" id="tbCertificateBtn">Create certificate</button></div>`;
    actions.before(panel);
    document.getElementById('tbRetryPassage').addEventListener('click',()=>{ hideModal(modal); resetGame(); focusInput(); });
    document.getElementById('tbCertificateBtn').addEventListener('click',downloadCertificate);
  }

  function renderResultInsights(snapshot) {
    installResultInsights();
    const panel = document.getElementById('tbResultInsights'); if (!panel) return;
    const breakdown = panel.querySelector('#tbResultBreakdown');
    breakdown.innerHTML = `<div><span>Gross WPM</span><strong>${snapshot.rawWpm}</strong></div><div><span>Net WPM</span><strong>${snapshot.wpm}</strong></div><div><span>Correct characters</span><strong>${snapshot.correct}</strong></div><div><span>Incorrect characters</span><strong>${snapshot.incorrect}</strong></div><div><span>Total keystrokes</span><strong>${snapshot.total}</strong></div><div><span>Accuracy</span><strong>${snapshot.accuracy}%</strong></div>`;
    panel.querySelector('#tbResultWpm').innerHTML = snapshot.samples.length ? `<strong>WPM trend</strong><div>${snapshot.samples.map((v,i)=>`<span title="Sample ${i+1}: ${v} WPM" style="height:${Math.max(4,Math.min(100,v))}%"></span>`).join('')}</div>` : '<small>Speed samples will appear as you type.</small>';
  }

  function downloadCertificate() {
    const wpm = document.getElementById('finalWpm')?.textContent || '0';
    const accuracy = document.getElementById('finalAccuracy')?.textContent || '0';
    const mode = document.getElementById('resultModeMeta')?.textContent || 'Typing test';
    const date = new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>TypeBud Certificate</title><style>body{font-family:Arial,sans-serif;background:#f4f7fb;padding:40px;color:#172033}.cert{max-width:850px;margin:auto;background:white;border:8px double #58a6ff;padding:65px;text-align:center}.brand{font-size:18px;letter-spacing:5px;color:#3578bd}h1{font-size:42px;margin:35px 0 10px}.name{font-size:30px;font-weight:bold;margin:30px}.stats{font-size:22px;line-height:2}.foot{margin-top:50px;color:#667085}</style></head><body><main class="cert"><div class="brand">TYPEBUD</div><h1>Certificate of Achievement</h1><p>This certifies successful completion of a typing practice session.</p><div class="name">Typing Achievement</div><div class="stats">${wpm} WPM · ${accuracy}% Accuracy<br>${mode}</div><p class="foot">Issued ${date} · Practice. Improve. Type Faster.</p></main></body></html>`;
    const blob = new Blob([html],{type:'text/html'}); const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='TypeBud-Certificate.html'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  function installAccessibilityAndPrivacyTools() {
    if (document.getElementById('tbDataTools')) return;
    const footer = document.querySelector('footer') || document.querySelector('.app-footer');
    if (!footer) return;
    const box=document.createElement('div'); box.id='tbDataTools'; box.className='tb-data-tools';
    box.innerHTML='<button type="button" id="tbClearHistory">Clear typing history</button><span>All progress is stored locally in this browser.</span>';
    footer.prepend(box);
    box.querySelector('#tbClearHistory').addEventListener('click',()=>{if(confirm('Clear all saved TypeBud typing records and progress from this browser? This cannot be undone.')){Object.keys(localStorage).filter(k=>k.startsWith('typebud_')).forEach(k=>localStorage.removeItem(k));location.reload();}});
  }

  // Hook dashboard rendering into the existing records modal and refresh it after each test.
  const originalInitForHub = initApp;
  initApp = function () { originalInitForHub(); installProgressHub(); installContentModes(); syncContentModeVisibility(); installResultInsights(); installAccessibilityAndPrivacyTools(); };
  const originalFinishForHub = finishTest;
  finishTest = function () {
    const snapshot = { rawWpm: state.startTime ? Math.round((state.totalKeystrokes/5)/Math.max(1/60,((Date.now()-state.startTime-state.pausedDuration)/60000))) : 0, wpm: state.startTime ? Math.round((state.correctKeystrokes/5)/Math.max(1/60,((Date.now()-state.startTime-state.pausedDuration)/60000))) : 0, correct: state.correctKeystrokes, incorrect: state.incorrectKeystrokes, total: state.totalKeystrokes, accuracy: calculateAccuracy(), samples: [...state.wpmSamples] };
    originalFinishForHub();
    if (state.contentMode === 'daily') {
      const dailyKey = 'typebud_daily_test_' + getLocalDateKey();
      if (!localStorage.getItem(dailyKey)) localStorage.setItem(dailyKey, JSON.stringify({date:getLocalDateKey(),wpm:snapshot.wpm,rawWpm:snapshot.rawWpm,accuracy:snapshot.accuracy,completedAt:new Date().toISOString()}));
    }
    renderProgressHub(); if (state.difficulty !== 'beginner') renderResultInsights(snapshot);
    const active = JSON.parse(localStorage.getItem('typebud_active_challenge_v1') || 'null');
    if (active && active.date === new Date().toISOString().slice(0,10)) { const h=getSavedRecords().history||[]; const today=h.filter(x=>new Date(x.timestamp||0).toISOString().slice(0,10)===active.date); const challenge=getDailyChallenge(); const success=(challenge.title==='Accuracy first' && snapshot.accuracy>=95)||(challenge.title==='Steady practice'&&today.length>=2)||(challenge.title==='Speed checkpoint'&&snapshot.wpm>=30)||(challenge.title==='Clean typing'&&snapshot.incorrect<=5)||(challenge.title==='Build your rhythm'); if(success)localStorage.setItem('typebud_challenge_done_'+active.date,'1'); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
