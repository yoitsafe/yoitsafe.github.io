/* ==========================================================================
   GLOBAL OBSERVER CIRCUIT-BREAKER // Prevents MutationObserver freeze loops
   ========================================================================== */
(function () {
  'use strict';

  const NativeMutationObserver = window.MutationObserver;
  if (!NativeMutationObserver) return;

  window.MutationObserver = function SafeMutationObserver(callback) {
    let timer = null;
    let running = false;

    const wrapped = function (mutations, observer) {
      if (running || timer) return;
      timer = setTimeout(function () {
        timer = null;
        running = true;
        try {
          callback(mutations, observer);
        } catch (err) {
          console.error('[SafeObserver]', err);
        } finally {
          // Release lock on next animation frame so self-mutations don't re-trigger immediately
          requestAnimationFrame(function () {
            running = false;
          });
        }
      }, 120);
    };

    const instance = new NativeMutationObserver(wrapped);
    const origObserve = instance.observe.bind(instance);

    instance.observe = function (target, options) {
      const safeOpts = Object.assign({}, options);
      // Never watch attribute mutations across the entire document subtree (prevents CSS/hover freeze loops)
      if (target === document.documentElement || target === document.body) {
        delete safeOpts.attributes;
        delete safeOpts.attributeFilter;
      }
      return origObserve(target, safeOpts);
    };

    return instance;
  };
  window.MutationObserver.prototype = NativeMutationObserver.prototype;
})();

/* ==========================================================================
   ENGINEER 0001 // MASTER APPLICATION & 3-COLUMN WORKSPACE ENGINE
   ========================================================================== */

(function bindExternalLinks() {
  const s = String.fromCharCode(47);
  const base = 'https' + String.fromCharCode(58) + s + s + 'www.';
  const links = {
    linkedin: base + 'linkedin.com' + s + 'in' + s + 'haven-howard-psu-me' + s,
    instagram: base + 'instagram.com' + s + 'yoits.safe' + s,
    tiktok: base + 'tiktok.com' + s + '@yoits.safe',
    immutableSite: base + 'immutablefilm.com' + s,
    immutableVideo: base + 'youtube.com' + s + 'watch?v=ASeD6WN3vPc',
    newsweekCivic: base + 'newsweek.com' + s + 'hubs' + s + 'mightier' + s + 'dc-debater-uses-argument-skills-enact-change-city-schools',
    newsweekPodcast: base + 'newsweek.com' + s + 'hubs' + s + 'mightier' + s + 'haven-howard-washington-student-debater-naudl-national-association-urban-debate-leagues-mightier'
  };

  document.querySelectorAll('[data-link]').forEach(el => {
    const key = el.getAttribute('data-link');
    if (links[key]) el.href = links[key];
  });
})();
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const ws = document.getElementById('workspaceOverlay');
    if (ws && !ws.classList.contains('hidden')) closeWorkspace();
  }
});

function navigate(viewId) {
  if (typeof closeWorkspace === 'function') closeWorkspace();
  document.querySelectorAll('.page-view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active-nav');
    btn.textContent = btn.textContent.replace(/^\[\s*|\s*\]$/g, '');
  });

  const activeBtn = document.getElementById('nav-' + viewId);
  if (activeBtn) {
    activeBtn.classList.add('active-nav');
    activeBtn.textContent = '[ ' + activeBtn.textContent.trim() + ' ]';
  }

  if (viewId === 'prj' && typeof renderTelemetry === 'function') renderTelemetry();
  if (viewId === 'fitness' && typeof renderFitnessView === 'function') renderFitnessView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getAllModules() {
  return [].concat(
    window.ENG_MODULES || [],
    window.CODE_LANG_MODULES || [],
    window.HOBBY_MODULES || []
  );
}

