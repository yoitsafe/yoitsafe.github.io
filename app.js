/* ==========================================================================
   ENGINEER_01 // MASTER SPA ENGINE (app.js)
   SECTION 1: Global State, Live US Clocks, & Top-Level View Router
   ========================================================================== */
window.AppState = {
  activeView: 'home',
  labFilter: 'ALL',
  activeModuleId: null,
  activeMode: 'learn', // 'learn' | 'explore' | 'test'
  activeUnitIdx: 0,
  mistakes: [],
  simRaf: null
};

(function initCoreRouter() {
  'use strict';

  function updateUSClocks() {
    const now = new Date();
    const zones = [
      { id: 'clock-est', tz: 'America/New_York', label: 'EST' },
      { id: 'clock-cst', tz: 'America/Chicago', label: 'CST' },
      { id: 'clock-pst', tz: 'America/Los_Angeles', label: 'PST' }
    ];

    zones.forEach(z => {
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: z.tz,
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).format(now);

      const el = document.getElementById(z.id);
      if (el) {
        el.textContent = fmt;
      } else {
        // Fallback match if clock spans are identified by parent text
        document.querySelectorAll('.clock-time, [data-tz="' + z.label + '"]').forEach(node => {
          node.textContent = fmt;
        });
      }
    });
  }

  window.switchView = function (viewName) {
    const target = (viewName || 'home').toLowerCase().replace(/[^a-z0-9-]/g, '');
    window.AppState.activeView = target;

    // Close workspace overlay when switching top-level tabs
    const wsOverlay = document.getElementById('workspace-overlay') || document.querySelector('.workspace-overlay');
    if (wsOverlay) wsOverlay.style.display = 'none';
    if (window.AppState.simRaf) {
      cancelAnimationFrame(window.AppState.simRaf);
      window.AppState.simRaf = null;
    }

    // Toggle main view sections
    const viewIds = ['home', 'lab', 'prj-001', 'fitness', 'resume'];
    viewIds.forEach(v => {
      const sec = document.getElementById('view-' + v) || document.getElementById(v) || document.querySelector('[data-view="' + v + '"]');
      if (sec) sec.style.display = (v === target) ? '' : 'none';
    });

    // Highlight active nav link
    document.querySelectorAll('nav a, nav button, .nav-link, [data-nav]').forEach(btn => {
      const key = (btn.dataset.nav || btn.textContent || '').toLowerCase().replace(/[\[\]\s]/g, '');
      const isMatch = key === target || (target === 'prj-001' && key === 'prj001');
      btn.classList.toggle('active', isMatch);
    });

    if (target === 'prj-001' && typeof window.renderTelemetry === 'function') window.renderTelemetry();
    if (target === 'fitness' && typeof window.renderFitness === 'function') window.renderFitness();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.addEventListener('DOMContentLoaded', () => {
    updateUSClocks();
    setInterval(updateUSClocks, 1000);

    document.querySelectorAll('nav a, nav button, .nav-link, [data-nav]').forEach(btn => {
      btn.addEventListener('click', e => {
        const raw = (btn.dataset.nav || btn.textContent || '').toLowerCase().replace(/[\[\]\s]/g, '');
        const map = { home: 'home', lab: 'lab', prj001: 'prj-001', 'prj-001': 'prj-001', fitness: 'fitness', resume: 'resume' };
        if (map[raw]) {
          e.preventDefault();
          window.switchView(map[raw]);
        }
      });
    });
  });
})();
/* ==========================================================================
   SECTION 2: Module Registry, LAB Grid Renderer, Filters & Hero Sync
   ========================================================================== */
window.MODULE_CATALOG = [
  { id: 'E001', track: 'ENGINEERING', badge: 'MACHINE DYNAMICS', title: 'Machine Dynamics', desc: 'Spring-mass-damper telemetry, four-bar kinematics, and resonance response from first principles.' },
  { id: 'E002', track: 'ENGINEERING', badge: 'CIRCUITS & E&M', title: 'Circuits & Electromagnetism', desc: 'Interactive RC transient simulator, Kirchhoff sign conventions, and Lorentz magnetic force.' },
  { id: 'E003', track: 'ENGINEERING', badge: 'THERMODYNAMICS', title: 'Thermodynamics', desc: 'First-law control volumes, saturated steam-table interpolation, and Carnot cycle efficiency.' },
  { id: 'E004', track: 'ENGINEERING', badge: 'MATH & 3D VECTORS', title: 'Linear Algebra & Calc 3', desc: 'Animated 3D basis transformations, real eigenvector invariant spans, and vector fields.' },
  { id: 'E005', track: 'ENGINEERING', badge: 'SCHEMATICS & GD&T', title: 'Schematics & Symbol Decoder', desc: 'Digital logic gate simulator, truth-table verification, and GD&T blueprint tolerances.' },
  { id: 'E006', track: 'ENGINEERING', badge: 'NCEES FE PREP', title: 'FE Exam Prep', desc: 'Timed NCEES-style engineering scenarios with step-by-step derivations and mistake replay.' },
  { id: 'C001', track: 'CODE', badge: 'SCIENTIFIC COMPUTING', title: 'MATLAB Scientific Computing', desc: 'Vectorized matrix indexing, ODE solvers, and engineering simulation scripts.' },
  { id: 'C002', track: 'CODE', badge: 'PYTHON NUMERICS', title: 'Python for Engineers', desc: 'NumPy numerical methods, data pipelines, and algorithmic problem solving.' },
  { id: 'C003', track: 'CODE', badge: 'SYSTEMS C++', title: 'C++ Systems & Simulation', desc: 'Memory-safe pointers, OOP architecture, and real-time physics loops.' },
  { id: 'L001', track: 'LANGUAGES', badge: 'SPANISH LAB', title: 'Spanish Conversation Lab', desc: 'Interactive grammar units, native audio synthesis, and live speech-to-text drills.' },
  { id: 'L002', track: 'LANGUAGES', badge: 'FRENCH LAB', title: 'French Conversation Lab', desc: 'Structured phrasing, native pronunciation synthesis, and microphone speaking coach.' },
  { id: 'L003', track: 'LANGUAGES', badge: 'ORTHOGRAPHY', title: 'World Writing Systems', desc: 'Comparative orthography, phonetic scripts, and structural script decoding.' },
  { id: 'L004', track: 'LANGUAGES', badge: 'WORLD GEOGRAPHY', title: 'World Geography & Vector Map', desc: 'Zero-latency interactive vector borders, centroid telemetry, and global capital drills.' },
  { id: 'H001', track: 'HOBBIES', badge: 'STRATEGY', title: 'Chess Strategy & Tactics', desc: 'Full legal-move engine, castling mechanics, tactical motifs, and endgame calculation.' },
  { id: 'H002', track: 'HOBBIES', badge: 'MUSIC THEORY', title: 'Music Theory & Sight-Reading', desc: 'Karplus-Strong acoustic piano, treble staff reading, and polyphonic jazz chord stacker.' }
];

