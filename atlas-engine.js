/* ==========================================================================
   ENGINEER 0001 // BONE ATLAS & POKER TRAINER ACTIVE-RECALL ENGINE
   Zero MutationObservers, Zero Reflow Loops, True Random A/B/C/D Shuffling
   ========================================================================== */
(function () {
  'use strict';

  const MASTERY_KEY = 'engineer01_atlas_mastery_v1';
  let drillState = {
    modId: null,
    unitIdx: 0,
    cardIdx: 0,
    revealed: false,
    searchQuery: '',
    sessionCorrect: 0,
    sessionTotal: 0,
    streak: 0,
    startTime: Date.now(),
    timerInterval: null
  };

  function getMasteryMap() {
    try {
      return JSON.parse(localStorage.getItem(MASTERY_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function setItemMastered(key, val) {
    const map = getMasteryMap();
    if (val) map[key] = true;
    else delete map[key];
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

  // Normalizes any module (existing or new atlasUnits) into rich unit-grouped items
  function getModuleAtlasUnits(mod) {
    if (!mod) return [];
    if (mod.atlasUnits && mod.atlasUnits.length) return mod.atlasUnits;

    const lessons = mod.learnLessons || [];
    const explore = mod.explore || [];
    return lessons.map(function (ls, idx) {
      const items = new Array();
      items.push({
        id: mod.id + '_u' + idx + '_core',
        concept: ls.title || ('Concept ' + (idx + 1)),
        formula: ls.equations || ls.body || '',
        intuition: ls.intuition || ls.body || '',
        example: ls.example || '',
        traps: ls.traps || 'Verify units, sign conventions, and boundary conditions.'
      });
      if (explore[idx]) {
        items.push({
          id: mod.id + '_u' + idx + '_ref',
          concept: (ls.step || ('Unit ' + (idx + 1))) + ' — Reference Identity',
          formula: explore[idx],
          intuition: ls.intuition || 'Core governing relation for this unit.',
          example: ls.example || '',
          traps: ls.traps || 'Check dimensional consistency before substituting numbers.'
        });
      }
      return {
        unitTitle: ls.title || ('Unit ' + (idx + 1)),
        step: ls.step || ('UNIT 0' + (idx + 1)),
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
        '<span>COURSE ATLAS MASTERY</span>' +
        '<strong class="text-cyan">' + masteredCount + ' / ' + totalItems + '</strong>' +
      '</div>' +
      '<div style="height:6px;background:#060b14;border-radius:3px;overflow:hidden;margin-top:5px;border:1px solid rgba(56,189,248,0.2);">' +
        '<div style="height:100%;background:#38bdf8;width:' + (totalItems ? Math.round((masteredCount / totalItems) * 100) : 0) + '%;"></div>' +
      '</div>';

    rightEl.prepend(hud);

    if (drillState.timerInterval) clearInterval(drillState.timerInterval);
    drillState.timerInterval = setInterval(function () {
      const tEl = document.getElementById('atlas-time');
      if (!tEl) {
        clearInterval(drillState.timerInterval);
        return;
      }
      const sec = Math.floor((Date.now() - drillState.startTime) / 1000);
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      tEl.textContent = m + ':' + (s < 10 ? '0' + s : s);
    }, 1000);
  }
  function typesetMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    // Only run KaTeX if the element actually contains $ delimiters (prevents wasted DOM scans)
    if ((el.textContent || '').indexOf('$') === -1) return;
    window.renderMathInElement(el, {
      delimiters: new Array(
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ),
      throwOnError: false
    });
  }

  function renderAtlasExplore(centerEl, rightEl) {
    const units = getModuleAtlasUnits(currentMod);
    renderRightTelemetryHUD(rightEl, currentMod, units);

    const wrap = document.createElement('div');
    wrap.className = 'hud-box';
    wrap.style.width = '100%';
    wrap.style.maxWidth = '760px';

    const topBar = document.createElement('div');
    topBar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px;';
    topBar.innerHTML =
      '<span class="mono text-cyan" style="font-size:11px;font-weight:700;">EXPLORE // FULL COURSE HANDBOOK & FORMULA ATLAS</span>' +
      '<input id="atlas-search" type="text" placeholder="Find concept, equation, or trap..." value="' + drillState.searchQuery + '" style="background:#060b14;border:1px solid rgba(56,189,248,0.4);color:#f8fafc;padding:6px 10px;border-radius:4px;font-family:\'JetBrains Mono\',monospace;font-size:11px;min-width:230px;">';

    const listDiv = document.createElement('div');
    listDiv.style.cssText = 'display:flex;flex-direction:column;gap:10px;';

    function buildList(q) {
      const term = (q || '').toLowerCase().trim();
      const frag = document.createDocumentFragment();
      listDiv.innerHTML = '';

      units.forEach(function (u, uIdx) {
        u.items.forEach(function (it) {
          const hay = (u.unitTitle + ' ' + it.concept + ' ' + it.formula + ' ' + it.intuition + ' ' + it.traps).toLowerCase();
          if (term && hay.indexOf(term) === -1) return;

          const card = document.createElement('div');
          card.style.cssText = 'background:#060b14;border:1px solid rgba(56,189,248,0.25);border-radius:6px;padding:12px 14px;';
          card.innerHTML =
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
              '<span class="mono text-amber" style="font-size:10px;">UNIT 0' + (uIdx + 1) + ' // ' + it.concept + '</span>' +
              '<button class="atlas-drill-unit btn-outline-cyan" style="padding:3px 8px;font-size:10px;">DRILL THIS UNIT →</button>' +
            '</div>' +
            '<div style="font-size:14px;color:#f8fafc;margin-bottom:8px;white-space:pre-line;">' + it.formula + '</div>' +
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
            drillState.cardIdx = 0;
            drillState.revealed = false;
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
      searchTimer = setTimeout(function () {
        buildList(drillState.searchQuery);
      }, 150);
    };
  }

  function renderAtlasLearn(centerEl, rightEl) {
    const units = getModuleAtlasUnits(currentMod);
    renderRightTelemetryHUD(rightEl, currentMod, units);

    const uIdx = Math.min(lessonIndex, Math.max(0, units.length - 1));
    const unit = units[uIdx];
    if (!unit || !unit.items.length) return;

    const cIdx = drillState.cardIdx % unit.items.length;
    const item = unit.items[cIdx];
    const mastery = getMasteryMap();
    const isMastered = !!mastery[item.id];

    const card = document.createElement('div');
    card.className = 'hud-box';
    card.style.width = '100%';
    card.style.maxWidth = '760px';

    card.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
        '<span class="mono text-cyan" style="font-size:11px;">' + unit.step + ' // SKILL ' + (cIdx + 1) + ' OF ' + unit.items.length + '</span>' +
        '<span class="mono" style="font-size:10.5px;color:' + (isMastered ? '#34d399' : '#fbbf24') + ';">' + (isMastered ? '✓ MASTERED' : '● ACTIVE RECALL DRILL') + '</span>' +
      '</div>' +
      '<h2 style="font-size:21px;font-weight:800;margin-bottom:12px;">' + item.concept + '</h2>' +
      '<div class="text-secondary" style="font-size:14px;line-height:1.7;margin-bottom:14px;white-space:pre-line;">' + item.intuition + '</div>' +
      '<div id="atlas-recall-box" style="background:#060b14;border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:14px;margin-bottom:14px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<span class="mono text-amber" style="font-size:10.5px;font-weight:700;">ACTIVE RECALL // EQUATION & RULE CHECK</span>' +
          '<button id="atlas-reveal-btn" class="btn-outline-cyan" style="padding:4px 10px;font-size:10px;">' + (drillState.revealed ? 'HIDE ANSWER' : 'REVEAL / COPY FORMULA') + '</button>' +
        '</div>' +
        '<div id="atlas-formula-slot" style="font-size:14.5px;color:#f8fafc;white-space:pre-line;' + (drillState.revealed ? '' : 'filter:blur(6px);user-select:none;') + '">' + item.formula + '</div>' +
      '</div>' +
      (item.example ? '<div style="background:rgba(6,11,20,0.75);border-left:3px solid #34d399;padding:10px 14px;margin-bottom:12px;font-size:13.5px;color:#cbd5e1;white-space:pre-line;"><strong class="mono text-emerald" style="font-size:10.5px;">WORKED EXAMPLE:</strong>\n' + item.example + '</div>' : '') +
      '<div style="font-size:13px;color:#fda4af;margin-bottom:16px;white-space:pre-line;"><strong class="mono text-rose" style="font-size:10.5px;">TRAP CHECK:</strong> ' + item.traps + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">' +
        '<button id="atlas-prev-skill">← PREV SKILL</button>' +
        '<button id="atlas-master-btn" class="btn-primary">' + (isMastered ? 'NEXT SKILL →' : '✓ MARK MASTERED & NEXT →') + '</button>' +
      '</div>';

    centerEl.appendChild(card);
    typesetMath(card);

    card.querySelector('#atlas-reveal-btn').onclick = function () {
      drillState.revealed = !drillState.revealed;
      renderWorkspace();
    };
    card.querySelector('#atlas-prev-skill').onclick = function () {
      drillState.revealed = false;
      if (drillState.cardIdx > 0) drillState.cardIdx--;
      else if (lessonIndex > 0) { lessonIndex--; drillState.cardIdx = 0; }
      renderWorkspace();
    };
    card.querySelector('#atlas-master-btn').onclick = function () {
      setItemMastered(item.id, true);
      drillState.revealed = false;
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

  function buildCombinedScenarios(mod) {
    const base = (mod.scenarios || []).slice();
    const units = getModuleAtlasUnits(mod);
    const allItems = [];
    units.forEach(function (u) { u.items.forEach(function (it) { allItems.push(it); }); });

    // Auto-generate recall questions from the unit bank if >= 3 items exist
    if (allItems.length >= 3) {
      allItems.forEach(function (it, idx) {
        const distractors = shuffleArray(allItems.filter(function (_, j) { return j !== idx; })).slice(0, 2);
        if (distractors.length === 2) {
          base.push({
            prompt: 'ATLAS RECALL // Identify the governing relation or rule for: ' + it.concept,
            opts: new Array(it.formula, distractors[0].formula, distractors[1].formula),
            ans: 0,
            exp: it.intuition
          });
        }
      });
    }
    return base;
  }

  function renderAtlasTest(centerEl, rightEl) {
    const units = getModuleAtlasUnits(currentMod);
    renderRightTelemetryHUD(rightEl, currentMod, units);

    const pool = buildCombinedScenarios(currentMod);
    if (!pool.length) return;
    const sc = pool[scenarioIndex % pool.length];

    // True random shuffle of options so correct answer is NEVER stuck on A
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
    header.textContent = 'SCENARIO ' + ((scenarioIndex % pool.length) + 1) + ' OF ' + pool.length + ' // RANDOMIZED OPTIONS';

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
          if (typeof logTelemetryRun === 'function') logTelemetryRun(currentMod.domain, 1, false, 100, drillState.streak);
        } else {
          drillState.streak = 0;
          btn.style.borderColor = '#f87171';
          btn.style.background = 'rgba(248,113,113,0.18)';
          fbBox.style.display = 'block';
          fbBox.style.background = 'rgba(248,113,113,0.12)';
          fbBox.style.border = '1px solid #f87171';
          fbBox.style.color = '#fecaca';
          fbBox.textContent = 'DEVIATION DETECTED // ' + sc.exp;
          if (typeof logTelemetryRun === 'function') logTelemetryRun(currentMod.domain, 1, true, 0, 0);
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
    footer.style.cssText = 'display:flex;justify-content:space-between;gap:10px;';
    footer.innerHTML =
      '<button id="atlas-rand-btn" class="btn-amber">↻ NEW RANDOMIZED PROBLEM</button>' +
      '<button id="atlas-next-q" class="btn-primary">NEXT SCENARIO →</button>';

    footer.querySelector('#atlas-rand-btn').onclick = function () {
      if (typeof window.generateNewDynamicProblem === 'function') window.generateNewDynamicProblem();
      else { scenarioIndex = Math.floor(Math.random() * pool.length); renderWorkspace(); }
    };
    footer.querySelector('#atlas-next-q').onclick = function () {
      scenarioIndex = (scenarioIndex + 1) % pool.length;
      renderWorkspace();
    };

    card.append(header, promptEl, optsWrap, fbBox, footer);
    centerEl.appendChild(card);
    typesetMath(card);
  }

window.renderAtlasLearn = renderAtlasLearn;
window.renderAtlasExplore = renderAtlasExplore;
window.renderAtlasTest = renderAtlasTest;