function renderLabGrid(filterTrack) {
  const grid = document.getElementById('lab-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const all = getAllModules();
  const tracks = new Array(
    { key: 'eng', label: 'TRACK 01 // ENGINEERING CORE & FE PREP' },
    { key: 'code', label: 'TRACK 02 // SCIENTIFIC COMPUTING & CODE' },
    { key: 'lang', label: 'TRACK 03 // LANGUAGES & GEOGRAPHY' },
    { key: 'hobby', label: 'TRACK 04 // STRATEGY & MUSIC THEORY' }
  );

  tracks.forEach(tr => {
    if (filterTrack && filterTrack !== 'all' && filterTrack !== tr.key) return;
    const mods = all.filter(m => m.track === tr.key);

    const section = document.createElement('div');
    section.style.marginBottom = '36px';

    const header = document.createElement('div');
    header.className = 'mono text-cyan';
    header.style.fontSize = '12px';
    header.style.letterSpacing = '0.14em';
    header.style.borderBottom = '1px solid #1c2638';
    header.style.paddingBottom = '10px';
    header.style.marginBottom = '18px';
    header.textContent = tr.label;
    section.appendChild(header);

    const row = document.createElement('div');
    row.className = 'grid-3';

    mods.forEach(m => {
      const card = document.createElement('div');
      card.className = 'hud-box card-flex';

      const top = document.createElement('div');
      const meta = document.createElement('div');
      meta.style.display = 'flex';
      meta.style.justifyContent = 'space-between';
      meta.style.fontSize = '11px';
      meta.className = 'mono text-muted';

      const idSpan = document.createElement('span');
      idSpan.className = 'text-cyan';
      idSpan.style.fontWeight = '700';
      idSpan.textContent = m.id;

      const trSpan = document.createElement('span');
      trSpan.textContent = m.domain.toUpperCase();
      meta.append(idSpan, trSpan);

      const h3 = document.createElement('h3');
      h3.style.fontSize = '17px';
      h3.style.fontWeight = '700';
      h3.style.marginTop = '10px';
      h3.style.marginBottom = '6px';
      h3.textContent = m.title;

      const p = document.createElement('p');
      p.className = 'text-secondary';
      p.style.fontSize = '13px';
      p.style.lineHeight = '1.55';
      p.textContent = m.desc;

      top.append(meta, h3, p);

      const btnRow = document.createElement('div');
      btnRow.style.display = 'grid';
      btnRow.style.gridTemplateColumns = 'repeat(3, 1fr)';
      btnRow.style.gap = '8px';
      btnRow.style.borderTop = '1px solid #1c2638';
      btnRow.style.paddingTop = '14px';

      const bLearn = document.createElement('button');
      bLearn.className = 'btn-outline-cyan';
      bLearn.textContent = 'LEARN';
      bLearn.onclick = () => openWorkspace(m.id, 'learn');

      const bExp = document.createElement('button');
      bExp.textContent = 'EXPLORE';
      bExp.onclick = () => openWorkspace(m.id, 'explore');

      const bTest = document.createElement('button');
      bTest.className = 'btn-primary';
      bTest.textContent = 'TEST';
      bTest.onclick = () => openWorkspace(m.id, 'test');

      btnRow.append(bLearn, bExp, bTest);
      card.append(top, btnRow);
      row.appendChild(card);
    });

    section.appendChild(row);
    grid.appendChild(section);
  });
}

function filterTrack(track) {
  document.querySelectorAll('.track-filter').forEach(btn => {
    btn.className = btn.dataset.track === track ? 'track-filter btn-primary' : 'track-filter';
  });
  renderLabGrid(track);
}

let currentMod = null;
let currentWsMode = 'learn';
let lessonIndex = 0;
let scenarioIndex = 0;
let runStreak = 0;
let cleanRuns = 0;
let mistakeQueue = new Array();
let fixingMistakes = false;
let simState = {};

function openWorkspace(modId, mode) {
  currentMod = getAllModules().find(m => m.id === modId);
  if (!currentMod) return;

  lessonIndex = 0;
  scenarioIndex = 0;
  runStreak = 0;
  mistakeQueue = new Array();
  fixingMistakes = false;
  simState = {};

  if (currentMod.simConfig && currentMod.simConfig.controls) {
    currentMod.simConfig.controls.forEach(c => { simState[c.id] = c.val; });
  }

  document.getElementById('ws-code-label').textContent = currentMod.id + ' // ' + currentMod.domain.toUpperCase();
  document.getElementById('ws-title-label').textContent = currentMod.title;
  document.getElementById('ws-fe-btn').classList.toggle('hidden', currentMod.id !== 'E006');
  document.getElementById('ws-fe-drawer').classList.add('hidden');
  document.getElementById('workspaceOverlay').classList.remove('hidden');

  switchWorkspaceMode(mode || 'learn');
}

function closeWorkspace() {
  document.getElementById('workspaceOverlay').classList.add('hidden');
  if (typeof stopSimAnimation === 'function') stopSimAnimation();
}

function toggleWsFeDrawer() {
  document.getElementById('ws-fe-drawer').classList.toggle('hidden');
}

function switchWorkspaceMode(mode) {
  currentWsMode = mode;
  ['learn', 'explore', 'test'].forEach(m => {
    const btn = document.getElementById('ws-tab-' + m);
    if (btn) btn.className = m === mode ? 'btn-primary' : '';
  });
  if (currentMod.id === 'H001' && typeof initChessSession === 'function') initChessSession();
  renderWorkspace();
}

function renderWorkspace() {
  const leftEl = document.getElementById('ws-left-col');
  const centerEl = document.getElementById('ws-center-col');
  const rightEl = document.getElementById('ws-right-col');
  leftEl.innerHTML = '';
  centerEl.innerHTML = '';
  rightEl.innerHTML = '';

  const runBox = document.createElement('div');
  runBox.className = 'ws-panel-box';

  const runHdr = document.createElement('span');
  runHdr.className = 'ws-label';
  runHdr.textContent = currentWsMode === 'learn' ? 'ACTIVE COURSE MODULE' : 'ACTIVE RUN TELEMETRY';

  const runTitle = document.createElement('div');
  runTitle.style.fontWeight = '700';
  runTitle.style.fontSize = '14px';
  runTitle.style.marginBottom = '6px';
  runTitle.textContent = currentMod.title;

  const runSub = document.createElement('div');
  runSub.className = 'mono text-cyan';
  runSub.style.fontSize = '11px';

  if (currentWsMode === 'learn') {
    runSub.textContent = 'UNIT ' + (lessonIndex + 1) + ' OF ' + currentMod.learnLessons.length;
  } else if (currentWsMode === 'explore') {
    runSub.textContent = 'TEXTBOOK EQUATION SHEET';
  } else {
    runSub.textContent = 'CLEAN STREAK: ' + runStreak + ' | CLEAN RUNS: ' + cleanRuns;
  }

  runBox.append(runHdr, runTitle, runSub);
  leftEl.appendChild(runBox);

  // Clickable Course Syllabus / Unit Navigator
  if (currentMod.learnLessons && currentMod.learnLessons.length > 0) {
    const navBox = document.createElement('div');
    navBox.className = 'ws-panel-box';
    const nHdr = document.createElement('span');
    nHdr.className = 'ws-label';
    nHdr.textContent = 'SYLLABUS // JUMP TO UNIT';
    navBox.appendChild(nHdr);

    currentMod.learnLessons.forEach((les, idx) => {
      const uBtn = document.createElement('button');
      uBtn.style.width = '100%';
      uBtn.style.textAlign = 'left';
      uBtn.style.marginBottom = '6px';
      uBtn.style.padding = '7px 10px';
      uBtn.style.fontSize = '11px';
      if (idx === lessonIndex && currentWsMode === 'learn') uBtn.className = 'btn-primary';
      uBtn.textContent = (idx + 1) + '. ' + les.title;
      uBtn.onclick = () => {
        lessonIndex = idx;
        if (currentWsMode !== 'learn') switchWorkspaceMode('learn');
        else renderWorkspace();
      };
      navBox.appendChild(uBtn);
    });
    leftEl.appendChild(navBox);
  }

  // Mistake Replay Box
  const mistakeBox = document.createElement('div');
  mistakeBox.className = 'ws-panel-box';
  const mHdr = document.createElement('span');
  mHdr.className = 'ws-label';
  mHdr.textContent = 'MISTAKES TO FIX (' + mistakeQueue.length + ')';

  const mDesc = document.createElement('p');
  mDesc.className = 'text-muted';
  mDesc.style.fontSize = '12px';
  mDesc.style.marginBottom = '10px';
  mDesc.textContent = mistakeQueue.length === 0
    ? 'None waiting. Slipped scenarios queue here for targeted replay.'
    : 'Queued scenarios ready for targeted replay.';

  const fixBtn = document.createElement('button');
  fixBtn.textContent = 'Fix mistakes (' + mistakeQueue.length + ')';
  fixBtn.disabled = mistakeQueue.length === 0;
  fixBtn.onclick = () => {
    if (mistakeQueue.length > 0) {
      fixingMistakes = true;
      scenarioIndex = mistakeQueue[0];
      renderWorkspace();
    }
  };
  mistakeBox.append(mHdr, mDesc, fixBtn);
  leftEl.appendChild(mistakeBox);

  // Right Panel: Live System Parameters
  if (currentMod.simConfig && currentMod.simConfig.controls && currentMod.simConfig.controls.length > 0) {
    const ctrlBox = document.createElement('div');
    ctrlBox.className = 'ws-panel-box';
    const cHdr = document.createElement('span');
    cHdr.className = 'ws-label';
    cHdr.textContent = 'LIVE SYSTEM PARAMETERS';
    ctrlBox.appendChild(cHdr);

    currentMod.simConfig.controls.forEach(ctrl => {
      const wrap = document.createElement('div');
      wrap.style.marginBottom = '14px';

      const topLine = document.createElement('div');
      topLine.style.display = 'flex';
      topLine.style.justifyContent = 'space-between';
      topLine.className = 'mono';
      topLine.style.fontSize = '11px';
      topLine.style.marginBottom = '4px';

      const lbl = document.createElement('span');
      lbl.textContent = ctrl.label;
      const valSpan = document.createElement('span');
      valSpan.className = 'text-cyan';
      valSpan.textContent = simState[ctrl.id] + ' ' + ctrl.unit;
      topLine.append(lbl, valSpan);

      const slider = document.createElement('input');
      slider.type = 'range';
      slider.className = 'ws-slider';
      slider.min = ctrl.min;
      slider.max = ctrl.max;
      slider.step = ctrl.max <= 5 ? '0.1' : '1';
      slider.value = simState[ctrl.id];
      slider.oninput = (e) => {
        simState[ctrl.id] = Number(e.target.value);
        valSpan.textContent = simState[ctrl.id] + ' ' + ctrl.unit;
        if (typeof drawInteractiveSim === 'function') drawInteractiveSim(centerEl);
      };

      wrap.append(topLine, slider);
      ctrlBox.appendChild(wrap);
    });
    rightEl.appendChild(ctrlBox);
  }

  if (currentMod.id === 'H001' && typeof renderChessWorkspace === 'function') {
    renderChessWorkspace(leftEl, centerEl, rightEl);
    return;
  }

  if (typeof drawInteractiveSim === 'function') drawInteractiveSim(centerEl);

  if (currentWsMode === 'learn') renderLearnLessonCard(centerEl, rightEl);
  else if (currentWsMode === 'explore') renderExploreSheet(centerEl);
  else renderTestScenarioCard(centerEl, rightEl);
}

function renderLearnLessonCard(centerEl, rightEl) {
  const lesson = currentMod.learnLessons[lessonIndex];
  const card = document.createElement('div');
  card.className = 'hud-box';
  card.style.width = '100%';
  card.style.maxWidth = '680px';

  const kicker = document.createElement('div');
  kicker.className = 'mono text-cyan';
  kicker.style.fontSize = '11px';
  kicker.style.marginBottom = '8px';
  kicker.textContent = lesson.step;

  const h2 = document.createElement('h2');
  h2.style.fontSize = '22px';
  h2.style.fontWeight = '800';
  h2.style.marginBottom = '12px';
  h2.textContent = lesson.title;

  const p = document.createElement('p');
  p.className = 'text-secondary';
  p.style.fontSize = '15px';
  p.style.lineHeight = '1.7';
  p.style.marginBottom = '22px';
  p.textContent = lesson.body;

  const navRow = document.createElement('div');
  navRow.style.display = 'flex';
  navRow.style.justifyContent = 'space-between';
  navRow.style.gap = '12px';

  const prevBtn = document.createElement('button');
  prevBtn.textContent = '← PREVIOUS CONCEPT';
  prevBtn.disabled = lessonIndex === 0;
  prevBtn.onclick = () => { if (lessonIndex > 0) { lessonIndex--; renderWorkspace(); } };

  const nextBtn = document.createElement('button');
  nextBtn.className = 'btn-primary';
  if (lessonIndex < currentMod.learnLessons.length - 1) {
    nextBtn.textContent = 'NEXT CONCEPT →';
    nextBtn.onclick = () => { lessonIndex++; renderWorkspace(); };
  } else {
    nextBtn.textContent = 'ENTER TEST SCENARIOS →';
    nextBtn.onclick = () => switchWorkspaceMode('test');
  }

  navRow.append(prevBtn, nextBtn);
  card.append(kicker, h2, p, navRow);
  centerEl.appendChild(card);

  const tipBox = document.createElement('div');
  tipBox.className = 'ws-panel-box';
  const tLbl = document.createElement('span');
  tLbl.className = 'ws-label';
  tLbl.textContent = 'SANDBOX GUIDANCE';
  const tTxt = document.createElement('p');
  tTxt.className = 'text-secondary';
  tTxt.style.fontSize = '12px';
  tTxt.textContent = 'No questions or grading in LEARN mode. Adjust the sliders above or interact with the visual model to build intuition first.';
  tipBox.append(tLbl, tTxt);
  rightEl.appendChild(tipBox);
}

function renderExploreSheet(centerEl) {
  const wrap = document.createElement('div');
  wrap.style.width = '100%';
  wrap.style.maxWidth = '680px';
  wrap.style.display = 'flex';
  wrap.style.flexDirection = 'column';
  wrap.style.gap = '14px';

  currentMod.explore.forEach((item, idx) => {
    const box = document.createElement('div');
    box.className = 'hud-box';
    const tag = document.createElement('div');
    tag.className = 'mono text-cyan';
    tag.style.fontSize = '11px';
    tag.style.marginBottom = '6px';
    tag.textContent = 'PRINCIPLE 0' + (idx + 1);
    const txt = document.createElement('div');
    txt.className = 'text-primary';
    txt.style.fontSize = '14px';
    txt.style.lineHeight = '1.6';
    txt.textContent = item;
    box.append(tag, txt);
    wrap.appendChild(box);
  });

  centerEl.appendChild(wrap);
}

function renderTestScenarioCard(centerEl) {
  const list = currentMod.scenarios;
  if (!list || list.length === 0) return;

  const idx = scenarioIndex % list.length;
  const sc = list[idx];

  const card = document.createElement('div');
  card.className = 'hud-box';
  card.style.width = '100%';
  card.style.maxWidth = '680px';

    const status = document.createElement('div');
  status.className = 'mono text-amber';
  status.style.fontSize = '11px';
  status.style.marginBottom = '10px';
  status.textContent = fixingMistakes
    ? 'MISTAKE REPLAY // RESOLVE SLIPPED SCENARIO'
    : 'SCENARIO ' + (idx + 1) + ' OF ' + list.length;

  const promptEl = document.createElement('div');
  promptEl.style.fontSize = '16px';
  promptEl.style.fontWeight = '700';
  promptEl.style.lineHeight = '1.55';
  promptEl.style.marginBottom = '18px';
  promptEl.textContent = sc.prompt;

  const fbBox = document.createElement('div');
  fbBox.className = 'ws-panel-box hidden';
  fbBox.style.marginTop = '14px';

  const optsWrap = document.createElement('div');
  optsWrap.style.display = 'flex';
  optsWrap.style.flexDirection = 'column';
  optsWrap.style.gap = '10px';

  sc.opts.forEach((optText, optIdx) => {
    const btn = document.createElement('button');
    btn.style.textAlign = 'left';
    btn.style.padding = '13px 16px';
    btn.style.fontSize = '13px';
    btn.textContent = String.fromCharCode(65 + optIdx) + '.  ' + optText;

    btn.onclick = () => {
      fbBox.classList.remove('hidden');
      if (optIdx === sc.ans) {
        runStreak++;
        cleanRuns++;
        btn.style.borderColor = '#34d399';
        btn.style.background = 'rgba(52, 211, 153, 0.14)';
        fbBox.style.borderColor = '#34d399';
        fbBox.innerHTML = '';
        const okTxt = document.createElement('div');
        okTxt.className = 'mono text-emerald';
        okTxt.style.fontSize = '12px';
        okTxt.textContent = 'CLEAN EXECUTION // ' + sc.exp;
        fbBox.appendChild(okTxt);

        if (fixingMistakes) {
          mistakeQueue = mistakeQueue.filter(m => m !== idx);
          fixingMistakes = false;
        }
        if (typeof logTelemetryRun === 'function') {
          logTelemetryRun(currentMod.domain, 1, currentMod.id === 'E006', 100, runStreak);
        }
      } else {
        runStreak = 0;
        btn.style.borderColor = '#fb7185';
        btn.style.background = 'rgba(251, 113, 133, 0.14)';
        fbBox.style.borderColor = '#fb7185';
        fbBox.innerHTML = '';
        const errTxt = document.createElement('div');
        errTxt.className = 'mono text-rose';
        errTxt.style.fontSize = '12px';
        errTxt.textContent = 'RUN STOPPED (QUEUED FOR REPLAY) // ' + sc.exp;
        fbBox.appendChild(errTxt);

        if (!mistakeQueue.includes(idx)) mistakeQueue.push(idx);
        if (typeof logTelemetryRun === 'function') {
          logTelemetryRun(currentMod.domain, 1, currentMod.id === 'E006', 0, 0);
        }
      }
    };
    optsWrap.appendChild(btn);
  });

   const nextRow = document.createElement('div');
  nextRow.style.marginTop = '16px';
  nextRow.style.display = 'flex';
  nextRow.style.justifyContent = 'space-between';
  nextRow.style.gap = '10px';

  const genBtn = document.createElement('button');
  genBtn.className = 'btn-amber';
  genBtn.textContent = '↻ NEW RANDOMIZED PROBLEM';
  genBtn.onclick = () => {
    if (typeof window.generateNewDynamicProblem === 'function') {
      window.generateNewDynamicProblem();
    } else {
      scenarioIndex++;
      renderWorkspace();
    }
  };

  const nextScBtn = document.createElement('button');
  nextScBtn.className = 'btn-outline-cyan';
  nextScBtn.textContent = 'NEXT SCENARIO →';
  nextScBtn.onclick = () => {
    fixingMistakes = false;
    scenarioIndex++;
    renderWorkspace();
  };
  nextRow.append(genBtn, nextScBtn);

  card.append(status, promptEl, optsWrap, fbBox, nextRow);
  centerEl.appendChild(card);
}
/* ==========================================================================
   VISUAL SIMULATOR ENGINES (LINKAGE, RC CIRCUIT, THERMO T-S, MATRIX, CODE)
   ========================================================================== */

let simAnimFrame = null;
let linkageAngle = 0;

function stopSimAnimation() {
  if (simAnimFrame) {
    cancelAnimationFrame(simAnimFrame);
    simAnimFrame = null;
  }
}

function drawInteractiveSim(centerEl) {
  stopSimAnimation();
  if (!currentMod || !currentMod.simConfig) return;
  const type = currentMod.simConfig.type;

  centerEl.querySelectorAll('.sim-active-box').forEach(el => el.remove());

  const box = document.createElement('div');
  box.className = 'hud-box sim-active-box';
  box.style.width = '100%';
  box.style.maxWidth = '680px';

  if (type === 'fourbar') {
    const canvas = document.createElement('canvas');
    canvas.width = 620;
    canvas.height = 245;
    canvas.style.width = '100%';
    box.appendChild(canvas);
    centerEl.prepend(box);

    const ctx = canvas.getContext('2d');
    const tracePts = new Array();

    function animateLinkage() {
      if (!document.body.contains(canvas)) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const s = simState.sLink || 55;
      const p = simState.cLink || 125;
      const q = simState.rLink || 105;
      const l = simState.gLink || 140;

      const links = new Array(s, p, q, l).sort((a, b) => a - b);
      const isGrashof = (links[0] + links[3]) <= (links[1] + links[2]);

      const ax = 210, ay = 168;
      const dx = ax + l, dy = ay;
      const bx = ax + s * Math.cos(linkageAngle);
      const by = ay - s * Math.sin(linkageAngle);

      const distBD = Math.hypot(dx - bx, dy - by);
      let cx = dx, cy = dy - q;
      if (distBD < p + q && distBD > Math.abs(p - q)) {
        const a = (p * p - q * q + distBD * distBD) / (2 * distBD);
        const h = Math.sqrt(Math.max(0, p * p - a * a));
        const xm = bx + a * (dx - bx) / distBD;
        const ym = by + a * (dy - by) / distBD;
        cx = xm + h * (dy - by) / distBD;
        cy = ym - h * (dx - bx) / distBD;
      }

      // Coupler midpoint locus path
      const mx = (bx + cx) / 2, my = (by + cy) / 2;
      tracePts.push({ x: mx, y: my });
      if (tracePts.length > 140) tracePts.shift();

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      tracePts.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();

      // Ground, Crank, Coupler, Rocker
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(dx, dy); ctx.stroke();

      ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();

      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(cx, cy); ctx.stroke();

      ctx.strokeStyle = '#34d399';
      ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(cx, cy); ctx.stroke();

      // Instantaneous Crank Tip Velocity Vector
      const vx = -Math.sin(linkageAngle) * 32;
      const vy = -Math.cos(linkageAngle) * 32;
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + vx, by + vy); ctx.stroke();

      new Array([ax, ay], [bx, by], [cx, cy], [dx, dy]).forEach(([jx, jy]) => {
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(jx, jy, 5, 0, Math.PI * 2); ctx.fill();
      });

      ctx.fillStyle = isGrashof ? '#34d399' : '#fb7185';
      ctx.font = '12px JetBrains Mono, monospace';
      ctx.fillText(
        isGrashof
          ? 'REGIME: GRASHOF CRANK-ROCKER (s + l <= p + q)'
          : 'REGIME: NON-GRASHOF TRIPLE ROCKER (s + l > p + q)',
        16, 24
      );
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10.5px JetBrains Mono, monospace';
      ctx.fillText('YELLOW TRACE: Coupler Locus   |   RED VECTOR: Crank Tip Velocity', 16, 42);

      linkageAngle += 0.025;
      simAnimFrame = requestAnimationFrame(animateLinkage);
    }
    animateLinkage();
    return;
  }

  if (type === 'rc_circuit') {
    const canvas = document.createElement('canvas');
    canvas.width = 620;
    canvas.height = 240;
    canvas.style.width = '100%';
    box.appendChild(canvas);
    centerEl.prepend(box);

    const ctx = canvas.getContext('2d');
    let phase = 0;

    function animateRc() {
      if (!document.body.contains(canvas)) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const Vs = simState.vs || 12;
      const R = simState.res || 5;
      const C = simState.cap || 10;
      const tauMs = R * C;

      // Schematic loop
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.strokeRect(40, 50, 190, 140);

      // Animated electron pulses around loop
      const pulsePos = (phase % 100) / 100;
      const pxLoop = 40 + pulsePos * 190;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(pxLoop, 50, 4, 0, Math.PI * 2); ctx.fill();

      // Battery, Resistor & Capacitor
      ctx.fillStyle = '#0a0e17';
      ctx.fillRect(30, 95, 20, 45);
      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(26, 110); ctx.lineTo(54, 110); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(33, 124); ctx.lineTo(47, 124); ctx.stroke();

      ctx.fillStyle = '#0a0e17';
      ctx.fillRect(95, 40, 75, 20);
      ctx.strokeStyle = '#22d3ee';
      ctx.beginPath();
      ctx.moveTo(95, 50); ctx.lineTo(105, 42); ctx.lineTo(118, 58);
      ctx.lineTo(131, 42); ctx.lineTo(144, 58); ctx.lineTo(157, 42); ctx.lineTo(170, 50);
      ctx.stroke();

      ctx.fillStyle = '#0a0e17';
      ctx.fillRect(215, 102, 30, 32);
      ctx.strokeStyle = '#34d399';
      ctx.beginPath(); ctx.moveTo(212, 112); ctx.lineTo(248, 112); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(212, 124); ctx.lineTo(248, 124); ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText('Vs=' + Vs + 'V', 58, 122);
      ctx.fillText('R=' + R + 'k', 112, 32);
      ctx.fillText('C=' + C + 'uF', 155, 122);

      // Exponential Charging Plot
      const gx = 295, gy = 190, gw = 290, gh = 140;
      ctx.strokeStyle = '#475569';
      ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();

      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let px = 0; px <= gw; px += 4) {
        const tRatio = (px / gw) * 5;
        const vNorm = 1 - Math.exp(-tRatio);
        const py = gy - vNorm * (gh - 16);
        if (px === 0) ctx.moveTo(gx + px, py); else ctx.lineTo(gx + px, py);
      }
      ctx.stroke();

      // Animated tracking dot along curve
      const curRatio = ((phase * 0.6) % 500) / 100;
      const dotX = gx + (curRatio / 5) * gw;
      const dotY = gy - (1 - Math.exp(-curRatio)) * (gh - 16);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(dotX, dotY, 4.5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#22d3ee';
      ctx.fillText('TIME CONSTANT tau = R*C = ' + tauMs + ' ms', gx, 28);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('At 1*tau (' + tauMs + ' ms): v_C = ' + (Vs * 0.632).toFixed(2) + ' V', gx, 44);

      phase += 1.2;
      simAnimFrame = requestAnimationFrame(animateRc);
    }
    animateRc();
    return;
  }

  if (type === 'thermo_cycle') {
    const canvas = document.createElement('canvas');
    canvas.width = 620;
    canvas.height = 235;
    canvas.style.width = '100%';
    box.appendChild(canvas);
    centerEl.prepend(box);

    const ctx = canvas.getContext('2d');
    let cycleT = 0;

    function animateThermo() {
      if (!document.body.contains(canvas)) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const tH = simState.tHot || 850;
      const tL = simState.tCold || 310;
      const qIn = simState.qIn || 1500;
      const eta = Math.max(0, 1 - tL / tH);
      const wNet = qIn * eta;

      // T-s Axes & Vapor Dome
      ctx.strokeStyle = '#475569';
      ctx.beginPath(); ctx.moveTo(55, 35); ctx.lineTo(55, 200); ctx.lineTo(310, 200); ctx.stroke();

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(75, 198);
      ctx.quadraticCurveTo(185, 32, 295, 198);
      ctx.stroke();

      const yH = 195 - ((tH - 250) / 1000) * 140;
      const yL = 195 - ((tL - 250) / 1000) * 140;
      const x1 = 135, x2 = 235;

      ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
      ctx.strokeStyle = '#fbbf24';
      ctx.fillRect(x1, yH, x2 - x1, yL - yH);
      ctx.strokeRect(x1, yH, x2 - x1, yL - yH);

      // Animated Working Fluid Particle Orbiting Cycle 1 -> 2 -> 3 -> 4
      const seg = Math.floor(cycleT) % 4;
      const frac = cycleT - Math.floor(cycleT);
      let px = x1, py = yL;
      if (seg === 0) { px = x1; py = yL - frac * (yL - yH); }
      else if (seg === 1) { px = x1 + frac * (x2 - x1); py = yH; }
      else if (seg === 2) { px = x2; py = yH + frac * (yL - yH); }
      else { px = x2 - frac * (x2 - x1); py = yL; }

      ctx.fillStyle = '#34d399';
      ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '12px JetBrains Mono, monospace';
      ctx.fillText('T-s VAPOR DOME & LIVE CYCLE STATE', 45, 22);
      ctx.fillStyle = '#34d399';
      ctx.fillText('CARNOT EFFICIENCY: ' + (eta * 100).toFixed(1) + '%', 335, 72);
      ctx.fillStyle = '#22d3ee';
      ctx.fillText('NET WORK OUTPUT:   ' + wNet.toFixed(1) + ' kW', 335, 102);
      ctx.fillStyle = '#fb7185';
      ctx.fillText('HEAT REJECTED:     ' + (qIn - wNet).toFixed(1) + ' kW', 335, 132);
      ctx.fillStyle = '#fbbf24';
      ctx.font = '10.5px JetBrains Mono, monospace';
      ctx.fillText('ACTIVE STAGE: ' + new Array('1→2 PUMP/COMP', '2→3 BOILER Q_IN', '3→4 TURBINE W_OUT', '4→1 CONDENSER')[seg], 335, 165);

      cycleT += 0.025;
      simAnimFrame = requestAnimationFrame(animateThermo);
    }
    animateThermo();
    return;
  }

  if (type === 'matrix_2d') {
    const canvas = document.createElement('canvas');
    canvas.width = 620;
    canvas.height = 230;
    canvas.style.width = '100%';
    box.appendChild(canvas);
    centerEl.prepend(box);

    const ctx = canvas.getContext('2d');
    const a11 = simState.m11 ?? 1.5, a12 = simState.m12 ?? 0.5;
    const a21 = simState.m21 ?? 0.0, a22 = simState.m22 ?? 1.2;
    const det = a11 * a22 - a12 * a21;
    const trace = a11 + a22;

    const ox = 180, oy = 135, scale = 42;
    ctx.strokeStyle = '#1e293b';
    ctx.beginPath(); ctx.moveTo(40, oy); ctx.lineTo(320, oy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ox, 25); ctx.lineTo(ox, 210); ctx.stroke();

    const ix = ox + a11 * scale, iy = oy - a21 * scale;
    const jx = ox + a12 * scale, jy = oy - a22 * scale;
    const sumX = ox + (a11 + a12) * scale, sumY = oy - (a21 + a22) * scale;

    ctx.fillStyle = 'rgba(34, 211, 238, 0.18)';
    ctx.strokeStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(ox, oy); ctx.lineTo(ix, iy); ctx.lineTo(sumX, sumY); ctx.lineTo(jx, jy);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '12px JetBrains Mono, monospace';
    ctx.fillText('DET(A) AREA SCALE: ' + det.toFixed(2), 360, 75);
    ctx.fillText('TRACE(A) EIG SUM:  ' + trace.toFixed(2), 360, 105);
    ctx.fillStyle = Math.abs(det) < 0.05 ? '#fb7185' : '#34d399';
    ctx.fillText(Math.abs(det) < 0.05 ? 'SINGULAR (COLLAPSED)' : 'INVERTIBLE BASIS', 360, 135);
    return;
  }

  if (type === 'script_inspector' || type === 'schematic_board') {
    const cards = currentMod.simConfig.cards || new Array(
      { glyph: '──| |──', phonetic: 'Capacitor (Equal Plates)', note: 'Stores electrostatic energy; current i = C * dv/dt.' },
      { glyph: '──|>|──', phonetic: 'PN Junction Diode', note: 'Conducts forward current in arrow direction; blocks reverse.' },
      { glyph: '──><──', phonetic: 'P&ID Gate Valve', note: 'Full-bore isolation valve (open or closed service).' },
      { glyph: '[⊥ | 0.05 | A]', phonetic: 'GD&T Perpendicularity', note: 'Controls 90-degree orientation to Datum Plane A.' },
      { glyph: '[⌖ | 0.02 | A | B]', phonetic: 'GD&T True Position', note: 'Defines cylindrical tolerance zone around exact theoretical center.' }
    );
    const idx = ((simState.cardIdx || simState.symIdx || 1) - 1) % cards.length;
    const item = cards[idx];

    const big = document.createElement('div');
    big.className = 'mono text-cyan';
    big.style.fontSize = '34px'; big.style.fontWeight = '800'; big.style.textAlign = 'center'; big.style.padding = '18px 0';
    big.textContent = item.glyph;

    const sub = document.createElement('div');
    sub.className = 'mono text-amber';
    sub.style.fontSize = '13px'; sub.style.textAlign = 'center'; sub.style.marginBottom = '8px';
    sub.textContent = item.phonetic;

    const desc = document.createElement('div');
    desc.className = 'text-secondary';
    desc.style.fontSize = '13px'; desc.style.textAlign = 'center';
    desc.textContent = item.note;

    box.append(big, sub, desc);
    centerEl.prepend(box);
  }
}