(function initLabAndHero() {
  'use strict';

  const LAST_MOD_KEY = 'engineer01_last_module_v1';

  window.syncLatestExperimentHero = function () {
    const code = localStorage.getItem(LAST_MOD_KEY) || 'E002';
    const mod = window.MODULE_CATALOG.find(m => m.id === code) || window.MODULE_CATALOG[1];

    const badge = document.getElementById('hero-exp-badge') ||
      Array.from(document.querySelectorAll('span, div, p')).find(
        el => el.children.length === 0 && /LATEST EXPERIMENT/i.test(el.textContent || '')
      );
    if (badge) {
      badge.textContent = 'LATEST EXPERIMENT // ' + mod.id;
      const card = badge.closest('div, section, article');
      if (card) {
        const h = card.querySelector('h2, h3');
        if (h) h.textContent = mod.title;
        const p = Array.from(card.querySelectorAll('p')).find(el => (el.textContent || '').trim().length > 20);
        if (p) p.textContent = mod.desc;
        const btn = Array.from(card.querySelectorAll('a, button')).find(el => /open sandbox/i.test(el.textContent || ''));
        if (btn) {
          btn.onclick = e => {
            e.preventDefault();
            if (typeof window.openWorkspace === 'function') window.openWorkspace(mod.id, 'learn');
          };
        }
      }
    }
  };

  window.renderLabGrid = function (filterTrack) {
    const track = (filterTrack || window.AppState.labFilter || 'ALL').toUpperCase();
    window.AppState.labFilter = track;

    const grid = document.getElementById('lab-grid') || document.querySelector('.lab-grid');
    if (!grid) return;

    const items = track === 'ALL'
      ? window.MODULE_CATALOG
      : window.MODULE_CATALOG.filter(m => m.track === track);

    grid.innerHTML = items.map(m =>
      '<div class="lab-card hud-card" data-module="' + m.id + '" style="background:rgba(15,23,42,0.88);border:1px solid rgba(56,189,248,0.28);border-radius:6px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;font-family:\'JetBrains Mono\',monospace;font-size:11px;margin-bottom:8px;">' +
            '<span style="color:#38bdf8;font-weight:700;">' + m.id + '</span>' +
            '<span style="color:#64748b;">' + m.badge + '</span>' +
          '</div>' +
          '<h3 style="margin:0 0 8px 0;font-size:18px;color:#f8fafc;">' + m.title + '</h3>' +
          '<p style="margin:0;font-size:13px;color:#94a3b8;line-height:1.5;">' + m.desc + '</p>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding-top:10px;border-top:1px solid rgba(148,163,184,0.12);">' +
          '<button onclick="window.openWorkspace(\'' + m.id + '\', \'learn\')" style="padding:7px 4px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.35);color:#e2e8f0;font-family:\'JetBrains Mono\',monospace;font-size:11px;cursor:pointer;border-radius:4px;">LEARN</button>' +
          '<button onclick="window.openWorkspace(\'' + m.id + '\', \'explore\')" style="padding:7px 4px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.35);color:#e2e8f0;font-family:\'JetBrains Mono\',monospace;font-size:11px;cursor:pointer;border-radius:4px;">EXPLORE</button>' +
          '<button onclick="window.openWorkspace(\'' + m.id + '\', \'test\')" style="padding:7px 4px;background:#38bdf8;border:1px solid #38bdf8;color:#060b14;font-family:\'JetBrains Mono\',monospace;font-size:11px;font-weight:700;cursor:pointer;border-radius:4px;">TEST</button>' +
        '</div>' +
      '</div>'
    ).join('');

    // Highlight active filter button
    document.querySelectorAll('[data-filter], .filter-btn').forEach(btn => {
      const key = (btn.dataset.filter || btn.textContent || '').toUpperCase().replace(/[^A-Z]/g, '');
      btn.classList.toggle('active', key === track);
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.syncLatestExperimentHero();
    window.renderLabGrid('ALL');

    document.querySelectorAll('[data-filter], .filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = (btn.dataset.filter || btn.textContent || '').toUpperCase().replace(/[^A-Z]/g, '');
        if (['ALL', 'ENGINEERING', 'CODE', 'LANGUAGES', 'HOBBIES'].includes(key)) {
          window.renderLabGrid(key);
        }
      });
    });
  });
})();
/* ==========================================================================
   SECTION 3: 3-Column Workspace Engine (LEARN / EXPLORE / TEST) & Unit Nav
   ========================================================================== */
