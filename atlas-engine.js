/* ==========================================================================
   ENGINEER 0001 // ACTIVE-RECALL & PROBLEM ENGINE (atlas-engine.js)
   Clean LaTeX Formatting + Real Practice Checks + Shuffled Numerical Tests
   ========================================================================== */
(function () {
  'use strict';

  const MASTERY_KEY = 'engineer01_atlas_mastery_v2';
  let drillState = {
    modId: null,
    cardIdx: 0,
    searchQuery: '',
    sessionCorrect: 0,
    sessionTotal: 0,
    streak: 0,
    startTime: Date.now(),
    timerInterval: null
  };

  function getMasteryMap() {
    try { return JSON.parse(localStorage.getItem(MASTERY_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function setItemMastered(key) {
    const map = getMasteryMap();
    map[key] = true;
    localStorage.setItem(MASTERY_KEY, JSON.stringify(map));
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // Formats plain-text equations into crisp KaTeX LaTeX if not already delimited with $
  function formatEquationHTML(raw) {
    if (!raw) return '';
    if (raw.indexOf('$') !== -1) return raw;
    // Keep non-math prose/code lines readable, convert symbolic formulas to display LaTeX
    const isCodeOrProse = /(def |class |import |#include|std::|function |SER:|ESTAR:|ÊTRE:|AVOIR:|Major:|Opening|Material|Script|15 deg)/.test(raw);
    if (isCodeOrProse) return raw;

    let tex = raw
      .replace(/\|/g, '\\quad | \\quad')
      .replace(/<=>/g, '\\iff')
      .replace(/=>/g, '\\implies')
      .replace(/->/g, '\\to')
      .replace(/<=/g, '\\le')
      .replace(/>=/g, '\\ge')
      .replace(/!=/g, '\\neq')
      .replace(/\*/g, ' \\cdot ')
      .replace(/\bsum\(/g, '\\sum(')
      .replace(/\bsqrt\(/g, '\\sqrt{')
      .replace(/\bint\(/g, '\\int(')
      .replace(/\boint\(/g, '\\oint(')
      .replace(/\biint_/g, '\\iint_')
      .replace(/\biiint_/g, '\\iiint_')
      .replace(/\bomega\b/g, '\\omega')
      .replace(/\balpha\b/g, '\\alpha')
      .replace(/\btheta\b/g, '\\theta')
      .replace(/\blambda\b/g, '\\lambda')
      .replace(/\bDelta_/g, '\\Delta ')
      .replace(/\bdelta\b/g, '\\delta')
      .replace(/\bsigma\b/g, '\\sigma')
      .replace(/\bgamma\b/g, '\\gamma')
      .replace(/\bkappa\b/g, '\\kappa')
      .replace(/\beps_0\b/g, '\\varepsilon_0')
      .replace(/\beps\b/g, '\\varepsilon')
      .replace(/\bmu_0\b/g, '\\mu_0')
      .replace(/\bmu\b/g, '\\mu')
      .replace(/\btau\b/g, '\\tau')
      .replace(/\brho\b/g, '\\rho')
      .replace(/\bphi\b/g, '\\phi')
      .replace(/\bPhi_B\b/g, '\\Phi_B')
      .replace(/\beta\b/g, '\\eta')
      .replace(/\bpi\b/g, '\\pi')
      .replace(/\binf\b/g, '\\infty')
      .replace(/\bperp\b/g, '\\perp');

    return '$$' + tex + '$$';
  }

  function typesetMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    if ((el.textContent || '').indexOf('$') === -1) return;
    window.renderMathInElement(el, {
      delimiters: new Array(
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ),
      throwOnError: false
    });
  }

  // Aligns rich textbook lessons + tuple bank skills into synchronized units matching the left syllabus
  function getSyncedUnits(mod) {
    if (!mod) return new Array();
    const lessons = mod.learnLessons || new Array();
    const bankRows = (window.ATLAS_TUPLE_BANKS && window.ATLAS_TUPLE_BANKS[mod.id]) || new Array();

    return lessons.map(function (ls, uIdx) {
      const items = new Array();
      items.push({
        id: mod.id + '_lec_' + uIdx,
        concept: ls.title || ('Unit ' + (uIdx + 1)),
        formula: ls.equations || ls.body || '',
        intuition: ls.intuition || ls.body || '',
        example: ls.example || '',
        traps: ls.traps || 'Check units, sign conventions, and boundary assumptions.'
      });

      // Distribute bank skills across the syllabus units so every unit has multiple skills
      if (bankRows.length > 0 && lessons.length > 0) {
        bankRows.forEach(function (r, rIdx) {
          if (rIdx % lessons.length === uIdx) {
            items.push({
              id: mod.id + '_skill_' + rIdx,
              concept: r[1],
              formula: formatEquationHTML(r[2]),
              intuition: r[3],
              example: '',
              traps: r[4]
            });
          }
        });
      }

      return {
        unitTitle: ls.title || ('Unit ' + (uIdx + 1)),
        step: ls.step || ('UNIT 0' + (uIdx + 1)),
        items: items
      };
    });
  }
  function renderRightTelemetryHUD(rightEl, mod, units) {
    if (!rightEl) return;
    if (drillState.modId !== mod.id) {
      drillState.modId = mod.id;
      drillState.sessionCorrect = 0;
      drillState.sessionTotal = 0;
      drillState.streak = 0;
      drillState.startTime = Date.now();
    }

    const mastery = getMasteryMap();
    let totalItems = 0;
    let masteredCount = 0;
    units.forEach(function (u) {
      u.items.forEach(function (it) {
        totalItems++;
        if (mastery[it.id]) masteredCount++;
      });
    });

    const acc = drillState.sessionTotal > 0
      ? Math.round((drillState.sessionCorrect / drillState.sessionTotal) * 100) + '%'
      : '--';

    const hud = document.createElement('div');
    hud.className = 'ws-panel-box';
    hud.innerHTML =
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;text-align:center;margin-bottom:10px;">' +
        '<div style="background:#060b14;padding:6px;border:1px solid rgba(56,189,248,0.25);border-radius:4px;">' +
          '<div class="mono text-muted" style="font-size:9px;">ACCURACY</div>' +
          '<div id="atlas-acc" class="mono text-emerald" style="font-size:13px;font-weight:700;">' + acc + '</div>' +
        '</div>' +
        '<div style="background:#060b14;padding:6px;border:1px solid rgba(56,189,248,0.25);border-radius:4px;">' +
          '<div class="mono text-muted" style="font-size:9px;">TIME</div>' +
          '<div id="atlas-time" class="mono text-cyan" style="font-size:13px;font-weight:700;">0:00</div>' +
        '</div>' +
        '<div style="background:#060b14;padding:6px;border:1px solid rgba(56,189,248,0.25);border-radius:4px;">' +
          '<div class="mono text-muted" style="font-size:9px;">STREAK</div>' +
          '<div id="atlas-streak" class="mono text-amber" style="font-size:13px;font-weight:700;">' + drillState.streak + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="mono" style="font-size:10.5px;color:#cbd5e1;display:flex;justify-content:space-between;">' +
        '<span>VERIFIED MASTERY</span>' +
        '<strong class="text-cyan">' + masteredCount + ' / ' + totalItems + '</strong>' +
      '</div>' +
      '<div style="height:6px;background:#060b14;border-radius:3px;overflow:hidden;margin-top:5px;border:1px solid rgba(56,189,248,0.2);">' +
        '<div style="height:100%;background:#34d399;width:' + (totalItems ? Math.round((masteredCount / totalItems) * 100) : 0) + '%;"></div>' +
      '</div>';

    rightEl.prepend(hud);

    if (drillState.timerInterval) clearInterval(drillState.timerInterval);
    drillState.timerInterval = setInterval(function () {
      const tEl = document.getElementById('atlas-time');
      if (!tEl) { clearInterval(drillState.timerInterval); return; }
      const sec = Math.floor((Date.now() - drillState.startTime) / 1000);
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      tEl.textContent = m + ':' + (s < 10 ? '0' + s : s);
    }, 1000);
  }

  function renderAtlasExplore(centerEl, rightEl) {
    if (centerEl) centerEl.style.overflowY = 'visible';
    const units = getSyncedUnits(currentMod);
    renderRightTelemetryHUD(rightEl, currentMod, units);

    const wrap = document.createElement('div');
    wrap.className = 'hud-box';
    wrap.style.width = '100%';
    wrap.style.maxWidth = '760px';

    const topBar = document.createElement('div');
    topBar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px;';
    topBar.innerHTML =
      '<span class="mono text-cyan" style="font-size:11px;font-weight:700;">EXPLORE // COMPLETE FORMULA & CONCEPT HANDBOOK</span>' +
      '<input id="atlas-search" type="text" placeholder="Search formula, concept, or trap..." value="' + drillState.searchQuery + '" style="background:#060b14;border:1px solid rgba(56,189,248,0.4);color:#f8fafc;padding:6px 10px;border-radius:4px;font-family:\'JetBrains Mono\',monospace;font-size:11px;min-width:230px;">';

    const listDiv = document.createElement('div');
    listDiv.style.cssText = 'display:flex;flex-direction:column;gap:10px;';

    function buildList(q) {
      const term = (q || '').toLowerCase().trim();
      const frag = document.createDocumentFragment();
      listDiv.innerHTML = '';

      units.forEach(function (u, uIdx) {
        u.items.forEach(function (it, sIdx) {
          const hay = (u.unitTitle + ' ' + it.concept + ' ' + it.formula + ' ' + it.intuition + ' ' + it.traps).toLowerCase();
          if (term && hay.indexOf(term) === -1) return;

          const card = document.createElement('div');
          card.style.cssText = 'background:#060b14;border:1px solid rgba(56,189,248,0.25);border-radius:6px;padding:12px 14px;';
          card.innerHTML =
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
              '<span class="mono text-amber" style="font-size:10px;">UNIT 0' + (uIdx + 1) + ' // ' + it.concept + '</span>' +
              '<button class="atlas-drill-unit btn-outline-cyan" style="padding:3px 8px;font-size:10px;">PRACTICE SKILL →</button>' +
            '</div>' +
            '<div style="font-size:14.5px;color:#f8fafc;margin-bottom:8px;white-space:pre-line;">' + it.formula + '</div>' +
            '<details style="font-size:12.5px;color:#94a3b8;cursor:pointer;">' +
              '<summary class="mono text-cyan" style="font-size:10.5px;">+ INTUITION, WORKED EXAMPLE & EXAM TRAPS</summary>' +
              '<div style="margin-top:8px;line-height:1.65;white-space:pre-line;">' +
                '<strong style="color:#e2e8f0;">Intuition:</strong> ' + it.intuition + '\n\n' +
                (it.example ? '<strong style="color:#34d399;">Worked Example:</strong>\n' + it.example + '\n\n' : '') +
                '<strong style="color:#fb7185;">Exam Trap:</strong> ' + it.traps +
              '</div>' +
            '</details>';

          card.querySelector('.atlas-drill-unit').onclick = function () {
            lessonIndex = uIdx;
            drillState.cardIdx = sIdx;
            switchWorkspaceMode('learn');
          };
          frag.appendChild(card);
        });
      });

      listDiv.appendChild(frag);
      typesetMath(listDiv);
    }

    wrap.append(topBar, listDiv);
    centerEl.appendChild(wrap);
    buildList(drillState.searchQuery);

    let searchTimer = null;
    topBar.querySelector('#atlas-search').oninput = function (e) {
      drillState.searchQuery = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () { buildList(drillState.searchQuery); }, 150);
    };
  }
  function renderAtlasLearn(centerEl, rightEl) {
    if (centerEl) centerEl.style.overflowY = 'visible';
    const units = getSyncedUnits(currentMod);
    renderRightTelemetryHUD(rightEl, currentMod, units);

    const uIdx = Math.min(lessonIndex, Math.max(0, units.length - 1));
    const unit = units[uIdx];
    if (!unit || !unit.items.length) return;

    const cIdx = drillState.cardIdx % unit.items.length;
    const item = unit.items[cIdx];
    const mastery = getMasteryMap();
    const isMastered = !!mastery[item.id];

    // Collect all items across the course to build an instant Quick Check question
    const allItems = new Array();
    units.forEach(function (u) { u.items.forEach(function (it) { allItems.push(it); }); });
    const distractors = shuffleArray(allItems.filter(function (x) { return x.id !== item.id; })).slice(0, 2);

    const card = document.createElement('div');
    card.className = 'hud-box';
    card.style.width = '100%';
    card.style.maxWidth = '760px';

    card.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
        '<span class="mono text-cyan" style="font-size:11px;">UNIT 0' + (uIdx + 1) + ' // SKILL ' + (cIdx + 1) + ' OF ' + unit.items.length + '</span>' +
        '<span id="atlas-master-badge" class="mono" style="font-size:10.5px;color:' + (isMastered ? '#34d399' : '#fbbf24') + ';">' + (isMastered ? '✓ VERIFIED MASTERED' : '● COMPLETE QUICK CHECK BELOW TO MASTER') + '</span>' +
      '</div>' +
      '<h2 style="font-size:21px;font-weight:800;margin-bottom:12px;">' + item.concept + '</h2>' +
      '<div class="text-secondary" style="font-size:14px;line-height:1.75;margin-bottom:14px;white-space:pre-line;">' + item.intuition + '</div>' +
      '<div style="background:#060b14;border:1px solid rgba(56,189,248,0.3);border-radius:6px;padding:12px 14px;margin-bottom:14px;">' +
        '<div class="mono text-amber" style="font-size:10px;font-weight:700;margin-bottom:6px;">GOVERNING EQUATION / CORE RULE</div>' +
        '<div style="font-size:14.5px;color:#f8fafc;white-space:pre-line;">' + item.formula + '</div>' +
      '</div>' +
      (item.example ? '<div style="background:rgba(6,11,20,0.8);border-left:3px solid #34d399;padding:10px 14px;margin-bottom:14px;font-size:13.5px;color:#cbd5e1;white-space:pre-line;"><strong class="mono text-emerald" style="font-size:10.5px;">STEP-BY-STEP WORKED EXAMPLE:</strong>\n' + item.example + '</div>' : '') +
      '<div style="font-size:13px;color:#fda4af;margin-bottom:16px;white-space:pre-line;"><strong class="mono text-rose" style="font-size:10.5px;">EXAM TRAP CHECK:</strong> ' + item.traps + '</div>' +
      '<div id="atlas-quick-check" style="background:rgba(15,23,42,0.95);border:1px solid rgba(251,191,36,0.35);border-radius:6px;padding:14px;margin-bottom:16px;"></div>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">' +
        '<button id="atlas-prev-skill">← PREV SKILL</button>' +
        '<button id="atlas-next-skill" class="btn-primary">NEXT SKILL →</button>' +
      '</div>';

    // Build inline Quick Check question (requires solving to earn mastery!)
    const qcBox = card.querySelector('#atlas-quick-check');
    if (distractors.length === 2) {
      const qcOpts = shuffleArray(new Array(
        { text: item.intuition, ok: true },
        { text: distractors[0].intuition, ok: false },
        { text: distractors[1].intuition, ok: false }
      ));
      qcBox.innerHTML = '<div class="mono text-amber" style="font-size:10.5px;font-weight:700;margin-bottom:8px;">PRACTICE CHECK // WHICH STATEMENT ACCURATELY DESCRIBES ' + item.concept.toUpperCase() + '?</div>';
      const optList = document.createElement('div');
      optList.style.cssText = 'display:flex;flex-direction:column;gap:8px;';

      qcOpts.forEach(function (o, idx) {
        const b = document.createElement('button');
        b.style.cssText = 'text-align:left;padding:9px 12px;background:#060b14;border:1px solid rgba(56,189,248,0.28);color:#e2e8f0;border-radius:4px;cursor:pointer;font-size:12.5px;line-height:1.5;';
        b.textContent = String.fromCharCode(65 + idx) + '. ' + o.text;
        b.onclick = function () {
          drillState.sessionTotal++;
          if (o.ok) {
            drillState.sessionCorrect++;
            drillState.streak++;
            setItemMastered(item.id);
            b.style.borderColor = '#34d399';
            b.style.background = 'rgba(52,211,153,0.18)';
            const badge = card.querySelector('#atlas-master-badge');
            if (badge) { badge.style.color = '#34d399'; badge.textContent = '✓ VERIFIED MASTERED'; }
          } else {
            drillState.streak = 0;
            b.style.borderColor = '#f87171';
            b.style.background = 'rgba(248,113,113,0.18)';
          }
          const accEl = document.getElementById('atlas-acc');
          const stEl = document.getElementById('atlas-streak');
          if (accEl) accEl.textContent = Math.round((drillState.sessionCorrect / drillState.sessionTotal) * 100) + '%';
          if (stEl) stEl.textContent = drillState.streak;
        };
        optList.appendChild(b);
      });
      qcBox.appendChild(optList);
    } else {
      qcBox.style.display = 'none';
    }

    centerEl.appendChild(card);
    typesetMath(card);

    card.querySelector('#atlas-prev-skill').onclick = function () {
      if (drillState.cardIdx > 0) drillState.cardIdx--;
      else if (lessonIndex > 0) { lessonIndex--; drillState.cardIdx = 0; }
      renderWorkspace();
    };
    card.querySelector('#atlas-next-skill').onclick = function () {
      if (drillState.cardIdx < unit.items.length - 1) {
        drillState.cardIdx++;
      } else if (lessonIndex < units.length - 1) {
        lessonIndex++;
        drillState.cardIdx = 0;
      } else {
        switchWorkspaceMode('test');
        return;
      }
      renderWorkspace();
    };
  }

  function renderAtlasTest(centerEl, rightEl) {
    if (centerEl) centerEl.style.overflowY = 'visible';
    const units = getSyncedUnits(currentMod);
    renderRightTelemetryHUD(rightEl, currentMod, units);

    // Use real worked numerical & Data Annotation scenarios directly (never diluted with generic formula spam)
    const pool = currentMod.scenarios || new Array();
    if (!pool.length) return;
    const sc = pool[scenarioIndex % pool.length];

    const indexedOpts = sc.opts.map(function (text, idx) {
      return { text: text, isCorrect: idx === sc.ans };
    });
    const shuffled = shuffleArray(indexedOpts);
    const letters = new Array('A', 'B', 'C', 'D');

    const card = document.createElement('div');
    card.className = 'hud-box';
    card.style.width = '100%';
    card.style.maxWidth = '760px';

    const header = document.createElement('div');
    header.className = 'mono text-amber';
    header.style.fontSize = '11px';
    header.style.marginBottom = '10px';
    header.textContent = 'WORKED PROBLEM ' + ((scenarioIndex % pool.length) + 1) + ' OF ' + pool.length + ' // RANDOMIZED OPTIONS';

    const promptEl = document.createElement('div');
    promptEl.style.cssText = 'font-size:16px;font-weight:700;color:#f8fafc;line-height:1.55;margin-bottom:16px;';
    promptEl.textContent = sc.prompt;

    const optsWrap = document.createElement('div');
    optsWrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;margin-bottom:14px;';

    const fbBox = document.createElement('div');
    fbBox.style.cssText = 'display:none;padding:12px;border-radius:6px;font-size:13px;line-height:1.6;margin-bottom:14px;';

    let answered = false;
    shuffled.forEach(function (opt, idx) {
      const btn = document.createElement('button');
      btn.style.cssText = 'text-align:left;padding:12px 14px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.3);color:#e2e8f0;border-radius:6px;cursor:pointer;font-size:13.5px;line-height:1.5;';
      btn.textContent = letters[idx] + '. ' + opt.text;

      btn.onclick = function () {
        if (answered) return;
        answered = true;
        drillState.sessionTotal++;
        if (opt.isCorrect) {
          drillState.sessionCorrect++;
          drillState.streak++;
          btn.style.borderColor = '#34d399';
          btn.style.background = 'rgba(52,211,153,0.18)';
          fbBox.style.display = 'block';
          fbBox.style.background = 'rgba(52,211,153,0.12)';
          fbBox.style.border = '1px solid #34d399';
          fbBox.style.color = '#a7f3d0';
          fbBox.textContent = 'CLEAN EXECUTION // ' + sc.exp;
          if (typeof logTelemetryRun === 'function') logTelemetryRun(currentMod.domain, 1, currentMod.id === 'E006', 100, drillState.streak);
        } else {
          drillState.streak = 0;
          btn.style.borderColor = '#f87171';
          btn.style.background = 'rgba(248,113,113,0.18)';
          fbBox.style.display = 'block';
          fbBox.style.background = 'rgba(248,113,113,0.12)';
          fbBox.style.border = '1px solid #f87171';
          fbBox.style.color = '#fecaca';
          fbBox.textContent = 'DEVIATION DETECTED // ' + sc.exp;
          if (typeof logTelemetryRun === 'function') logTelemetryRun(currentMod.domain, 1, currentMod.id === 'E006', 0, 0);
        }
        typesetMath(fbBox);
        const accEl = document.getElementById('atlas-acc');
        const stEl = document.getElementById('atlas-streak');
        if (accEl) accEl.textContent = Math.round((drillState.sessionCorrect / drillState.sessionTotal) * 100) + '%';
        if (stEl) stEl.textContent = drillState.streak;
      };
      optsWrap.appendChild(btn);
    });

    const footer = document.createElement('div');
    footer.style.display = 'flex';
    footer.style.justifyContent = 'space-between';
    footer.style.gap = '10px';

    const randBtn = document.createElement('button');
    randBtn.className = 'btn-amber';
    randBtn.textContent = 'NEW RANDOMIZED PROBLEM';
    randBtn.onclick = function () {
      if (typeof window.generateNewDynamicProblem === 'function') window.generateNewDynamicProblem();
      else { scenarioIndex = Math.floor(Math.random() * pool.length); renderWorkspace(); }
    };

    const nextQBtn = document.createElement('button');
    nextQBtn.className = 'btn-primary';
    nextQBtn.textContent = 'NEXT SCENARIO';
    nextQBtn.onclick = function () {
      scenarioIndex = (scenarioIndex + 1) % pool.length;
      renderWorkspace();
    };

    footer.append(randBtn, nextQBtn);
    card.append(header, promptEl, optsWrap, fbBox, footer);
    centerEl.appendChild(card);
    typesetMath(card);
  }

  // Ensure full textbook modules stay applied after all scripts load
  window.addEventListener('DOMContentLoaded', function () {
    const cur = window.FULL_TEXTBOOK_CURRICULUM || {};
    const all = new Array().concat(window.ENG_MODULES || new Array(), window.CODE_LANG_MODULES || new Array(), window.HOBBY_MODULES || new Array());
    all.forEach(function (m) {
      if (cur[m.id] && cur[m.id].learnLessons) {
        m.learnLessons = cur[m.id].learnLessons;
      }
    });
  });

  window.renderAtlasLearn = renderAtlasLearn;
  window.renderAtlasExplore = renderAtlasExplore;
  window.renderAtlasTest = renderAtlasTest;
})();