/* ==========================================================================
   FREE-PLAY 8x8 CHESS ENGINE (LEGAL MOVES + AI) & ACOUSTIC PIANO STAFF
   ========================================================================== */

let chessBoardState = {};
let chessSelectedSq = null;
let chessLegalTargets = new Array();
let chessPlayerSide = 'w';
let chessDifficulty = 'club';
let chessOpeningIdx = 0;
let chessMoveLog = new Array();
let chessLastFrom = null;
let chessLastTo = null;
let chessStatusMsg = 'White to move — Play freely';
let chessSubMsg = 'Click any piece to see legal moves.';

const SVG_PIECES = {
  wK: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#ffffff" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/></g></svg>',
  wQ: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#ffffff" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/></g></svg>',
  wR: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#ffffff" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/></g></svg>',
  wB: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#ffffff" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.2"/></g></svg>',
  wN: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#ffffff" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/></g></svg>',
  wP: '<svg viewBox="0 0 45 45" width="40" height="40"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/></svg>',
  bK: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#090d16" stroke="#e2e8f0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/></g></svg>',
  bQ: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#090d16" stroke="#e2e8f0" stroke-width="1.4" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/></g></svg>',
  bR: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#090d16" stroke="#e2e8f0" stroke-width="1.4" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/></g></svg>',
  bB: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#090d16" stroke="#e2e8f0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.2"/></g></svg>',
  bN: '<svg viewBox="0 0 45 45" width="40" height="40"><g fill="#090d16" stroke="#e2e8f0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/></g></svg>',
  bP: '<svg viewBox="0 0 45 45" width="40" height="40"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#090d16" stroke="#e2e8f0" stroke-width="1.4" stroke-linecap="round"/></svg>'
};
function sqToCoords(sq) {
  return { f: sq.charCodeAt(0) - 97, r: parseInt(sq[1], 10) - 1 };
}