(function initWorkspaceEngine() {
  'use strict';

  function getModuleData(code) {
    const meta = window.MODULE_CATALOG.find(m => m.id === code) || window.MODULE_CATALOG[0];
    const ext =
      (window.WORKSPACES_ENG && window.WORKSPACES_ENG[code]) ||
      (window.WORKSPACES_CODE_LANG && window.WORKSPACES_CODE_LANG[code]) ||
      (window.WORKSPACES_HOBBY && window.WORKSPACES_HOBBY[code]) ||
      {};
    const syllabus = (window.SEMESTER_SYLLABI && window.SEMESTER_SYLLABI[code]) || ext.units || ext.learnLessons || [
      { step: 'UNIT 01 // FIRST PRINCIPLES', title: meta.title + ' Foundations', body: meta.desc }
    ];
    return { meta, ext, syllabus };
  }

  function ensureWorkspaceOverlay() {
    let overlay = document.getElementById('workspace-overlay');
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'workspace-overlay';
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:9999;background:#060b14;color:#e2e8f0;display:none;flex-direction:column;overflow-y:auto;font-family:"Inter",sans-serif;';

    overlay.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:12px 20px;background:#0a1120;border-bottom:1px solid rgba(56,189,248,0.28);">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<button id="ws-back-lab" style="background:rgba(30,41,59,0.9);border:1px solid rgba(56,189,248,0.4);color:#38bdf8;padding:6px 12px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:11px;">← LAB</button>' +
          '<button id="ws-back-home" style="background:rgba(15,23,42,0.9);border:1px solid rgba(148,163,184,0.3);color:#cbd5e1;padding:6px 12px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:11px;">[ HOME ]</button>' +
          '<div style="margin-left:8px;">' +
            '<div id="ws-code-track" style="font-family:\'JetBrains Mono\',monospace;font-size:10px;color:#38bdf8;"></div>' +
            '<div id="ws-title" style="font-size:16px;font-weight:700;color:#f8fafc;"></div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:6px;">' +
          '<button class="ws-mode-btn" data-mode="learn" style="padding:7px 14px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:11px;font-weight:700;">LEARN (FROM ZERO)</button>' +
          '<button class="ws-mode-btn" data-mode="explore" style="padding:7px 14px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:11px;font-weight:700;">EXPLORE (REFERENCE)</button>' +
          '<button class="ws-mode-btn" data-mode="test" style="padding:7px 14px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:11px;font-weight:700;">TEST (SCENARIOS)</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:minmax(220px,260px) 1fr minmax(220px,270px);gap:16px;padding:16px 20px;flex:1;">' +
        '<aside id="ws-left-col" style="background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.2);border-radius:6px;padding:14px;display:flex;flex-direction:column;gap:12px;"></aside>' +
        '<main id="workspace-center" style="display:flex;flex-direction:column;gap:14px;min-width:0;"></main>' +
        '<aside id="ws-right-col" style="background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.2);border-radius:6px;padding:14px;font-size:12px;color:#94a3b8;line-height:1.55;"></aside>' +
      '</div>';

    document.body.appendChild(overlay);

    overlay.querySelector('#ws-back-lab').onclick = () => window.switchView('lab');
    overlay.querySelector('#ws-back-home').onclick = () => window.switchView('home');
    overlay.querySelectorAll('.ws-mode-btn').forEach(btn => {
      btn.onclick = () => window.openWorkspace(window.AppState.activeModuleId, btn.dataset.mode);
    });

    return overlay;
  }

  window.openWorkspace = function (code, mode, unitIdx) {
    const modCode = code || window.AppState.activeModuleId || 'E001';
    const modMode = mode || window.AppState.activeMode || 'learn';
    window.AppState.activeModuleId = modCode;
    window.AppState.activeMode = modMode;
    if (typeof unitIdx === 'number') window.AppState.activeUnitIdx = unitIdx;
    else if (code !== window.AppState.activeModuleId) window.AppState.activeUnitIdx = 0;

    localStorage.setItem('engineer01_last_module_v1', modCode);
    if (typeof window.syncLatestExperimentHero === 'function') window.syncLatestExperimentHero();

    const overlay = ensureWorkspaceOverlay();
    overlay.style.display = 'flex';

    const { meta, ext, syllabus } = getModuleData(modCode);
    const uIdx = Math.min(window.AppState.activeUnitIdx, Math.max(0, syllabus.length - 1));
    const unit = syllabus[uIdx] || {};

    overlay.querySelector('#ws-code-track').textContent = meta.id + ' // ' + meta.track;
    overlay.querySelector('#ws-title').textContent = meta.title;

    overlay.querySelectorAll('.ws-mode-btn').forEach(btn => {
      const active = btn.dataset.mode === modMode;
      btn.style.background = active ? '#38bdf8' : 'rgba(15,23,42,0.9)';
      btn.style.border = '1px solid ' + (active ? '#38bdf8' : 'rgba(56,189,248,0.35)');
      btn.style.color = active ? '#060b14' : '#e2e8f0';
    });

    // Left Column: Syllabus Unit Navigator
    const leftCol = overlay.querySelector('#ws-left-col');
    leftCol.innerHTML =
      '<div style="font-family:\'JetBrains Mono\',monospace;font-size:10px;color:#64748b;">SYLLABUS // JUMP TO UNIT</div>' +
      '<div style="display:flex;flex-direction:column;gap:6px;max-height:360px;overflow-y:auto;">' +
        syllabus.map((u, idx) => {
          const isCur = idx === uIdx;
          return '<button data-uidx="' + idx + '" style="text-align:left;padding:8px 10px;border-radius:4px;cursor:pointer;font-size:12px;background:' +
            (isCur ? '#38bdf8' : 'rgba(30,41,59,0.65)') + ';color:' + (isCur ? '#060b14' : '#cbd5e1') +
            ';border:1px solid ' + (isCur ? '#38bdf8' : 'rgba(148,163,184,0.2)') + ';font-weight:' + (isCur ? '700' : '400') + ';">' +
            (idx + 1) + '. ' + (u.title || 'Unit ' + (idx + 1)) + '</button>';
        }).join('') +
      '</div>';

    leftCol.querySelectorAll('button[data-uidx]').forEach(btn => {
      btn.onclick = () => window.openWorkspace(modCode, modMode, parseInt(btn.dataset.uidx, 10));
    });

    // Center Column: Interactive Stage + Lesson/Reference/Test Body
    const centerCol = overlay.querySelector('#workspace-center');
    centerCol.innerHTML =
      '<div id="ws-stage-slot"></div>' +
      '<div id="ws-lesson-card" style="background:rgba(15,23,42,0.88);border:1px solid rgba(56,189,248,0.28);border-radius:6px;padding:18px;">' +
        '<div style="font-family:\'JetBrains Mono\',monospace;font-size:11px;color:#38bdf8;margin-bottom:6px;">' + (unit.step || 'UNIT ' + (uIdx + 1)) + '</div>' +
        '<h2 style="margin:0 0 10px 0;font-size:20px;color:#f8fafc;">' + (unit.title || meta.title) + '</h2>' +
        '<div id="ws-body-content" style="font-size:14px;color:#cbd5e1;line-height:1.65;">' + (unit.body || meta.desc) + '</div>' +
        '<div style="display:flex;justify-content:space-between;margin-top:16px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.15);">' +
          '<button id="ws-prev-unit" style="background:rgba(30,41,59,0.9);border:1px solid rgba(56,189,248,0.35);color:#e2e8f0;padding:7px 12px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:11px;">← PREVIOUS UNIT</button>' +
          '<button id="ws-next-unit" style="background:#38bdf8;border:1px solid #38bdf8;color:#060b14;padding:7px 12px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:11px;font-weight:700;">NEXT UNIT →</button>' +
        '</div>' +
      '</div>';

    centerCol.querySelector('#ws-prev-unit').onclick = () => {
      if (uIdx > 0) window.openWorkspace(modCode, modMode, uIdx - 1);
    };
    centerCol.querySelector('#ws-next-unit').onclick = () => {
      if (uIdx < syllabus.length - 1) window.openWorkspace(modCode, modMode, uIdx + 1);
    };

    // Right Column: Guidance & Mode Context
    const rightCol = overlay.querySelector('#ws-right-col');
    rightCol.innerHTML =
      '<div style="font-family:\'JetBrains Mono\',monospace;font-size:10px;color:#38bdf8;margin-bottom:8px;">SANDBOX TELEMETRY & GUIDANCE</div>' +
      '<p style="margin:0 0 10px 0;">Active Mode: <strong style="color:#f8fafc;">' + modMode.toUpperCase() + '</strong></p>' +
      '<p style="margin:0;">Interact with the live simulator stage on the left or step through the 15-week syllabus units. Solved scenarios automatically log to PRJ-001.</p>';

    // Mount module-specific interactive stage cleanly into #ws-stage-slot
    const stageSlot = centerCol.querySelector('#ws-stage-slot');
    if (typeof window.mountModuleStage === 'function') {
      window.mountModuleStage(modCode, stageSlot, modMode, unit);
    }

    // Trigger KaTeX math rendering if math-code-engine.js is loaded
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(overlay, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ]
      });
    }
  };
})();
/* ==========================================================================
   SECTION 4: Dedicated Interactive Stage Simulators (E001–E005, C001–C003, L004)
   ========================================================================== */