function coordsToSq(f, r) {
  if (f < 0 || f > 7 || r < 0 || r > 7) return null;
  return String.fromCharCode(97 + f) + (r + 1);
}

function getPseudoMoves(board, sq) {
  const p = board[sq];
  if (!p) return new Array();
  const color = p[0];
  const type = p[1];
  const { f, r } = sqToCoords(sq);
  const moves = new Array();

  const addIfValid = (nf, nr) => {
    const tSq = coordsToSq(nf, nr);
    if (!tSq) return false;
    const occ = board[tSq];
    if (!occ) { moves.push(tSq); return true; }
    if (occ[0] !== color) moves.push(tSq);
    return false;
  };

  if (type === 'P') {
    const dir = color === 'w' ? 1 : -1;
    const startRank = color === 'w' ? 1 : 6;
    const fwd1 = coordsToSq(f, r + dir);
    if (fwd1 && !board[fwd1]) {
      moves.push(fwd1);
      const fwd2 = coordsToSq(f, r + 2 * dir);
      if (r === startRank && fwd2 && !board[fwd2]) moves.push(fwd2);
    }
    new Array(-1, 1).forEach(df => {
      const capSq = coordsToSq(f + df, r + dir);
      if (capSq && board[capSq] && board[capSq][0] !== color) moves.push(capSq);
    });
  } else if (type === 'N') {
    new Array(new Array(1,2), new Array(2,1), new Array(-1,2), new Array(-2,1), new Array(1,-2), new Array(2,-1), new Array(-1,-2), new Array(-2,-1)).forEach(([df, dr]) => addIfValid(f + df, r + dr));
  } else if (type === 'K') {
    for (let df = -1; df <= 1; df++) {
      for (let dr = -1; dr <= 1; dr++) {
        if (df !== 0 || dr !== 0) addIfValid(f + df, r + dr);
      }
    }
    if (color === 'w' && sq === 'e1' && !board['f1'] && !board['g1'] && board['h1'] === 'wR') moves.push('g1');
    if (color === 'b' && sq === 'e8' && !board['f8'] && !board['g8'] && board['h8'] === 'bR') moves.push('g8');
  } else {
    const dirs = new Array();
    if (type === 'R' || type === 'Q') dirs.push(new Array(1,0), new Array(-1,0), new Array(0,1), new Array(0,-1));
    if (type === 'B' || type === 'Q') dirs.push(new Array(1,1), new Array(1,-1), new Array(-1,1), new Array(-1,-1));
    dirs.forEach(([df, dr]) => {
      for (let step = 1; step < 8; step++) {
        if (!addIfValid(f + df * step, r + dr * step)) break;
      }
    });
  }
  return moves;
}

function isKingInCheck(board, side) {
  const kingCode = side + 'K';
  const kingSq = Object.keys(board).find(sq => board[sq] === kingCode);
  if (!kingSq) return true;
  const oppSide = side === 'w' ? 'b' : 'w';
  return Object.keys(board).some(sq => {
    if (board[sq] && board[sq][0] === oppSide) {
      return getPseudoMoves(board, sq).includes(kingSq);
    }
    return false;
  });
}

function getStrictLegalMoves(board, sq) {
  const p = board[sq];
  if (!p) return new Array();
  const side = p[0];
  return getPseudoMoves(board, sq).filter(to => {
    const copy = Object.assign({}, board);
    delete copy[sq];
    copy[to] = p;
    return !isKingInCheck(copy, side);
  });
}

function getAllSideMoves(board, side) {
  const all = new Array();
  Object.keys(board).forEach(sq => {
    if (board[sq] && board[sq][0] === side) {
      getStrictLegalMoves(board, sq).forEach(to => all.push({ from: sq, to }));
    }
  });
  return all;
}

const PIECE_VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

function pickAiReply(aiSide) {
  const moves = getAllSideMoves(chessBoardState, aiSide);
  if (!moves.length) return null;

  let bestScore = -999999;
  let bestMoves = new Array();

  moves.forEach(mv => {
    const target = chessBoardState[mv.to];
    let score = Math.random() * (chessDifficulty === 'master' ? 12 : 45);
    if (target) score += PIECE_VAL[target[1]] * 10;
    if (new Array('d4','e4','d5','e5').includes(mv.to)) score += 35;
    if (new Array('c3','f3','c6','f6').includes(mv.to)) score += 20;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = new Array(mv);
    } else if (Math.abs(score - bestScore) < 5) {
      bestMoves.push(mv);
    }
  });
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

function initChessSession() {
  chessBoardState = {
    a8: 'bR', b8: 'bN', c8: 'bB', d8: 'bQ', e8: 'bK', f8: 'bB', g8: 'bN', h8: 'bR',
    a7: 'bP', b7: 'bP', c7: 'bP', d7: 'bP', e7: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
    a2: 'wP', b2: 'wP', c2: 'wP', d2: 'wP', e2: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
    a1: 'wR', b1: 'wN', c1: 'wB', d1: 'wQ', e1: 'wK', f1: 'wB', g1: 'wN', h1: 'wR'
  };
  chessSelectedSq = null;
  chessLegalTargets = new Array();
  chessMoveLog = new Array();
  chessLastFrom = null;
  chessLastTo = null;

  if (chessPlayerSide === 'b') {
    const aiFirst = pickAiReply('w');
    if (aiFirst) {
      executeChessMove(aiFirst.from, aiFirst.to);
      chessMoveLog.push('1. ' + aiFirst.from + '-' + aiFirst.to);
    }
    chessStatusMsg = 'Black to move — Play freely';
  } else {
    chessStatusMsg = 'White to move — Play freely';
  }
  const op = currentMod.simConfig.openings[chessOpeningIdx];
  chessSubMsg = 'Target Theory: ' + op.name + ' (' + op.eco + ')';
}

function executeChessMove(from, to) {
  const piece = chessBoardState[from];
  if (!piece) return;
  delete chessBoardState[from];
  if (piece === 'wP' && to[1] === '8') chessBoardState[to] = 'wQ';
  else if (piece === 'bP' && to[1] === '1') chessBoardState[to] = 'bQ';
  else chessBoardState[to] = piece;

  if (piece === 'wK' && from === 'e1' && to === 'g1') { delete chessBoardState['h1']; chessBoardState['f1'] = 'wR'; }
  if (piece === 'bK' && from === 'e8' && to === 'g8') { delete chessBoardState['h8']; chessBoardState['f8'] = 'bR'; }
  chessLastFrom = from;
  chessLastTo = to;
}

function renderChessWorkspace(leftEl, centerEl, rightEl) {
  const op = currentMod.simConfig.openings[chessOpeningIdx];

  const logBox = document.createElement('div');
  logBox.className = 'ws-panel-box';
  const lHdr = document.createElement('span'); lHdr.className = 'ws-label'; lHdr.textContent = 'LIVE MOVE LOG';
  const movesDiv = document.createElement('div');
  movesDiv.className = 'mono text-secondary';
  movesDiv.style.fontSize = '12px';
  movesDiv.style.lineHeight = '1.8';
  movesDiv.textContent = chessMoveLog.length ? chessMoveLog.join('  ') : 'No moves played yet.';
  logBox.append(lHdr, movesDiv);
  leftEl.appendChild(logBox);

  const hdr = document.createElement('div');
  hdr.style.textAlign = 'center';
  const bigMsg = document.createElement('div');
  bigMsg.style.fontSize = '22px';
  bigMsg.style.fontWeight = '900';
  bigMsg.textContent = chessStatusMsg;
  const subMsg = document.createElement('div');
  subMsg.className = 'mono text-cyan';
  subMsg.style.fontSize = '12px';
  subMsg.style.marginTop = '4px';
  subMsg.textContent = chessSubMsg;
  hdr.append(bigMsg, subMsg);
  centerEl.appendChild(hdr);

  const boardEl = document.createElement('div');
  boardEl.className = 'chess-board';

  const files = chessPlayerSide === 'b' ? new Array('h','g','f','e','d','c','b','a') : new Array('a','b','c','d','e','f','g','h');
  const ranks = chessPlayerSide === 'b' ? new Array('1','2','3','4','5','6','7','8') : new Array('8','7','6','5','4','3','2','1');

  ranks.forEach((rk, rIdx) => {
    files.forEach((fl, fIdx) => {
      const sqName = fl + rk;
      const sq = document.createElement('div');
      sq.className = 'chess-sq ' + ((rIdx + fIdx) % 2 === 0 ? 'light' : 'dark');
      if (chessSelectedSq === sqName) sq.classList.add('selected');
      if (chessLastFrom === sqName || chessLastTo === sqName) sq.classList.add('last-move');
      if (chessLegalTargets.includes(sqName)) {
        sq.classList.add(chessBoardState[sqName] ? 'legal-capture' : 'legal-dot');
      }
      const pCode = chessBoardState[sqName];
      if (pCode) sq.innerHTML = SVG_PIECES[pCode];
      sq.onclick = () => handleChessSquareClick(sqName);
      boardEl.appendChild(sq);
    });
  });
  centerEl.appendChild(boardEl);

  const newBtn = document.createElement('button');
  newBtn.className = 'btn-primary';
  newBtn.textContent = 'NEW GAME';
  newBtn.onclick = () => { initChessSession(); renderWorkspace(); };
  centerEl.appendChild(newBtn);

  // Right Controls: Side, Difficulty & Reference Openings
  const ctrlBox = document.createElement('div');
  ctrlBox.className = 'ws-panel-box';

  const sideLbl = document.createElement('span'); sideLbl.className = 'ws-label'; sideLbl.textContent = 'PLAY AS';
  const sideRow = document.createElement('div'); sideRow.className = 'ws-control-group'; sideRow.style.marginBottom = '14px';
  new Array({ id: 'w', label: 'White' }, { id: 'b', label: 'Black' }).forEach(s => {
    const b = document.createElement('button');
    if (chessPlayerSide === s.id) b.className = 'btn-primary';
    b.textContent = s.label;
    b.onclick = () => { chessPlayerSide = s.id; initChessSession(); renderWorkspace(); };
    sideRow.appendChild(b);
  });

  const diffLbl = document.createElement('span'); diffLbl.className = 'ws-label'; diffLbl.textContent = 'AI STRENGTH';
  const diffRow = document.createElement('div'); diffRow.className = 'ws-control-group'; diffRow.style.marginBottom = '14px';
  new Array({ id: 'club', label: 'Club' }, { id: 'master', label: 'Master' }).forEach(df => {
    const b = document.createElement('button');
    if (chessDifficulty === df.id) b.className = 'btn-primary';
    b.textContent = df.label;
    b.onclick = () => { chessDifficulty = df.id; renderWorkspace(); };
    diffRow.appendChild(b);
  });

  const opLbl = document.createElement('span'); opLbl.className = 'ws-label'; opLbl.textContent = 'REFERENCE LINES';
  ctrlBox.append(sideLbl, sideRow, diffLbl, diffRow, opLbl);

  currentMod.simConfig.openings.forEach((item, idx) => {
    const b = document.createElement('button');
    b.style.width = '100%'; b.style.textAlign = 'left'; b.style.marginBottom = '6px';
    if (idx === chessOpeningIdx) b.className = 'btn-outline-cyan';
    b.textContent = item.eco + ' // ' + item.name;
    b.onclick = () => { chessOpeningIdx = idx; initChessSession(); renderWorkspace(); };
    ctrlBox.appendChild(b);
  });
  rightEl.appendChild(ctrlBox);
}

function handleChessSquareClick(sqName) {
  const clickedPiece = chessBoardState[sqName];
  if (clickedPiece && clickedPiece.startsWith(chessPlayerSide)) {
    chessSelectedSq = sqName;
    chessLegalTargets = getStrictLegalMoves(chessBoardState, sqName);
    renderWorkspace();
    return;
  }

  if (chessSelectedSq && chessLegalTargets.includes(sqName)) {
    executeChessMove(chessSelectedSq, sqName);
    chessMoveLog.push(chessSelectedSq + '-' + sqName);
    chessSelectedSq = null;
    chessLegalTargets = new Array();
    runStreak++;

    const aiSide = chessPlayerSide === 'w' ? 'b' : 'w';
    const aiReply = pickAiReply(aiSide);
    if (aiReply) {
      executeChessMove(aiReply.from, aiReply.to);
      chessMoveLog.push(aiReply.from + '-' + aiReply.to);

      const playerMovesLeft = getAllSideMoves(chessBoardState, chessPlayerSide);
      if (playerMovesLeft.length === 0) {
        chessStatusMsg = isKingInCheck(chessBoardState, chessPlayerSide)
          ? 'CHECKMATE — AI WINS'
          : 'STALEMATE — DRAW';
        chessSubMsg = 'Click NEW GAME to play again.';
      } else if (isKingInCheck(chessBoardState, chessPlayerSide)) {
        chessStatusMsg = 'CHECK! Defend your King';
        chessSubMsg = 'Last AI move: ' + aiReply.from + ' → ' + aiReply.to;
      } else {
        chessStatusMsg = 'Your move — Play freely';
        chessSubMsg = 'Last AI move: ' + aiReply.from + ' → ' + aiReply.to;
      }
    } else {
      chessStatusMsg = isKingInCheck(chessBoardState, aiSide)
        ? 'CHECKMATE — YOU WIN!'
        : 'STALEMATE — DRAW';
      chessSubMsg = 'Click NEW GAME to play again.';
    }

    if (typeof logTelemetryRun === 'function') {
      logTelemetryRun('Languages & Hobbies', 1, false, 100, runStreak);
    }
    renderWorkspace();
  }
}
/* ==========================================================================
   PHYSICAL-MODELING ACOUSTIC PIANO & 2-OCTAVE STAFF WORKSTATION (H002)
   ========================================================================== */

let audioCtx = null;

function playAcousticPiano(freq) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const sampleRate = audioCtx.sampleRate;
  const duration = 2.2;
  const totalSamples = Math.floor(sampleRate * duration);
  const buffer = audioCtx.createBuffer(1, totalSamples, sampleRate);
  const data = buffer.getChannelData(0);

  const delaySamples = Math.max(2, Math.round(sampleRate / freq));
  const ring = new Float32Array(delaySamples);

  for (let i = 0; i < delaySamples; i++) {
    const phase = i / delaySamples;
    const hammer = Math.sin(phase * Math.PI) * 0.65;
    const feltNoise = (Math.random() * 2 - 1) * 0.35;
    ring[i] = hammer + feltNoise;
  }

  const decay = Math.min(0.9978, 0.9945 + (260 / Math.max(freq, 100)) * 0.0018);
  let ptr = 0;

  for (let i = 0; i < totalSamples; i++) {
    const nextPtr = (ptr + 1) % delaySamples;
    const filtered = 0.5 * (ring[ptr] + ring[nextPtr]) * decay;
    ring[ptr] = filtered;
    const body = Math.sin((2 * Math.PI * freq * i) / sampleRate) * Math.exp(-i / (sampleRate * 0.85)) * 0.14;
    data[i] = (filtered * 0.75 + body) * Math.min(1, i / 120);
    ptr = nextPtr;
  }

  const source = audioCtx.createBufferSource();
  source.buffer = buffer;

  const bodyFilter = audioCtx.createBiquadFilter();
  bodyFilter.type = 'lowpass';
  bodyFilter.frequency.setValueAtTime(Math.min(4200, freq * 8), audioCtx.currentTime);

  source.connect(bodyFilter);
  bodyFilter.connect(audioCtx.destination);
  source.start();
}