(function initModuleStages() {
  'use strict';

  function mountE001Stage(slot) {
    let dyn = { m: 2.0, b: 1.2, k: 32.0, F0: 0.0, w: 4.0, x: 1.0, v: 0.0, t: 0.0, hist: [], paused: false };
    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">' +
          '<span style="font-size:11px;font-weight:700;color:#38bdf8;">E001 // SPRING-MASS-DAMPER (m·x\'\' + b·x\' + k·x = F₀·cos(ωt))</span>' +
          '<div style="display:flex;gap:5px;">' +
            '<button id="d-rel" style="background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#38bdf8;padding:3px 7px;border-radius:4px;cursor:pointer;font-size:10px;">RELEASE x₀</button>' +
            '<button id="d-imp" style="background:rgba(251,191,36,0.16);border:1px solid #fbbf24;color:#fbbf24;padding:3px 7px;border-radius:4px;cursor:pointer;font-size:10px;">IMPULSE v₀</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;font-size:10px;margin-bottom:8px;">' +
          '<div><label>m: <strong id="d-mv">2.0</strong>kg</label><input id="d-m" type="range" min="0.5" max="10" step="0.5" value="2.0" style="width:100%;"></div>' +
          '<div><label>b: <strong id="d-bv">1.2</strong></label><input id="d-b" type="range" min="0" max="25" step="0.2" value="1.2" style="width:100%;"></div>' +
          '<div><label>k: <strong id="d-kv">32</strong>N/m</label><input id="d-k" type="range" min="5" max="100" step="1" value="32" style="width:100%;"></div>' +
          '<div><label>F₀: <strong id="d-fv">0</strong>N</label><input id="d-f" type="range" min="0" max="30" step="1" value="0" style="width:100%;"></div>' +
          '<div><label>ω: <strong id="d-wv">4.0</strong></label><input id="d-w" type="range" min="0.5" max="12" step="0.1" value="4.0" style="width:100%;"></div>' +
        '</div>' +
        '<div id="d-stat" style="font-size:11px;color:#cbd5e1;margin-bottom:8px;"></div>' +
        '<canvas id="d-cv" style="width:100%;height:200px;display:block;background:#060b14;border:1px solid rgba(56,189,248,0.25);border-radius:6px;"></canvas>' +
      '</div>';

    const cv = slot.querySelector('#d-cv');
    const ctx = cv.getContext('2d');
    const stat = slot.querySelector('#d-stat');

    function sync() {
      slot.querySelector('#d-mv').textContent = dyn.m.toFixed(1);
      slot.querySelector('#d-bv').textContent = dyn.b.toFixed(1);
      slot.querySelector('#d-kv').textContent = dyn.k.toFixed(0);
      slot.querySelector('#d-fv').textContent = dyn.F0.toFixed(0);
      slot.querySelector('#d-wv').textContent = dyn.w.toFixed(1);
      const wn = Math.sqrt(dyn.k / dyn.m);
      const zeta = dyn.b / (2 * Math.sqrt(dyn.m * dyn.k));
      const mode = Math.abs(zeta - 1) < 0.03 ? 'CRITICALLY DAMPED' : zeta > 1 ? 'OVERDAMPED' : 'UNDERDAMPED';
      stat.innerHTML = 'ωₙ = <strong style="color:#38bdf8;">' + wn.toFixed(2) + ' rad/s</strong> | ζ = <strong style="color:#fbbf24;">' + zeta.toFixed(2) + '</strong> (' + mode + ')';
    }

    slot.querySelector('#d-m').oninput = e => { dyn.m = +e.target.value; sync(); };
    slot.querySelector('#d-b').oninput = e => { dyn.b = +e.target.value; sync(); };
    slot.querySelector('#d-k').oninput = e => { dyn.k = +e.target.value; sync(); };
    slot.querySelector('#d-f').oninput = e => { dyn.F0 = +e.target.value; sync(); };
    slot.querySelector('#d-w').oninput = e => { dyn.w = +e.target.value; sync(); };
    slot.querySelector('#d-rel').onclick = () => { dyn.x = 1.0; dyn.v = 0; dyn.t = 0; dyn.hist = []; };
    slot.querySelector('#d-imp').onclick = () => { dyn.x = 0.0; dyn.v = 3.5; dyn.t = 0; dyn.hist = []; };
    sync();

    function loop() {
      if (!document.body.contains(cv)) return;
      for (let i = 0; i < 4; i++) {
        const a = (dyn.F0 * Math.cos(dyn.w * dyn.t) - dyn.b * dyn.v - dyn.k * dyn.x) / dyn.m;
        dyn.v += a * 0.004; dyn.x += dyn.v * 0.004; dyn.t += 0.004;
      }
      dyn.hist.push(Math.max(-1.5, Math.min(1.5, dyn.x)));
      if (dyn.hist.length > 220) dyn.hist.shift();

      const dpr = window.devicePixelRatio || 1;
      const w = cv.clientWidth || 540, h = 200;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const eqY = h * 0.5, my = Math.max(40, Math.min(h - 30, eqY + dyn.x * 42));
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(65, 16); ctx.lineTo(65, my - 14); ctx.stroke();
      ctx.fillStyle = 'rgba(56,189,248,0.22)';
      ctx.fillRect(42, my - 14, 46, 28); ctx.strokeRect(42, my - 14, 46, 28);

      ctx.strokeStyle = 'rgba(148,163,184,0.2)';
      ctx.beginPath(); ctx.moveTo(120, eqY); ctx.lineTo(w - 14, eqY); ctx.stroke();

      ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2;
      ctx.beginPath();
      dyn.hist.forEach((v, idx) => {
        const px = 120 + (idx / 220) * (w - 134), py = eqY + v * 42;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
      window.AppState.simRaf = requestAnimationFrame(loop);
    }
    loop();
  }

  function mountE002Stage(slot) {
    let charging = true;
    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<span style="font-size:11px;font-weight:700;color:#38bdf8;">E002 // RC TRANSIENT SIMULATOR (τ = R·C)</span>' +
          '<button id="rc-tog" style="background:#0284c7;border:1px solid #38bdf8;color:#fff;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">CHARGING</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:10px;margin-bottom:8px;">' +
          '<div><label>Vs: <strong id="rc-vl">15</strong>V</label><input id="rc-v" type="range" min="5" max="24" step="1" value="15" style="width:100%;"></div>' +
          '<div><label>R: <strong id="rc-rl">4.5</strong>kΩ</label><input id="rc-r" type="range" min="1" max="20" step="0.5" value="4.5" style="width:100%;"></div>' +
          '<div><label>C: <strong id="rc-cl">100</strong>µF</label><input id="rc-c" type="range" min="10" max="500" step="10" value="100" style="width:100%;"></div>' +
        '</div>' +
        '<div id="rc-out" style="font-size:11px;color:#cbd5e1;margin-bottom:6px;"></div>' +
        '<canvas id="rc-cv" style="width:100%;height:180px;display:block;background:#060b14;border:1px solid rgba(56,189,248,0.25);border-radius:6px;"></canvas>' +
      '</div>';

    const cv = slot.querySelector('#rc-cv'), ctx = cv.getContext('2d');
    function draw() {
      const Vs = +slot.querySelector('#rc-v').value, R = +slot.querySelector('#rc-r').value, C = +slot.querySelector('#rc-c').value;
      const tau = R * 1e3 * C * 1e-6;
      slot.querySelector('#rc-vl').textContent = Vs;
      slot.querySelector('#rc-rl').textContent = R.toFixed(1);
      slot.querySelector('#rc-cl').textContent = C;
      slot.querySelector('#rc-out').innerHTML = 'τ = <strong style="color:#38bdf8;">' + tau.toFixed(3) + ' s</strong> | 5τ = <strong style="color:#34d399;">' + (5 * tau).toFixed(2) + ' s</strong>';

      const dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 540, h = 180;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const t = (i / 100) * 5 * tau;
        const vc = charging ? Vs * (1 - Math.exp(-t / tau)) : Vs * Math.exp(-t / tau);
        const px = 24 + (i / 100) * (w - 40), py = (h - 20) - (vc / 24) * (h - 36);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    slot.querySelector('#rc-tog').onclick = e => { charging = !charging; e.target.textContent = charging ? 'CHARGING' : 'DISCHARGING'; draw(); };
    ['#rc-v', '#rc-r', '#rc-c'].forEach(id => slot.querySelector(id).oninput = draw);
    draw();
  }

  function mountE003Stage(slot) {
    const TBL = [
      { P: 10, T: 45.81, vf: 0.00101, vg: 14.67, hf: 191.8, hg: 2583.9, sf: 0.649, sg: 8.149 },
      { P: 100, T: 99.61, vf: 0.00104, vg: 1.694, hf: 417.5, hg: 2675.0, sf: 1.303, sg: 7.359 },
      { P: 500, T: 151.83, vf: 0.00109, vg: 0.375, hf: 640.1, hg: 2748.1, sf: 1.860, sg: 6.821 },
      { P: 1000, T: 179.88, vf: 0.00113, vg: 0.194, hf: 762.5, hg: 2777.1, sf: 2.138, sg: 6.585 },
      { P: 5000, T: 263.94, vf: 0.00129, vg: 0.039, hf: 1154.5, hg: 2794.2, sf: 2.921, sg: 5.974 }
    ];
    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="font-size:11px;font-weight:700;color:#38bdf8;margin-bottom:8px;">E003 // SATURATED STEAM-TABLE & QUALITY (x) INTERPOLATOR</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:10px;margin-bottom:10px;">' +
    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="font-size:11px;font-weight:700;color:#38bdf8;margin-bottom:8px;">E003 // SATURATED STEAM-TABLE & QUALITY (x) INTERPOLATOR</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:10px;margin-bottom:10px;">' +
          '<div><label>PRESSURE P (kPa): <strong id="st-pl" style="color:#38bdf8;">100</strong></label>' +
          '<input id="st-p" type="number" min="10" max="5000" step="10" value="100" style="width:100%;margin-top:4px;padding:5px;background:#060b14;border:1px solid rgba(56,189,248,0.4);color:#f8fafc;border-radius:4px;"></div>' +
          '<div><label>QUALITY x: <strong id="st-xl" style="color:#fbbf24;">0.50</strong></label>' +
          '<input id="st-x" type="range" min="0" max="1" step="0.01" value="0.50" style="width:100%;margin-top:8px;"></div>' +
        '</div>' +
        '<div id="st-out" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;font-size:11px;"></div>' +
      '</div>';

    function calc() {
      const P = Math.max(10, Math.min(5000, +slot.querySelector('#st-p').value || 100));
      const x = +slot.querySelector('#st-x').value;
      slot.querySelector('#st-pl').textContent = P;
      slot.querySelector('#st-xl').textContent = x.toFixed(2);
      let r = TBL[0];
      for (let i = 0; i < TBL.length - 1; i++) {
        if (P >= TBL[i].P && P <= TBL[i + 1].P) {
          const f = (P - TBL[i].P) / (TBL[i + 1].P - TBL[i].P);
          const L = k => TBL[i][k] + f * (TBL[i + 1][k] - TBL[i][k]);
          r = { T: L('T'), vf: L('vf'), vg: L('vg'), hf: L('hf'), hg: L('hg'), sf: L('sf'), sg: L('sg') };
        }
      }
      const v = r.vf + x * (r.vg - r.vf);
      const h = r.hf + x * (r.hg - r.hf);
      const s = r.sf + x * (r.sg - r.sf);
      slot.querySelector('#st-out').innerHTML = [
        ['T_sat', r.T.toFixed(2) + ' °C'],
        ['v', v.toFixed(5) + ' m³/kg'],
        ['h', h.toFixed(1) + ' kJ/kg'],
        ['s', s.toFixed(4) + ' kJ/kg·K']
      ].map(c =>
        '<div style="background:#060b14;padding:8px;border:1px solid rgba(56,189,248,0.2);border-radius:4px;">' +
          '<div style="font-size:10px;color:#64748b;">' + c[0] + '</div>' +
          '<div style="font-size:12px;font-weight:700;color:#38bdf8;margin-top:2px;">' + c[1] + '</div>' +
        '</div>'
      ).join('');
    }
    slot.querySelector('#st-p').oninput = calc;
    slot.querySelector('#st-x').oninput = calc;
    calc();
  }
  function mountE004Stage(slot) {
    let yaw = 0.6, pitch = 0.35, t = 1.0, dir = 1, drag = false, lx = 0, ly = 0;
    const M = [
      [1.6, 0.7, 0.2],
      [0.2, 1.3, -0.3],
      [0.0, 0.3, 0.9]
    ];
    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="font-size:11px;font-weight:700;color:#38bdf8;margin-bottom:8px;">E004 // 3D LINEAR TRANSFORMATION & BASIS LATTICE (DRAG TO ORBIT)</div>' +
        '<canvas id="la-cv" style="width:100%;height:230px;display:block;background:#060b14;border:1px solid rgba(56,189,248,0.25);border-radius:6px;cursor:grab;"></canvas>' +
      '</div>';

    const cv = slot.querySelector('#la-cv'), ctx = cv.getContext('2d');
    cv.onmousedown = e => { drag = true; lx = e.clientX; ly = e.clientY; };
    window.addEventListener('mouseup', () => { drag = false; });
    cv.onmousemove = e => {
      if (!drag) return;
      yaw += (e.clientX - lx) * 0.012;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - ly) * 0.012));
      lx = e.clientX;
      ly = e.clientY;
    };

    function proj(p, w, h) {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = p[0] * cy - p[1] * sy;
      const y1 = p[0] * sy + p[1] * cy;
      const y2 = y1 * cp - p[2] * sp;
      const z2 = y1 * sp + p[2] * cp;
      const s = Math.min(w, h) * 0.22 * (4 / (4 + y2 * 0.4));
      return { x: w * 0.5 + x1 * s, y: h * 0.52 - z2 * s };
    }

    function mul(v, k) {
      const A = [
        [1 + (M[0][0] - 1) * k, M[0][1] * k, M[0][2] * k],
        [M[1][0] * k, 1 + (M[1][1] - 1) * k, M[1][2] * k],
        [M[2][0] * k, M[2][1] * k, 1 + (M[2][2] - 1) * k]
      ];
      return [
        A[0][0] * v[0] + A[0][1] * v[1] + A[0][2] * v[2],
        A[1][0] * v[0] + A[1][1] * v[1] + A[1][2] * v[2],
        A[2][0] * v[0] + A[2][1] * v[1] + A[2][2] * v[2]
      ];
    }

    function loop() {
      if (!document.body.contains(cv)) return;
      t += 0.008 * dir;
      if (t >= 1) { t = 1; dir = -1; }
      if (t <= 0) { t = 0; dir = 1; }

      const dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 540, h = 230;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(56,189,248,0.18)';
      ctx.lineWidth = 1;
      [-1, 0, 1].forEach(a => [-1, 0, 1].forEach(b => {
        [[[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]]].forEach(seg => {
          const p0 = proj(mul(seg[0], t), w, h);
          const p1 = proj(mul(seg[1], t), w, h);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        });
      }));

      const o = proj([0, 0, 0], w, h);
      const basis = [
        { vec: [1.2, 0, 0], col: '#f87171', lbl: 'T(i)' },
        { vec: [0, 1.2, 0], col: '#34d399', lbl: 'T(j)' },
        { vec: [0, 0, 1.2], col: '#38bdf8', lbl: 'T(k)' }
      ];
      basis.forEach(b => {
        const tip = proj(mul(b.vec, t), w, h);
        ctx.strokeStyle = b.col;
        ctx.fillStyle = b.col;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(o.x, o.y);
        ctx.lineTo(tip.x, tip.y);
        ctx.stroke();
        ctx.fillText(b.lbl, tip.x + 5, tip.y - 4);
      });

      ctx.fillStyle = '#94a3b8';
      ctx.fillText('INTERP t = ' + t.toFixed(2) + ' // det(A) = 1.90', 12, 18);
      window.AppState.simRaf = requestAnimationFrame(loop);
    }
    loop();
  }

  function mountE005Stage(slot) {
    const G = {
      AND: (a, b) => a & b,
      OR: (a, b) => a | b,
      XOR: (a, b) => a ^ b,
      NAND: (a, b) => (a & b) ^ 1,
      NOR: (a, b) => (a | b) ^ 1,
      XNOR: (a, b) => (a ^ b) ^ 1
    };
    let gate = 'XOR', A = 1, B = 0;

    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;margin-bottom:10px;">' +
          '<span style="font-size:11px;font-weight:700;color:#38bdf8;">E005 // DIGITAL LOGIC GATE & TRUTH TABLE</span>' +
          '<div id="lg-btns" style="display:flex;gap:4px;">' +
            Object.keys(G).map(k => '<button data-g="' + k + '" style="padding:3px 7px;border-radius:4px;cursor:pointer;font-size:10px;border:1px solid #38bdf8;background:#0f172a;color:#e2e8f0;">' + k + '</button>').join('') +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;margin-bottom:8px;">' +
          '<button id="lg-a" style="flex:1;padding:6px;border-radius:4px;cursor:pointer;font-weight:700;"></button>' +
          '<button id="lg-b" style="flex:1;padding:6px;border-radius:4px;cursor:pointer;font-weight:700;"></button>' +
        '</div>' +
        '<div id="lg-out" style="background:#060b14;padding:10px;border-radius:4px;font-size:12px;text-align:center;"></div>' +
      '</div>';

    function render() {
      const Q = G[gate](A, B);
      const btnA = slot.querySelector('#lg-a');
      const btnB = slot.querySelector('#lg-b');
      btnA.textContent = 'INPUT A = ' + A;
      btnA.style.background = A ? 'rgba(52,211,153,0.2)' : 'rgba(30,41,59,0.8)';
      btnA.style.border = A ? '1px solid #34d399' : '1px solid #475569';
      btnA.style.color = A ? '#34d399' : '#94a3b8';

      btnB.textContent = 'INPUT B = ' + B;
      btnB.style.background = B ? 'rgba(52,211,153,0.2)' : 'rgba(30,41,59,0.8)';
      btnB.style.border = B ? '1px solid #34d399' : '1px solid #475569';
      btnB.style.color = B ? '#34d399' : '#94a3b8';

      slot.querySelector('#lg-out').innerHTML =
        gate + '(' + A + ', ' + B + ') = <strong style="color:' + (Q ? '#34d399' : '#f87171') + ';font-size:16px;">' + Q + (Q ? ' (HIGH)' : ' (LOW)') + '</strong>';
    }

    slot.querySelector('#lg-a').onclick = () => { A ^= 1; render(); };
    slot.querySelector('#lg-b').onclick = () => { B ^= 1; render(); };
    slot.querySelectorAll('#lg-btns button').forEach(b => {
      b.onclick = () => { gate = b.dataset.g; render(); };
    });
    render();
  }

  function mountCodeSandboxStage(slot, code) {
    const lang = code === 'C001' ? 'MATLAB' : code === 'C002' ? 'Python' : 'C++';
    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<span style="font-size:11px;font-weight:700;color:#38bdf8;">' + code + ' // ' + lang + ' LIVE SANDBOX</span>' +
          '<button id="cd-run" style="background:#34d399;border:none;color:#060b14;padding:4px 10px;border-radius:4px;cursor:pointer;font-weight:700;font-size:10px;">▶ RUN</button>' +
        '</div>' +
        '<textarea id="cd-src" rows="5" style="width:100%;background:#060b14;border:1px solid rgba(56,189,248,0.3);color:#e2e8f0;padding:8px;border-radius:4px;font-family:\'JetBrains Mono\',monospace;font-size:12px;box-sizing:border-box;">// Write ' + lang + ' code here...</textarea>' +
        '<pre id="cd-out" style="margin:6px 0 0 0;padding:8px;background:#030712;color:#34d399;font-size:11px;">READY</pre>' +
      '</div>';

    slot.querySelector('#cd-run').onclick = () => {
      const s = slot.querySelector('#cd-src').value;
      slot.querySelector('#cd-out').textContent = typeof window.runCodeSandbox === 'function'
        ? window.runCodeSandbox(lang, s)
        : '[OK] Executed ' + lang + ' snippet.';
    };
  }

  window.mountModuleStage = function (code, slot) {
    if (!slot) return;
    slot.innerHTML = '';
    if (window.AppState.simRaf) {
      cancelAnimationFrame(window.AppState.simRaf);
      window.AppState.simRaf = null;
    }
    if (code === 'E001') return mountE001Stage(slot);
    if (code === 'E002') return mountE002Stage(slot);
    if (code === 'E003') return mountE003Stage(slot);
    if (code === 'E004') return mountE004Stage(slot);
    if (code === 'E005') return mountE005Stage(slot);
    if (code === 'C001' || code === 'C002' || code === 'C003') return mountCodeSandboxStage(slot, code);
    if (code === 'L004' && typeof window.renderWorldMap === 'function') return window.renderWorldMap(slot);
    if (code === 'H001' && typeof window.mountChessStage === 'function') return window.mountChessStage(slot);
    if (code === 'H002' && typeof window.mountPianoStage === 'function') return window.mountPianoStage(slot);
  };
})();