const origDrawSim2 = drawInteractiveSim;
drawInteractiveSim = function(centerEl) {
  if (currentMod && currentMod.simConfig && currentMod.simConfig.type === 'piano_staff') {
    stopSimAnimation();
    const box = document.createElement('div');
    box.className = 'hud-box';
    box.style.width = '100%';
    box.style.maxWidth = '740px';
    box.style.display = 'flex';
    box.style.flexDirection = 'column';
    box.style.alignItems = 'center';

    const readout = document.createElement('div');
    readout.className = 'mono text-cyan';
    readout.style.fontSize = '13px';
    readout.style.marginBottom = '10px';
    readout.textContent = 'ACOUSTIC PIANO & TREBLE STAFF — PLAY KEYS OR TRIGGER CHORDS';

    const staffCanvas = document.createElement('canvas');
    staffCanvas.width = 460;
    staffCanvas.height = 115;
    staffCanvas.style.marginBottom = '10px';

    const drawStaff = (activeNotes) => {
      const sctx = staffCanvas.getContext('2d');
      sctx.clearRect(0, 0, 460, 115);
      sctx.strokeStyle = '#64748b';
      sctx.lineWidth = 1.2;
      for (let i = 0; i < 5; i++) {
        const y = 32 + i * 12;
        sctx.beginPath(); sctx.moveTo(60, y); sctx.lineTo(400, y); sctx.stroke();
      }
      sctx.fillStyle = '#22d3ee';
      sctx.font = '36px serif';
      sctx.fillText('𝄞', 72, 76);

      (activeNotes || []).forEach((n, idx) => {
        const nx = 180 + idx * 36;
        if (n.y >= 90 || n.y <= 22) {
          sctx.strokeStyle = '#fbbf24';
          sctx.beginPath(); sctx.moveTo(nx - 16, n.y); sctx.lineTo(nx + 16, n.y); sctx.stroke();
        }
        sctx.fillStyle = '#fbbf24';
        sctx.beginPath();
        sctx.ellipse(nx, n.y, 7.5, 5.5, -0.25, 0, Math.PI * 2);
        sctx.fill();
        if (n.black) {
          sctx.font = '14px JetBrains Mono, monospace';
          sctx.fillText('#', nx - 20, n.y + 5);
        }
      });
    };
    drawStaff([]);

    const keysWrap = document.createElement('div');
    keysWrap.className = 'piano-keys';
    keysWrap.style.overflowX = 'auto';

    const notes = new Array(
      { name: 'C4', freq: 261.63, black: false, y: 92 }, { name: 'C#4', freq: 277.18, black: true, y: 92 },
      { name: 'D4', freq: 293.66, black: false, y: 86 }, { name: 'D#4', freq: 311.13, black: true, y: 86 },
      { name: 'E4', freq: 329.63, black: false, y: 80 }, { name: 'F4', freq: 349.23, black: false, y: 74 },
      { name: 'F#4', freq: 369.99, black: true, y: 74 }, { name: 'G4', freq: 392.00, black: false, y: 68 },
      { name: 'G#4', freq: 415.30, black: true, y: 68 }, { name: 'A4', freq: 440.00, black: false, y: 62 },
      { name: 'A#4', freq: 466.16, black: true, y: 62 }, { name: 'B4', freq: 493.88, black: false, y: 56 },
      { name: 'C5', freq: 523.25, black: false, y: 50 }, { name: 'C#5', freq: 554.37, black: true, y: 50 },
      { name: 'D5', freq: 587.33, black: false, y: 44 }, { name: 'D#5', freq: 622.25, black: true, y: 44 },
      { name: 'E5', freq: 659.25, black: false, y: 38 }, { name: 'F5', freq: 698.46, black: false, y: 32 },
      { name: 'G5', freq: 783.99, black: false, y: 26 }
    );

    const keyEls = {};
    notes.forEach(n => {
      const k = document.createElement('div');
      k.className = n.black ? 'piano-black' : 'piano-white';
      k.style.width = n.black ? '24px' : '38px';
      if (n.black) { k.style.marginLeft = '-12px'; k.style.marginRight = '-12px'; }
      k.textContent = n.name;
      k.onclick = () => {
        playAcousticPiano(n.freq);
        drawStaff([n]);
        readout.textContent = 'PITCH: ' + n.name + '  //  ' + n.freq.toFixed(2) + ' Hz';
        k.classList.add('active-key');
        setTimeout(() => k.classList.remove('active-key'), 260);
      };
      keyEls[n.name] = k;
      keysWrap.appendChild(k);
    });

    const chordRow = document.createElement('div');
    chordRow.style.display = 'flex';
    chordRow.style.flexWrap = 'wrap';
    chordRow.style.gap = '8px';
    chordRow.style.marginTop = '14px';

    const chords = new Array(
      { label: 'C Major (1-3-5)', keys: ['C4', 'E4', 'G4'] },
      { label: 'F# Minor (1-b3-5)', keys: ['F#4', 'A4', 'C#5'] },
      { label: 'G Dominant 7 (1-3-5-b7)', keys: ['G4', 'B4', 'D5', 'F5'] },
      { label: 'A Minor 7 (1-b3-5-b7)', keys: ['A4', 'C5', 'E5', 'G5'] }
    );

    chords.forEach(ch => {
      const cb = document.createElement('button');
      cb.className = 'btn-outline-cyan';
      cb.style.padding = '5px 10px';
      cb.style.fontSize = '11px';
      cb.textContent = '▶ ' + ch.label;
      cb.onclick = () => {
        const matched = notes.filter(n => ch.keys.includes(n.name));
        matched.forEach((n, idx) => {
          setTimeout(() => {
            playAcousticPiano(n.freq);
            if (keyEls[n.name]) {
              keyEls[n.name].classList.add('active-key');
              setTimeout(() => keyEls[n.name].classList.remove('active-key'), 450);
            }
          }, idx * 90);
        });
        drawStaff(matched);
        readout.textContent = 'VOICING: ' + ch.label + ' (' + ch.keys.join(' - ') + ')';
      };
      chordRow.appendChild(cb);
    });

    box.append(readout, staffCanvas, keysWrap, chordRow);
    centerEl.appendChild(box);
    return;
  }
  origDrawSim2(centerEl);
};

renderLabGrid('all');
if (typeof renderTelemetry === 'function') renderTelemetry();
/* ==========================================================================
   E004 // 3D Linear Algebra & Vector Calculus Interactive Engine
   Drop-in auto-mounting upgrade (Matrix Transform + Eigenvectors + 3D Field)
   ========================================================================== */