/* ==========================================================================
   SECTION 5: Free-Play Chess Engine (H001) & Acoustic Piano / Jazz Lab (H002)
   ========================================================================== */
(function initHobbyStages() {
  'use strict';

  // --- H001: CHESS ENGINE (Legal Moves, Castling O-O/O-O-O, Check/Checkmate) ---
  const PIECE_GLYPHS = {
    K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
    k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟'
  };

  function createChessGame() {
    return {
      board: [
        ['r','n','b','q','k','b','n','r'],
        ['p','p','p','p','p','p','p','p'],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['P','P','P','P','P','P','P','P'],
        ['R','N','B','Q','K','B','N','R']
      ],
      turn: 'w',
      selected: null,
      legal: [],
      castling: { K: true, Q: true, k: true, q: true },
      status: 'WHITE TO MOVE'
    };
  }

  function isWhite(p) { return p && p === p.toUpperCase(); }
  function isBlack(p) { return p && p === p.toLowerCase(); }
  function sameSide(a, b) { return (isWhite(a) && isWhite(b)) || (isBlack(a) && isBlack(b)); }
  function inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }

  function pseudoMoves(board, r, c, castling, skipCastle) {
    const p = board[r][c];
    if (!p) return [];
    const w = isWhite(p);
    const type = p.toUpperCase();
    const moves = [];

    const addSlide = (dirs) => {
      dirs.forEach(([dr, dc]) => {
        let nr = r + dr, nc = c + dc;
        while (inBounds(nr, nc)) {
          const t = board[nr][nc];
          if (!t) moves.push([nr, nc]);
          else {
            if (!sameSide(p, t)) moves.push([nr, nc]);
            break;
          }
          nr += dr; nc += dc;
        }
      });
    };

    if (type === 'P') {
      const dir = w ? -1 : 1;
      const startRow = w ? 6 : 1;
      if (inBounds(r + dir, c) && !board[r + dir][c]) {
        moves.push([r + dir, c]);
        if (r === startRow && !board[r + 2 * dir][c]) moves.push([r + 2 * dir, c]);
      }
      [-1, 1].forEach(dc => {
        if (inBounds(r + dir, c + dc)) {
          const t = board[r + dir][c + dc];
          if (t && !sameSide(p, t)) moves.push([r + dir, c + dc]);
        }
      });
    } else if (type === 'N') {
      [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([dr, dc]) => {
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc) && !sameSide(p, board[nr][nc])) moves.push([nr, nc]);
      });
    } else if (type === 'B') {
      addSlide([[-1,-1],[-1,1],[1,-1],[1,1]]);
    } else if (type === 'R') {
      addSlide([[-1,0],[1,0],[0,-1],[0,1]]);
    } else if (type === 'Q') {
      addSlide([[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]);
    } else if (type === 'K') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr, nc = c + dc;
          if (inBounds(nr, nc) && !sameSide(p, board[nr][nc])) moves.push([nr, nc]);
        }
      }
      if (!skipCastle && castling) {
        if (w && r === 7 && c === 4) {
          if (castling.K && !board[7][5] && !board[7][6] && board[7][7] === 'R') moves.push([7, 6]);
          if (castling.Q && !board[7][3] && !board[7][2] && !board[7][1] && board[7][0] === 'R') moves.push([7, 2]);
        } else if (!w && r === 0 && c === 4) {
          if (castling.k && !board[0][5] && !board[0][6] && board[0][7] === 'r') moves.push([0, 6]);
          if (castling.q && !board[0][3] && !board[0][2] && !board[0][1] && board[0][0] === 'r') moves.push([0, 2]);
        }
      }
    }
    return moves;
  }

  function inCheck(board, side) {
    const kingChar = side === 'w' ? 'K' : 'k';
    let kr = -1, kc = -1;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c] === kingChar) { kr = r; kc = c; }
      }
    }
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p || (side === 'w' ? isWhite(p) : isBlack(p))) continue;
        const attacks = pseudoMoves(board, r, c, null, true);
        if (attacks.some(([ar, ac]) => ar === kr && ac === kc)) return true;
      }
    }
    return false;
  }

  function applyMoveClone(board, r0, c0, r1, c1) {
    const copy = board.map(row => row.slice());
    const p = copy[r0][c0];
    copy[r1][c1] = p;
    copy[r0][c0] = '';
    if (p === 'K' && r0 === 7 && c0 === 4 && c1 === 6) { copy[7][5] = 'R'; copy[7][7] = ''; }
    if (p === 'K' && r0 === 7 && c0 === 4 && c1 === 2) { copy[7][3] = 'R'; copy[7][0] = ''; }
    if (p === 'k' && r0 === 0 && c0 === 4 && c1 === 6) { copy[0][5] = 'r'; copy[0][7] = ''; }
    if (p === 'k' && r0 === 0 && c0 === 4 && c1 === 2) { copy[0][3] = 'r'; copy[0][0] = ''; }
    if (p === 'P' && r1 === 0) copy[r1][c1] = 'Q';
    if (p === 'p' && r1 === 7) copy[r1][c1] = 'q';
    return copy;
  }

  function getLegalMoves(game, r, c) {
    const p = game.board[r][c];
    if (!p) return [];
    const side = isWhite(p) ? 'w' : 'b';
    if (side !== game.turn) return [];
    return pseudoMoves(game.board, r, c, game.castling, false).filter(([r1, c1]) => {
      if (p.toUpperCase() === 'K' && Math.abs(c1 - c) === 2) {
        if (inCheck(game.board, side)) return false;
        const midC = (c + c1) / 2;
        if (inCheck(applyMoveClone(game.board, r, c, r, midC), side)) return false;
      }
      return !inCheck(applyMoveClone(game.board, r, c, r1, c1), side);
    });
  }

  function hasAnyLegalMove(game, side) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = game.board[r][c];
        if (p && (side === 'w' ? isWhite(p) : isBlack(p))) {
          if (getLegalMoves(game, r, c).length > 0) return true;
        }
      }
    }
    return false;
  }

  window.mountChessStage = function (slot) {
    let game = createChessGame();

    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<span id="chess-status" style="font-size:12px;font-weight:700;color:#38bdf8;">H001 // WHITE TO MOVE</span>' +
          '<button id="chess-reset" style="background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#38bdf8;padding:4px 10px;border-radius:4px;cursor:pointer;font-size:10px;">NEW GAME</button>' +
        '</div>' +
        '<div id="chess-board" style="display:grid;grid-template-columns:repeat(8,1fr);width:100%;max-width:360px;aspect-ratio:1/1;margin:0 auto;border:2px solid rgba(56,189,248,0.45);border-radius:4px;overflow:hidden;"></div>' +
      '</div>';

    const boardEl = slot.querySelector('#chess-board');
    const statusEl = slot.querySelector('#chess-status');
    slot.querySelector('#chess-reset').onclick = () => { game = createChessGame(); renderBoard(); };

    function renderBoard() {
      statusEl.textContent = 'H001 // ' + game.status;
      boardEl.innerHTML = '';
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const sq = document.createElement('div');
          const dark = (r + c) % 2 === 1;
          const isSel = game.selected && game.selected[0] === r && game.selected[1] === c;
          const isTarget = game.legal.some(([lr, lc]) => lr === r && lc === c);
          const piece = game.board[r][c];

          sq.style.cssText =
            'display:flex;align-items:center;justify-content:center;font-size:28px;cursor:pointer;user-select:none;position:relative;background:' +
            (isSel ? 'rgba(56,189,248,0.5)' : dark ? '#1e293b' : '#334155') + ';';

          if (piece) {
            const span = document.createElement('span');
            span.textContent = PIECE_GLYPHS[piece];
            span.style.color = isWhite(piece) ? '#f8fafc' : '#38bdf8';
            span.style.textShadow = '0 1px 3px rgba(0,0,0,0.8)';
            sq.appendChild(span);
          }

          if (isTarget) {
            const dot = document.createElement('span');
            dot.style.cssText = 'position:absolute;width:12px;height:12px;border-radius:50%;background:rgba(52,211,153,0.75);pointer-events:none;';
            sq.appendChild(dot);
          }

          sq.onclick = () => {
            if (isTarget && game.selected) {
              const [r0, c0] = game.selected;
              const moved = game.board[r0][c0];
              game.board = applyMoveClone(game.board, r0, c0, r, c);
              if (moved === 'K') { game.castling.K = false; game.castling.Q = false; }
              if (moved === 'k') { game.castling.k = false; game.castling.q = false; }
              if (moved === 'R' && r0 === 7 && c0 === 0) game.castling.Q = false;
              if (moved === 'R' && r0 === 7 && c0 === 7) game.castling.K = false;
              if (moved === 'r' && r0 === 0 && c0 === 0) game.castling.q = false;
              if (moved === 'r' && r0 === 0 && c0 === 7) game.castling.k = false;

              game.turn = game.turn === 'w' ? 'b' : 'w';
              game.selected = null;
              game.legal = [];

              const check = inCheck(game.board, game.turn);
              const anyMove = hasAnyLegalMove(game, game.turn);
              const who = game.turn === 'w' ? 'WHITE' : 'BLACK';
              if (!anyMove) {
                game.status = check ? 'CHECKMATE — ' + (game.turn === 'w' ? 'BLACK' : 'WHITE') + ' WINS' : 'STALEMATE (DRAW)';
              } else {
                game.status = check ? who + ' IN CHECK!' : who + ' TO MOVE';
              }
              renderBoard();
              return;
            }

            const clicked = game.board[r][c];
            if (clicked && ((game.turn === 'w' && isWhite(clicked)) || (game.turn === 'b' && isBlack(clicked)))) {
              game.selected = [r, c];
              game.legal = getLegalMoves(game, r, c);
            } else {
              game.selected = null;
              game.legal = [];
            }
            renderBoard();
          };
          boardEl.appendChild(sq);
        }
      }
    }
    renderBoard();
  };

  // --- H002: ACOUSTIC PIANO + POLYPHONIC JAZZ CHORD STACKER ---
  const KEYS = [
    { note: 'C4', midi: 60, black: false }, { note: 'C#4', midi: 61, black: true },
    { note: 'D4', midi: 62, black: false }, { note: 'D#4', midi: 63, black: true },
    { note: 'E4', midi: 64, black: false }, { note: 'F4', midi: 65, black: false },
    { note: 'F#4', midi: 66, black: true }, { note: 'G4', midi: 67, black: false },
    { note: 'G#4', midi: 68, black: true }, { note: 'A4', midi: 69, black: false },
    { note: 'A#4', midi: 70, black: true }, { note: 'B4', midi: 71, black: false },
    { note: 'C5', midi: 72, black: false }, { note: 'C#5', midi: 73, black: true },
    { note: 'D5', midi: 74, black: false }, { note: 'D#5', midi: 75, black: true },
    { note: 'E5', midi: 76, black: false }, { note: 'F5', midi: 77, black: false },
    { note: 'G5', midi: 79, black: false }
  ];

  const JAZZ_VOICINGS = {
    'maj7 (1-3-5-7)':     new Array(0, 4, 7, 11),
    'm7 (1-b3-5-b7)':     new Array(0, 3, 7, 10),
    'dom7 (1-3-5-b7)':    new Array(0, 4, 7, 10),
    'm7b5 (1-b3-b5-b7)':  new Array(0, 3, 6, 10),
    'dim7 (1-b3-b5-bb7)': new Array(0, 3, 6, 9),
    'maj9 (1-3-5-7-9)':   new Array(0, 4, 7, 11, 14),
    'm9 (1-b3-5-b7-9)':   new Array(0, 3, 7, 10, 14),
    '7#9 (1-3-5-b7-#9)':  new Array(0, 4, 7, 10, 15),
    'sus4 (1-4-5-b7)':    new Array(0, 5, 7, 10)
  };


  let pCtx = null;
  function pluckMidi(midi, delay) {
    if (!pCtx) pCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (pCtx.state === 'suspended') pCtx.resume();
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const t0 = pCtx.currentTime + (delay || 0);
    const osc1 = pCtx.createOscillator();
    const osc2 = pCtx.createOscillator();
    const gain = pCtx.createGain();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq * 2, t0);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.exponentialRampToValueAtTime(0.15, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 1.4);
    osc1.connect(gain); osc2.connect(gain); gain.connect(pCtx.destination);
    osc1.start(t0); osc2.start(t0);
    osc1.stop(t0 + 1.45); osc2.stop(t0 + 1.45);
  }

  window.mountPianoStage = function (slot) {
    let stackHold = false;
    let activeMidis = new Set([60, 64, 67, 71]);
    const noteLabels = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

    slot.innerHTML =
      '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;font-family:\'JetBrains Mono\',monospace;">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">' +
          '<span style="font-size:12px;font-weight:700;color:#38bdf8;">H002 // ACOUSTIC PIANO & JAZZ CHORD STACKER</span>' +
          '<div style="display:flex;gap:6px;">' +
            '<button id="p-hold" style="background:rgba(30,41,59,0.9);border:1px solid #64748b;color:#cbd5e1;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">STACK HOLD: OFF</button>' +
            '<button id="p-clear" style="background:rgba(248,113,113,0.16);border:1px solid #f87171;color:#fca5a5;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">CLEAR</button>' +
          '</div>' +
        '</div>' +
        '<div id="p-keys" style="position:relative;display:flex;height:130px;margin-bottom:10px;user-select:none;"></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;">' +
          '<select id="p-root" style="background:#060b14;border:1px solid rgba(56,189,248,0.4);color:#38bdf8;padding:5px 8px;border-radius:4px;font-family:\'JetBrains Mono\',monospace;font-size:11px;">' +
            noteLabels.map((n, i) => '<option value="' + i + '">' + n + '</option>').join('') +
          '</select>' +
          '<select id="p-voicing" style="background:#060b14;border:1px solid rgba(56,189,248,0.4);color:#f8fafc;padding:5px 8px;border-radius:4px;font-family:\'JetBrains Mono\',monospace;font-size:11px;">' +
            Object.keys(JAZZ_VOICINGS).map(v => '<option value="' + v + '">' + v + '</option>').join('') +
          '</select>' +
          '<button id="p-play-chord" style="background:#0284c7;border:1px solid #38bdf8;color:#fff;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:11px;font-weight:700;">▶ PLAY CHORD</button>' +
          '<button id="p-play-arp" style="background:rgba(52,211,153,0.18);border:1px solid #34d399;color:#34d399;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:11px;font-weight:700;">▶ ARPEGGIATE</button>' +
        '</div>' +
        '<div id="p-readout" style="font-size:11px;color:#fbbf24;background:#060b14;padding:6px 10px;border:1px solid rgba(56,189,248,0.2);border-radius:4px;">STACK: C4 - E4 - G4 - B4</div>' +
      '</div>';

    const keysWrap = slot.querySelector('#p-keys');
    const readout = slot.querySelector('#p-readout');
    const holdBtn = slot.querySelector('#p-hold');

    function updateReadout() {
      const arr = Array.from(activeMidis).sort((a, b) => a - b);
      readout.textContent = arr.length
        ? 'STACK: ' + arr.map(m => noteLabels[m % 12] + (Math.floor(m / 12) - 1)).join(' - ')
        : 'STACK: NONE';
      keysWrap.querySelectorAll('[data-midi]').forEach(el => {
        const m = parseInt(el.dataset.midi, 10);
        const isBlack = el.dataset.black === '1';
        const on = activeMidis.has(m);
        el.style.background = on ? '#38bdf8' : isBlack ? '#0f172a' : '#f8fafc';
        el.style.color = on ? '#060b14' : isBlack ? '#94a3b8' : '#0f172a';
      });
    }

    const whites = KEYS.filter(k => !k.black);
    whites.forEach(k => {
      const btn = document.createElement('div');
      btn.dataset.midi = k.midi;
      btn.dataset.black = '0';
      btn.textContent = k.note;
      btn.style.cssText = 'flex:1;border:1px solid #334155;border-radius:0 0 4px 4px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px;font-size:10px;font-weight:700;cursor:pointer;';
      btn.onclick = () => {
        if (stackHold) {
          if (activeMidis.has(k.midi)) activeMidis.delete(k.midi);
          else activeMidis.add(k.midi);
          activeMidis.forEach(m => pluckMidi(m, 0));
        } else {
          activeMidis = new Set([k.midi]);
          pluckMidi(k.midi, 0);
        }
        updateReadout();
      };
      keysWrap.appendChild(btn);
    });

    const blackOffsets = { 61: 0.7, 63: 1.7, 66: 3.7, 68: 4.7, 70: 5.7, 73: 7.7, 75: 8.7 };
    KEYS.filter(k => k.black).forEach(k => {
      const btn = document.createElement('div');
      btn.dataset.midi = k.midi;
      btn.dataset.black = '1';
      btn.textContent = k.note.replace('4', '').replace('5', '');
      const leftPct = (blackOffsets[k.midi] / whites.length) * 100;
      btn.style.cssText = 'position:absolute;top:0;left:' + leftPct + '%;width:6.2%;height:78px;border:1px solid #475569;border-radius:0 0 4px 4px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px;font-size:9px;cursor:pointer;z-index:2;';
      btn.onclick = e => {
        e.stopPropagation();
        if (stackHold) {
          if (activeMidis.has(k.midi)) activeMidis.delete(k.midi);
          else activeMidis.add(k.midi);
          activeMidis.forEach(m => pluckMidi(m, 0));
        } else {
          activeMidis = new Set([k.midi]);
          pluckMidi(k.midi, 0);
        }
        updateReadout();
      };
      keysWrap.appendChild(btn);
    });

    function playSelectedVoicing(arp) {
      const rootSemi = parseInt(slot.querySelector('#p-root').value, 10);
      const intervals = JAZZ_VOICINGS[slot.querySelector('#p-voicing').value];
      const midis = intervals.map(iv => 60 + rootSemi + iv);
      activeMidis = new Set(midis);
      midis.forEach((m, idx) => pluckMidi(m, arp ? idx * 0.11 : 0));
      updateReadout();
    }

    slot.querySelector('#p-play-chord').onclick = () => playSelectedVoicing(false);
    slot.querySelector('#p-play-arp').onclick = () => playSelectedVoicing(true);
    holdBtn.onclick = () => {
      stackHold = !stackHold;
      holdBtn.textContent = stackHold ? 'STACK HOLD: ON' : 'STACK HOLD: OFF';
      holdBtn.style.borderColor = stackHold ? '#34d399' : '#64748b';
      holdBtn.style.color = stackHold ? '#34d399' : '#cbd5e1';
    };
    slot.querySelector('#p-clear').onclick = () => { activeMidis.clear(); updateReadout(); };
    updateReadout();
  };
})();

/* ==========================================================================
   UNIVERSAL DOM BINDER // Connects index.html buttons, clocks & existing
   workspace overlay to AppState without MutationObservers
   ========================================================================== */
(function () {
  'use strict';

  function bindUniversalControls() {
    // 1. Live EST / CST / PST Clocks (matches elements containing --:--:-- near EST/CST/PST)
    function tickClocks() {
      const now = new Date();
      const fmt = (tz) => new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
      }).format(now);

      const times = { EST: fmt('America/New_York'), CST: fmt('America/Chicago'), PST: fmt('America/Los_Angeles') };
      document.querySelectorAll('strong, span, div').forEach(el => {
        if (el.children.length > 0) return;
        const txt = (el.textContent || '').trim();
        if (txt === '--:--:--' || /^\d{2}:\d{2}:\d{2}$/.test(txt)) {
          const parentTxt = (el.parentElement && el.parentElement.textContent) || '';
          if (parentTxt.includes('EST')) el.textContent = times.EST;
          else if (parentTxt.includes('CST')) el.textContent = times.CST;
          else if (parentTxt.includes('PST')) el.textContent = times.PST;
        }
      });
    }
    tickClocks();
    setInterval(tickClocks, 1000);

    // 2. Bind all clickable buttons & links by visible label
    document.addEventListener('click', e => {
      const btn = e.target.closest('button, a, [role="button"]');
      if (!btn) return;
      const raw = (btn.textContent || '').trim();
      const clean = raw.toUpperCase().replace(/[\[\]→↗]/g, '').trim();

      // Top Navigation & Hero CTAs
      if (clean === 'HOME' || clean === 'ENGINEER_01') {
        e.preventDefault();
        window.switchView('home');
      } else if (clean === 'LAB' || clean === 'ENTER LAB') {
        e.preventDefault();
        window.switchView('lab');
      } else if (clean === 'PRJ-001' || clean === 'PRJ-001 // TELEMETRY' || clean === 'OPEN FILE') {
        e.preventDefault();
        window.switchView('prj-001');
      } else if (clean === 'FITNESS') {
        e.preventDefault();
        window.switchView('fitness');
      } else if (clean === 'RESUME' || clean === 'CASE FILES') {
        e.preventDefault();
        window.switchView('resume');
      } else if (clean === 'OPEN SANDBOX') {
        e.preventDefault();
        const saved = localStorage.getItem('engineer01_last_module_v1') || 'E002';
        window.openWorkspace(saved, 'learn');
      }

      // LAB Filter Tabs: ALL, ENGINEERING, CODE, LANGUAGES, HOBBIES [02]
      const filterMatch = clean.match(/^(ALL|ENGINEERING|CODE|LANGUAGES|HOBBIES)\b/);
      if (filterMatch) {
        window.renderLabGrid(filterMatch[1]);
      }
    });

    // 3. Initial Render of LAB Grid & Hero Card
    if (typeof window.renderLabGrid === 'function') window.renderLabGrid('ALL');
    if (typeof window.syncLatestExperimentHero === 'function') window.syncLatestExperimentHero();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindUniversalControls);
  } else {
    bindUniversalControls();
  }
})();