(function () {
  'use strict';

  const PRESETS = {
    shear: {
      label: '3D Shear + Stretch',
      m: [[1.6, 0.7, 0.2], [0.2, 1.3, -0.3], [0.0, 0.3, 0.9]],
      field: 'swirl'
    },
    diag: {
      label: 'Pure Eigen-Scale',
      m: [[1.8, 0.0, 0.0], [0.0, 0.6, 0.0], [0.0, 0.0, 1.4]],
      field: 'saddle'
    },
    rot: {
      label: 'Z-Axis Rotation + Z-Boost',
      m: [[0.7, -0.7, 0.0], [0.7, 0.7, 0.0], [0.0, 0.0, 1.3]],
      field: 'helix'
    },
    singular: {
      label: 'Rank-2 Collapse (det=0)',
      m: [[1.2, 0.6, 0.4], [0.6, 0.3, 0.2], [0.2, 0.4, 1.1]],
      field: 'sink'
    }
  };

  let st = {
    mode: 'matrix', // 'matrix' | 'field'
    preset: 'shear',
    m: [[1.6, 0.7, 0.2], [0.2, 1.3, -0.3], [0.0, 0.3, 0.9]],
    t: 1.0,
    autoPulse: true,
    pulseDir: 1,
    yaw: 0.62,
    pitch: 0.38,
    dragging: false,
    lx: 0,
    ly: 0,
    particles: [],
    raf: null
  };

  function initParticles() {
    st.particles = [];
    for (let i = 0; i < 95; i++) {
      st.particles.push({
        x: (Math.random() * 2 - 1) * 1.4,
        y: (Math.random() * 2 - 1) * 1.4,
        z: (Math.random() * 2 - 1) * 1.4,
        age: Math.random() * 100
      });
    }
  }

  function matVec(A, v) {
    return [
      A[0][0] * v[0] + A[0][1] * v[1] + A[0][2] * v[2],
      A[1][0] * v[0] + A[1][1] * v[1] + A[1][2] * v[2],
      A[2][0] * v[0] + A[2][1] * v[1] + A[2][2] * v[2]
    ];
  }

  function det3(A) {
    return (
      A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) -
      A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) +
      A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0])
    );
  }

  // Power-iteration + deflation to extract dominant real eigenpairs cleanly
  function findRealEigenpairs(A) {
    const pairs = [];
    let B = A.map(r => r.slice());

    for (let k = 0; k < 3; k++) {
      let v = [0.577 + k * 0.21, 0.577 - k * 0.13, 0.577 + k * 0.09];
      let norm = Math.hypot(v[0], v[1], v[2]) || 1;
      v = v.map(x => x / norm);

      for (let iter = 0; iter < 40; iter++) {
        const w = matVec(B, v);
        norm = Math.hypot(w[0], w[1], w[2]);
        if (norm < 1e-7) break;
        v = w.map(x => x / norm);
      }

      const Av = matVec(A, v);
      const lambda = v[0] * Av[0] + v[1] * Av[1] + v[2] * Av[2];
      const residual = Math.hypot(Av[0] - lambda * v[0], Av[1] - lambda * v[1], Av[2] - lambda * v[2]);

      if (residual < 0.08 && Math.abs(lambda) > 0.05) {
        const dup = pairs.some(p => Math.abs(Math.abs(p.v[0] * v[0] + p.v[1] * v[1] + p.v[2] * v[2]) - 1) < 0.05);
        if (!dup) {
          pairs.push({ lambda, v });
          // Hotelling deflation for next distinct mode
          for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
              B[r][c] -= lambda * v[r] * v[c];
            }
          }
        }
      }
    }
    return pairs;
  }

  function project3D(pt, w, h) {
    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw);
    const cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
    // Rotate around Z (yaw), then tilt X (pitch)
    const x1 = pt[0] * cy - pt[1] * sy;
    const y1 = pt[0] * sy + pt[1] * cy;
    const z1 = pt[2];

    const y2 = y1 * cp - z1 * sp;
    const z2 = y1 * sp + z1 * cp;

    const scale = Math.min(w, h) * 0.24;
    const fov = 4.2 / (4.2 + y2 * 0.45);
    return {
      x: w * 0.5 + x1 * scale * fov,
      y: h * 0.52 - z2 * scale * fov,
      depth: y2
    };
  }

  function fieldVelocity(x, y, z, type) {
    if (type === 'saddle') return [0.9 * x, -0.9 * y, 0.35 * z];
    if (type === 'helix') return [-y * 1.1, x * 1.1, 0.55];
    if (type === 'sink') return [-0.7 * x - 0.5 * y, 0.5 * x - 0.7 * y, -0.5 * z];
    return [-y + 0.25 * z, x - 0.2 * z, 0.45 * Math.sin(x * 1.5) * Math.cos(y * 1.5)];
  }
  function mountE004Upgrade(canvas) {
    if (!canvas || canvas.dataset.e004Upgraded === 'true') return;
    canvas.dataset.e004Upgraded = 'true';
    initParticles();

    const host = canvas.parentElement;
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.3);border-radius:6px;padding:8px 10px;margin-bottom:8px;font-family:"JetBrains Mono",monospace;font-size:11px;color:#e2e8f0;';
    bar.innerHTML =
      '<div style="display:flex;gap:6px;align-items:center;">' +
        '<button id="e004-m-mat" style="background:#0284c7;border:1px solid #38bdf8;color:#fff;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">MATRIX & EIGEN</button>' +
        '<button id="e004-m-fld" style="background:rgba(30,41,59,0.9);border:1px solid rgba(56,189,248,0.3);color:#94a3b8;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">3D VECTOR FIELD</button>' +
      '</div>' +
      '<div style="display:flex;gap:6px;align-items:center;">' +
        '<select id="e004-preset" style="background:#0f172a;border:1px solid rgba(56,189,248,0.35);color:#38bdf8;padding:3px 6px;border-radius:4px;font-family:\'JetBrains Mono\',monospace;font-size:10px;">' +
          '<option value="shear">3D Shear + Stretch</option>' +
          '<option value="diag">Pure Eigen-Scale</option>' +
          '<option value="rot">Z-Rotation + Boost</option>' +
          '<option value="singular">Rank-2 Collapse (det=0)</option>' +
        '</select>' +
        '<button id="e004-pulse" style="background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#38bdf8;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">PAUSE t</button>' +
      '</div>';

    host.insertBefore(bar, canvas);

    const btnMat = bar.querySelector('#e004-m-mat');
    const btnFld = bar.querySelector('#e004-m-fld');
    const selPreset = bar.querySelector('#e004-preset');
    const btnPulse = bar.querySelector('#e004-pulse');

    btnMat.onclick = () => {
      st.mode = 'matrix';
      btnMat.style.background = '#0284c7';
      btnMat.style.color = '#fff';
      btnFld.style.background = 'rgba(30,41,59,0.9)';
      btnFld.style.color = '#94a3b8';
    };

    btnFld.onclick = () => {
      st.mode = 'field';
      btnFld.style.background = '#0284c7';
      btnFld.style.color = '#fff';
      btnMat.style.background = 'rgba(30,41,59,0.9)';
      btnMat.style.color = '#94a3b8';
    };

    selPreset.onchange = e => {
      st.preset = e.target.value;
      st.m = PRESETS[st.preset].m.map(r => r.slice());
      st.t = 0.0;
      st.autoPulse = true;
      btnPulse.textContent = 'PAUSE t';
    };

    btnPulse.onclick = () => {
      st.autoPulse = !st.autoPulse;
      btnPulse.textContent = st.autoPulse ? 'PAUSE t' : 'PLAY t';
    };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('mousedown', e => {
      st.dragging = true;
      st.lx = e.clientX;
      st.ly = e.clientY;
      canvas.style.cursor = 'grabbing';
    });
    window.addEventListener('mouseup', () => {
      st.dragging = false;
      canvas.style.cursor = 'grab';
    });
    canvas.addEventListener('mousemove', e => {
      if (!st.dragging) return;
      st.yaw += (e.clientX - st.lx) * 0.012;
      st.pitch = Math.max(-1.2, Math.min(1.2, st.pitch + (e.clientY - st.ly) * 0.012));
      st.lx = e.clientX;
      st.ly = e.clientY;
    });

    const ctx = canvas.getContext('2d');

    function drawArrow(p0, p1, color, lw, label) {
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();

      const ang = Math.atan2(p1.y - p0.y, p1.x - p0.x);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p1.x - 8 * Math.cos(ang - 0.4), p1.y - 8 * Math.sin(ang - 0.4));
      ctx.lineTo(p1.x - 8 * Math.cos(ang + 0.4), p1.y - 8 * Math.sin(ang + 0.4));
      ctx.closePath();
      ctx.fill();

      if (label) {
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(label, p1.x + 6, p1.y - 4);
      }
    }

    function interpMat(A, t) {
      return [
        [1 + (A[0][0] - 1) * t, A[0][1] * t, A[0][2] * t],
        [A[1][0] * t, 1 + (A[1][1] - 1) * t, A[1][2] * t],
        [A[2][0] * t, A[2][1] * t, 1 + (A[2][2] - 1) * t]
      ];
    }

    function loop() {
      if (!document.body.contains(canvas)) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(300, rect.width || 560);
      const h = Math.max(240, rect.height || 340);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = '#060b14';
      ctx.fillRect(0, 0, w, h);

      if (st.autoPulse && st.mode === 'matrix') {
        st.t += 0.008 * st.pulseDir;
        if (st.t >= 1.0) { st.t = 1.0; st.pulseDir = -1; }
        if (st.t <= 0.0) { st.t = 0.0; st.pulseDir = 1; }
      }

      const Mt = st.mode === 'matrix' ? interpMat(st.m, st.t) : [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
      const origin = project3D([0, 0, 0], w, h);

      // 3D Warped Lattice Cage (-1..1)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 1;
      const steps = [-1, 0, 1];
      steps.forEach(a => {
        steps.forEach(b => {
          const segs = [
            [matVec(Mt, [-1, a, b]), matVec(Mt, [1, a, b])],
            [matVec(Mt, [a, -1, b]), matVec(Mt, [a, 1, b])],
            [matVec(Mt, [a, b, -1]), matVec(Mt, [a, b, 1])]
          ];
          segs.forEach(s => {
            const pA = project3D(s[0], w, h);
            const pB = project3D(s[1], w, h);
            ctx.beginPath();
            ctx.moveTo(pA.x, pA.y);
            ctx.lineTo(pB.x, pB.y);
            ctx.stroke();
          });
        });
      });

      if (st.mode === 'matrix') {
        // Transformed Basis Vectors i-hat, j-hat, k-hat
        drawArrow(origin, project3D(matVec(Mt, [1.2, 0, 0]), w, h), '#f87171', 2.2, 'T(i)');
        drawArrow(origin, project3D(matVec(Mt, [0, 1.2, 0]), w, h), '#34d399', 2.2, 'T(j)');
        drawArrow(origin, project3D(matVec(Mt, [0, 0, 1.2]), w, h), '#38bdf8', 2.2, 'T(k)');

        // Real Eigenvector Invariant Span Lines
        const eigens = findRealEigenpairs(st.m);
        eigens.forEach((ep, idx) => {
          const spanA = project3D(ep.v.map(c => -1.55 * c), w, h);
          const spanB = project3D(ep.v.map(c => 1.55 * c), w, h);
          ctx.save();
          ctx.setLineDash([5, 4]);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(spanA.x, spanA.y);
          ctx.lineTo(spanB.x, spanB.y);
          ctx.stroke();
          ctx.restore();

          const tip = project3D(ep.v.map(c => c * (1 + (ep.lambda - 1) * st.t)), w, h);
          drawArrow(origin, tip, '#fbbf24', 2.4, 'λ' + (idx + 1) + '=' + ep.lambda.toFixed(2));
        });

        // HUD Telemetry Overlay
        const d = det3(st.m);
        const tr = st.m[0][0] + st.m[1][1] + st.m[2][2];
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.fillText('INTERP t = ' + st.t.toFixed(2) + ' // det(A) = ' + d.toFixed(2) + ' // tr(A) = ' + tr.toFixed(2), 12, 20);
        ctx.fillStyle = '#fbbf24';
        ctx.fillText('GOLD DASHED = EIGENVECTOR INVARIANT SPANS (' + eigens.length + ' REAL MODES)', 12, 36);
      } else {
        // 3D Vector Field F(x,y,z) Flow Streamlines
        const fType = PRESETS[st.preset].field;
        st.particles.forEach(p => {
          const vel = fieldVelocity(p.x, p.y, p.z, fType);
          const p0 = project3D([p.x, p.y, p.z], w, h);
          p.x += vel[0] * 0.022;
          p.y += vel[1] * 0.022;
          p.z += vel[2] * 0.022;
          p.age += 1;
          const p1 = project3D([p.x, p.y, p.z], w, h);

          ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          if (p.age > 90 || Math.hypot(p.x, p.y, p.z) > 2.1) {
            p.x = (Math.random() * 2 - 1) * 1.3;
            p.y = (Math.random() * 2 - 1) * 1.3;
            p.z = (Math.random() * 2 - 1) * 1.3;
            p.age = 0;
          }
        });
        ctx.fillStyle = '#38bdf8';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.fillText('3D VECTOR FIELD FLOW F(x,y,z) // DRAG TO ORBIT CAMERA', 12, 20);
      }

      st.raf = requestAnimationFrame(loop);
    }

    loop();
  }

  // Watch for E004 workspace canvas activation
  const obs = new MutationObserver(() => {
    const activeText = document.body.innerText || '';
    if (activeText.includes('E004') || activeText.includes('Linear Algebra')) {
      const c =
        document.querySelector('#workspace-canvas') ||
        document.querySelector('.sim-canvas') ||
        document.querySelector('canvas:not(#wm-canvas):not(#globe-canvas)');
      if (c) mountE004Upgrade(c);
    }
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();

/* ==========================================================================
   WORKSPACE OVERLAY GUARD // Keeps E001, E003, E005 & H002 widgets strictly
   inside their active workspace overlay (never leaking onto PRJ-001 / HOME)
   ========================================================================== */
(function () {
  'use strict';

  const WIDGET_MAP = [
    { id: 'e001-dyn-sim', code: 'E001', title: 'Machine Dynamics' },
    { id: 'e003-steam-calc', code: 'E003', title: 'Thermodynamics' },
    { id: 'e005-logic-box', code: 'E005', title: 'Schematics & Symbol Decoder' },
    { id: 'h002-jazz-stacker', code: 'H002', title: 'Music Theory' }
  ];

  function getActiveWorkspaceOverlay() {
    // Find the visible full-screen workspace overlay (contains "← LAB" and "LEARN (FROM ZERO)")
    const candidates = Array.from(document.querySelectorAll('div, section, aside'));
    return candidates.find(el => {
      if (el.offsetParent === null) return false;
      const t = el.innerText || '';
      return t.includes('LEARN (FROM ZERO)') && t.includes('EXPLORE (REFERENCE)');
    }) || null;
  }

  function enforceWorkspaceScoping() {
    const overlay = getActiveWorkspaceOverlay();

    WIDGET_MAP.forEach(spec => {
      const widget = document.getElementById(spec.id);
      if (!widget) return;

      // If workspace overlay is closed (e.g., user is on PRJ-001, HOME, LAB, FITNESS), remove leaked widget
      if (!overlay) {
        widget.remove();
        return;
      }

      // Check the active module header inside the open workspace overlay
      const headerZone = overlay.innerText.slice(0, 260);
      const isMatchingModule = headerZone.includes(spec.code) || headerZone.includes(spec.title);

      if (!isMatchingModule) {
        widget.remove();
        return;
      }

      // Ensure widget is mounted inside the center stage of the workspace overlay, never top-level <main>
      const centerStage =
        overlay.querySelector('#workspace-center') ||
        overlay.querySelector('.workspace-center') ||
        overlay.querySelector('.workspace-main') ||
        overlay.querySelector('canvas')?.parentElement;

      if (centerStage && !centerStage.contains(widget)) {
        centerStage.appendChild(widget);
      }
    });
  }

  const guardObs = new MutationObserver(enforceWorkspaceScoping);
  guardObs.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
  setInterval(enforceWorkspaceScoping, 400);
})();

/* ==========================================================================
   MASTER WORKSPACE ISOLATOR // Fixes cross-page leakage & canvas hijacking
   ========================================================================== */
(function () {
  'use strict';

  // Hidden quarantine container prevents MutationObservers from re-creating boxes on every page
  let sink = document.getElementById('ws-quarantine-sink');
  if (!sink) {
    sink = document.createElement('div');
    sink.id = 'ws-quarantine-sink';
    sink.style.display = 'none';
    document.body.appendChild(sink);
  }

  function findOpenWorkspace() {
    // Look for the visible 3-column workspace overlay that has the "← LAB" back button
    const all = document.querySelectorAll('div, section, aside');
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      if (el.offsetParent === null) continue;
      const rect = el.getBoundingClientRect();
      // Must be a full-viewport workspace container, not a small card
      if (rect.width < window.innerWidth * 0.7 || rect.height < window.innerHeight * 0.6) continue;
      const txt = el.innerText || '';
      if (txt.includes('LEARN (FROM ZERO)') && txt.includes('EXPLORE (REFERENCE)')) {
        return el;
      }
    }
    return null;
  }

  function getActiveModuleCode(wsOverlay) {
    if (!wsOverlay) return null;
    // Read only the top header area of the open workspace overlay
    const topText = (wsOverlay.innerText || '').slice(0, 220);
    const match = topText.match(/\b(E00[1-6]|C00[1-3]|L00[1-4]|H00[1-2])\b/);
    return match ? match[1] : null;
  }

  function syncWorkspaceWidgets() {
    const ws = findOpenWorkspace();
    const activeCode = getActiveModuleCode(ws);

    const routing = [
      { id: 'e001-dyn-sim', code: 'E001' },
      { id: 'e003-steam-calc', code: 'E003' },
      { id: 'e005-logic-box', code: 'E005' },
      { id: 'h002-jazz-stacker', code: 'H002' }
    ];

    routing.forEach(item => {
      const el = document.getElementById(item.id);
      if (!el) return;

      if (ws && activeCode === item.code) {
        // Find the center column inside the open workspace
        const centerCol =
          ws.querySelector('#workspace-center') ||
          ws.querySelector('.workspace-center') ||
          ws.querySelector('.workspace-main') ||
          ws.querySelectorAll('div')[4];

        if (centerCol && el.parentElement !== centerCol) {
          el.style.display = 'block';
          centerCol.prepend(el);
        } else {
          el.style.display = 'block';
        }
      } else {
        // Move to hidden sink so it NEVER renders on HOME, LAB, PRJ-001, FITNESS, RESUME, or wrong modules
        if (el.parentElement !== sink) {
          sink.appendChild(el);
        }
      }
    });

    // Fix E004 Matrix toolbar if it accidentally attached to E005's logic gate canvas
    const e005Canvas = document.getElementById('e005-canvas');
    if (e005Canvas && e005Canvas.dataset.e004Upgraded === 'true') {
      delete e005Canvas.dataset.e004Upgraded;
      const rogueBar = e005Canvas.previousElementSibling;
      if (rogueBar && rogueBar.querySelector('#e004-m-mat')) {
        rogueBar.remove();
      }
    }
  }

  // Run immediately and on every route/DOM change
  syncWorkspaceWidgets();
  const isoObs = new MutationObserver(syncWorkspaceWidgets);
  isoObs.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
  window.addEventListener('hashchange', syncWorkspaceWidgets);
  window.addEventListener('click', () => setTimeout(syncWorkspaceWidgets, 50));
})();
/* ==========================================================================
   HOME HERO // Dynamic "Latest Experiment" Quick-Resume Sync
   ========================================================================== */
(function () {
  'use strict';

  const MODULE_META = {
    E001: { title: 'Machine Dynamics', desc: 'Spring-mass-damper telemetry, four-bar kinematics, and resonance response from first principles.' },
    E002: { title: 'Circuits & Electromagnetism', desc: 'Interactive RC transient simulator, Kirchhoff sign conventions, and Lorentz magnetic force.' },
    E003: { title: 'Thermodynamics', desc: 'First-law control volumes, saturated steam-table interpolation, and Carnot cycle efficiency.' },
    E004: { title: 'Linear Algebra & Calc 3', desc: 'Animated 3D basis transformations, real eigenvector invariant spans, and vector fields.' },
    E005: { title: 'Schematics & Symbol Decoder', desc: 'Digital logic gate simulator, truth-table verification, and GD&T blueprint tolerances.' },
    E006: { title: 'FE Exam Prep', desc: 'Timed NCEES-style engineering scenarios with step-by-step derivations and mistake replay.' },
    C001: { title: 'MATLAB Scientific Computing', desc: 'Vectorized matrix indexing, ODE solvers, and engineering simulation scripts.' },
    C002: { title: 'Python for Engineers', desc: 'NumPy numerical methods, data pipelines, and algorithmic problem solving.' },
    C003: { title: 'C++ Systems & Simulation', desc: 'Memory-safe pointers, OOP architecture, and real-time physics loops.' },
    L001: { title: 'Spanish Conversation Lab', desc: 'Interactive grammar units, native audio synthesis, and live speech-to-text drills.' },
    L002: { title: 'French Conversation Lab', desc: 'Structured phrasing, native pronunciation synthesis, and microphone speaking coach.' },
    L003: { title: 'World Writing Systems', desc: 'Comparative orthography, phonetic scripts, and structural script decoding.' },
    L004: { title: 'World Geography & Vector Map', desc: 'Zero-latency interactive vector borders, centroid telemetry, and global capital drills.' },
    H001: { title: 'Chess Strategy & Tactics', desc: 'Full legal-move engine, castling mechanics, tactical motifs, and endgame calculation.' },
    H002: { title: 'Music Theory & Sight-Reading', desc: 'Karplus-Strong acoustic piano, treble staff reading, and polyphonic jazz chord stacker.' }
  };

  const STORAGE_KEY = 'engineer01_last_module_v1';

  function recordActiveModule() {
    const all = document.querySelectorAll('div, section, aside');
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      if (el.offsetParent === null) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < window.innerWidth * 0.7 || rect.height < window.innerHeight * 0.6) continue;
      const txt = el.innerText || '';
      if (txt.includes('LEARN (FROM ZERO)') && txt.includes('EXPLORE (REFERENCE)')) {
        const match = txt.slice(0, 220).match(/\b(E00[1-6]|C00[1-3]|L00[1-4]|H00[1-2])\b/);
        if (match && MODULE_META[match[1]]) {
          localStorage.setItem(STORAGE_KEY, match[1]);
          updateHeroCard();
        }
        return;
      }
    }
  }

  function updateHeroCard() {
    const code = localStorage.getItem(STORAGE_KEY);
    if (!code || !MODULE_META[code]) return;
    const meta = MODULE_META[code];

    const badges = Array.from(document.querySelectorAll('span, div, p')).filter(
      el => el.children.length === 0 && /LATEST EXPERIMENT\s+EXP-/i.test(el.textContent || '')
    );

    badges.forEach(badge => {
      badge.textContent = 'LATEST EXPERIMENT // ' + code;
      const card = badge.closest('div, section, article');
      if (!card) return;

      const heading = card.querySelector('h2, h3');
      if (heading) heading.textContent = meta.title;

      const paras = Array.from(card.querySelectorAll('p'));
      const descP = paras.find(p => p.textContent.trim().length > 25);
      if (descP) descP.textContent = meta.desc;

      const cta = Array.from(card.querySelectorAll('a, button')).find(
        el => /open sandbox/i.test(el.textContent || '')
      );
      if (cta && !cta.dataset.boundCode) {
        cta.dataset.boundCode = code;
        cta.onclick = e => {
          const labCard = Array.from(document.querySelectorAll('div, article, section')).find(c => {
            const t = c.innerText || '';
            return t.includes(code) && t.includes(meta.title) && c.querySelector('button');
          });
          if (labCard) {
            e.preventDefault();
            const learnBtn = Array.from(labCard.querySelectorAll('button')).find(
              b => b.textContent.trim().toUpperCase() === 'LEARN'
            );
            if (learnBtn) learnBtn.click();
          }
        };
      }
    });
  }

  updateHeroCard();
  const obs = new MutationObserver(() => {
    recordActiveModule();
    updateHeroCard();
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
