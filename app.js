/* ==========================================================================
   ENGINEER 0001 // MASTER APPLICATION & 3-COLUMN WORKSPACE ENGINE
   ========================================================================== */

(function bindExternalLinks() {
  const links = {
    linkedin: ['https:', '', 'https://linkedin.com', 'in', 'haven-howard-psu-me', ''].join('/'),
    instagram: ['https:', '', 'https://instagram.com', 'yoits.safe', ''].join('/'),
    tiktok: ['https:', '', 'https://tiktok.com', '@yoits.safe'].join('/'),
    immutableSite: ['https:', '', 'https://immutablefilm.com', ''].join('/'),
    immutableVideo: ['https:', '', 'https://youtube.com', 'watch?v=ASeD6WN3vPc'].join('/'),
    newsweekCivic: ['https:', '', 'https://newsweek.com', 'hubs', 'mightier', 'dc-debater-uses-argument-skills-enact-change-city-schools'].join('/'),
    newsweekPodcast: ['https:', '', 'https://newsweek.com', 'hubs', 'mightier', 'haven-howard-washington-student-debater-naudl-national-association-urban-debate-leagues-mightier'].join('/')
  };

  document.querySelectorAll('[data-link]').forEach(el => {
    const key = el.getAttribute('data-link');
    if (links[key]) el.href = links[key];
  });
})();

function navigate(viewId) {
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
    { key: 'lang', label: 'TRACK 03 // LANGUAGES & WRITING SYSTEMS' },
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
/* ==========================================================================
   3-COLUMN WORKSPACE CONTROLLER (LEARN / EXPLORE / TEST)
   ========================================================================== */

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
    currentMod.simConfig.controls.forEach(c => {
      simState[c.id] = c.val;
    });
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

  if (currentMod.id === 'H001' && typeof initChessSession === 'function') {
    initChessSession();
  }

  renderWorkspace();
}

function renderWorkspace() {
  const leftEl = document.getElementById('ws-left-col');
  const centerEl = document.getElementById('ws-center-col');
  const rightEl = document.getElementById('ws-right-col');
  leftEl.innerHTML = '';
  centerEl.innerHTML = '';
  rightEl.innerHTML = '';

  // 1. LEFT PANEL: RUN STATUS & MISTAKES QUEUE
  const runBox = document.createElement('div');
  runBox.className = 'ws-panel-box';

  const runHdr = document.createElement('span');
  runHdr.className = 'ws-label';
  runHdr.textContent = currentWsMode === 'learn' ? 'FOUNDATIONAL CURRICULUM' : 'ACTIVE RUN TELEMETRY';

  const runTitle = document.createElement('div');
  runTitle.style.fontWeight = '700';
  runTitle.style.fontSize = '14px';
  runTitle.style.marginBottom = '6px';
  runTitle.textContent = currentMod.title;

  const runSub = document.createElement('div');
  runSub.className = 'mono text-cyan';
  runSub.style.fontSize = '11px';

  if (currentWsMode === 'learn') {
    runSub.textContent = 'STEP ' + (lessonIndex + 1) + ' OF ' + currentMod.learnLessons.length + ' (ZERO-QUIZ SANDBOX)';
  } else if (currentWsMode === 'explore') {
    runSub.textContent = 'REFERENCE & EQUATION SHEET';
  } else {
    runSub.textContent = 'CLEAN STREAK: ' + runStreak + ' | CLEAN RUNS: ' + cleanRuns;
  }

  runBox.append(runHdr, runTitle, runSub);
  leftEl.appendChild(runBox);

  // Mistake Replay Box (Active in Test Mode)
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
    ? 'None waiting. Any scenario or move you slip on is queued here until you execute it cleanly.'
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

  // 2. RIGHT PANEL: INTERACTIVE SIMULATOR CONTROLS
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

  // 3. CENTER STAGE ROUTING
  if (currentMod.id === 'H001' && typeof renderChessWorkspace === 'function') {
    renderChessWorkspace(leftEl, centerEl, rightEl);
    return;
  }

  if (typeof drawInteractiveSim === 'function') {
    drawInteractiveSim(centerEl);
  }

  if (currentWsMode === 'learn') {
    renderLearnLessonCard(centerEl, rightEl);
  } else if (currentWsMode === 'explore') {
    renderExploreSheet(centerEl);
  } else {
    renderTestScenarioCard(centerEl, rightEl);
  }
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
  nextRow.style.justifyContent = 'flex-end';

  const nextScBtn = document.createElement('button');
  nextScBtn.className = 'btn-outline-cyan';
  nextScBtn.textContent = 'NEXT SCENARIO →';
  nextScBtn.onclick = () => {
    fixingMistakes = false;
    scenarioIndex++;
    renderWorkspace();
  };
  nextRow.appendChild(nextScBtn);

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

  const box = document.createElement('div');
  box.className = 'hud-box';
  box.style.width = '100%';
  box.style.maxWidth = '680px';

  if (type === 'fourbar') {
    const canvas = document.createElement('canvas');
    canvas.width = 620;
    canvas.height = 240;
    canvas.style.width = '100%';
    box.appendChild(canvas);
    centerEl.appendChild(box);

    const ctx = canvas.getContext('2d');
    function animateLinkage() {
      if (!document.body.contains(canvas)) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const s = simState.sLink || 55;
      const p = simState.cLink || 125;
      const q = simState.rLink || 105;
      const l = simState.gLink || 140;

      const links = new Array(s, p, q, l).sort((a, b) => a - b);
      const isGrashof = (links[0] + links[3]) <= (links[1] + links[2]);

      const ax = 210, ay = 165;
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

      // Ground bar
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(dx, dy); ctx.stroke();

      // Crank (s)
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();

      // Coupler (p)
      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(cx, cy); ctx.stroke();

      // Rocker (q)
      ctx.strokeStyle = '#34d399';
      ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(cx, cy); ctx.stroke();

      // Joints
      new Array([ax, ay], [bx, by], [cx, cy], [dx, dy]).forEach(([jx, jy]) => {
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(jx, jy, 5, 0, Math.PI * 2); ctx.fill();
      });

      ctx.fillStyle = isGrashof ? '#34d399' : '#fb7185';
      ctx.font = '12px JetBrains Mono, monospace';
      ctx.fillText(
        isGrashof
          ? 'REGIME: GRASHOF CONTINUOUS ROTATION (s + l <= p + q)'
          : 'REGIME: NON-GRASHOF TRIPLE ROCKER (s + l > p + q)',
        16, 24
      );

      linkageAngle += 0.03;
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
    centerEl.appendChild(box);

    const ctx = canvas.getContext('2d');
    const Vs = simState.vs || 12;
    const R = simState.res || 5;
    const C = simState.cap || 10;
    const tauMs = R * C;

    // Left: Schematic Drawing
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 50, 190, 140);

    // Battery symbol
    ctx.fillStyle = '#0a0e17';
    ctx.fillRect(30, 95, 20, 45);
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath(); ctx.moveTo(26, 110); ctx.lineTo(54, 110); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(33, 124); ctx.lineTo(47, 124); ctx.stroke();

    // Resistor symbol
    ctx.fillStyle = '#0a0e17';
    ctx.fillRect(95, 40, 75, 20);
    ctx.strokeStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(95, 50); ctx.lineTo(105, 42); ctx.lineTo(118, 58);
    ctx.lineTo(131, 42); ctx.lineTo(144, 58); ctx.lineTo(157, 42); ctx.lineTo(170, 50);
    ctx.stroke();

    // Capacitor plates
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

    // Right: Exponential Charging Curve v_C(t)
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

    ctx.fillStyle = '#22d3ee';
    ctx.fillText('TIME CONSTANT tau = R*C = ' + tauMs + ' ms', gx, 28);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('At 1*tau (' + tauMs + ' ms): v_C = ' + (Vs * 0.632).toFixed(2) + ' V', gx, 44);
    return;
  }

  if (type === 'thermo_cycle') {
    const canvas = document.createElement('canvas');
    canvas.width = 620;
    canvas.height = 230;
    canvas.style.width = '100%';
    box.appendChild(canvas);
    centerEl.appendChild(box);

    const ctx = canvas.getContext('2d');
    const tH = simState.tHot || 850;
    const tL = simState.tCold || 310;
    const qIn = simState.qIn || 1500;
    const eta = Math.max(0, 1 - tL / tH);
    const wNet = qIn * eta;

    // Vapor Dome Curve
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 195);
    ctx.quadraticCurveTo(185, 35, 290, 195);
    ctx.stroke();

    // Carnot Rectangle inside T-s space
    const yH = 195 - ((tH - 250) / 1000) * 140;
    const yL = 195 - ((tL - 250) / 1000) * 140;
    ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
    ctx.strokeStyle = '#fbbf24';
    ctx.fillRect(140, yH, 95, yL - yH);
    ctx.strokeRect(140, yH, 95, yL - yH);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '12px JetBrains Mono, monospace';
    ctx.fillText('T-s VAPOR DOME & CARNOT ENVELOPE', 45, 24);
    ctx.fillStyle = '#34d399';
    ctx.fillText('CARNOT EFFICIENCY: ' + (eta * 100).toFixed(1) + '%', 340, 75);
    ctx.fillStyle = '#22d3ee';
    ctx.fillText('NET WORK OUTPUT:   ' + wNet.toFixed(1) + ' kW', 340, 105);
    ctx.fillStyle = '#fb7185';
    ctx.fillText('HEAT REJECTED:     ' + (qIn - wNet).toFixed(1) + ' kW', 340, 135);
    return;
  }

  if (type === 'matrix_2d') {
    const canvas = document.createElement('canvas');
    canvas.width = 620;
    canvas.height = 230;
    canvas.style.width = '100%';
    box.appendChild(canvas);
    centerEl.appendChild(box);

    const ctx = canvas.getContext('2d');
    const a11 = simState.m11 ?? 1.5;
    const a12 = simState.m12 ?? 0.5;
    const a21 = simState.m21 ?? 0.0;
    const a22 = simState.m22 ?? 1.2;
    const det = a11 * a22 - a12 * a21;
    const trace = a11 + a22;

    const ox = 180, oy = 135, scale = 42;
    ctx.strokeStyle = '#1e293b';
    ctx.beginPath(); ctx.moveTo(40, oy); ctx.lineTo(320, oy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ox, 25); ctx.lineTo(ox, 210); ctx.stroke();

    // Transformed Unit Parallelogram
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

  if (type === 'code_trace') {
    const step = (simState.stepLine || 1) - 1;
    const lines = currentMod.simConfig.lines || [];
    lines.forEach((ln, i) => {
      const row = document.createElement('div');
      row.className = 'mono';
      row.style.padding = '8px 12px';
      row.style.fontSize = '12px';
      row.style.borderLeft = i === step ? '3px solid #22d3ee' : '3px solid transparent';
      row.style.background = i === step ? 'rgba(34, 211, 238, 0.12)' : '#060911';
      row.style.color = i === step ? '#ffffff' : '#94a3b8';
      row.textContent = (i + 1) + ' | ' + ln;
      box.appendChild(row);
    });
    centerEl.appendChild(box);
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
    big.style.fontSize = '34px';
    big.style.fontWeight = '800';
    big.style.textAlign = 'center';
    big.style.padding = '18px 0';
    big.textContent = item.glyph;

    const sub = document.createElement('div');
    sub.className = 'mono text-amber';
    sub.style.fontSize = '13px';
    sub.style.textAlign = 'center';
    sub.style.marginBottom = '8px';
    sub.textContent = item.phonetic;

    const desc = document.createElement('div');
    desc.className = 'text-secondary';
    desc.style.fontSize = '13px';
    desc.style.textAlign = 'center';
    desc.textContent = item.note;

    box.append(big, sub, desc);
    centerEl.appendChild(box);
  }
}
/* ==========================================================================
   PLAYABLE 8x8 CHESS OPENING ENGINE & WEB-AUDIO PIANO KEYBOARD
   ========================================================================== */

let chessBoardState = {};
let chessSelectedSq = null;
let chessOpeningIdx = 0;
let chessMoveStep = 0;
let chessMoveLog = new Array();
let chessLastFrom = null;
let chessLastTo = null;
let chessStatusMsg = 'Play your first move';
let chessSubMsg = 'Click a piece, then click its target square.';

const PIECE_UNICODE = {
  wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
  bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
};

function initChessSession() {
  chessBoardState = {
    a8: 'bR', b8: 'bN', c8: 'bB', d8: 'bQ', e8: 'bK', f8: 'bB', g8: 'bN', h8: 'bR',
    a7: 'bP', b7: 'bP', c7: 'bP', d7: 'bP', e7: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
    a2: 'wP', b2: 'wP', c2: 'wP', d2: 'wP', e2: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
    a1: 'wR', b1: 'wN', c1: 'wB', d1: 'wQ', e1: 'wK', f1: 'wB', g1: 'wN', h1: 'wR'
  };
  chessSelectedSq = null;
  chessMoveStep = 0;
  chessMoveLog = new Array();
  chessLastFrom = null;
  chessLastTo = null;

  const op = currentMod.simConfig.openings[chessOpeningIdx];
  if (op && op.preMove) {
    applyChessMove(op.preMove.from, op.preMove.to);
    chessMoveLog.push(op.preMove.san);
    chessStatusMsg = 'Black to move — Play your response';
  } else {
    chessStatusMsg = 'White to move — Play your first move';
  }
  chessSubMsg = op.name + ' (' + op.eco + ')';
}

function applyChessMove(from, to) {
  const piece = chessBoardState[from];
  if (!piece) return;
  delete chessBoardState[from];
  chessBoardState[to] = piece;
  // Handle kingside castling rook jump
  if (piece === 'wK' && from === 'e1' && to === 'g1') {
    delete chessBoardState['h1'];
    chessBoardState['f1'] = 'wR';
  }
  if (piece === 'bK' && from === 'e8' && to === 'g8') {
    delete chessBoardState['h8'];
    chessBoardState['f8'] = 'bR';
  }
  chessLastFrom = from;
  chessLastTo = to;
}

function renderChessWorkspace(leftEl, centerEl, rightEl) {
  const op = currentMod.simConfig.openings[chessOpeningIdx];

  // Left: Move History Log
  const logBox = document.createElement('div');
  logBox.className = 'ws-panel-box';
  const lHdr = document.createElement('span');
  lHdr.className = 'ws-label';
  lHdr.textContent = 'THIS RUN // ' + op.eco;
  const opTitle = document.createElement('div');
  opTitle.style.fontWeight = '700';
  opTitle.style.fontSize = '13px';
  opTitle.style.marginBottom = '10px';
  opTitle.textContent = op.name;

  const movesDiv = document.createElement('div');
  movesDiv.className = 'mono text-secondary';
  movesDiv.style.fontSize = '12px';
  movesDiv.style.lineHeight = '1.8';
  movesDiv.textContent = chessMoveLog.length ? chessMoveLog.join('  ') : 'No moves played yet.';
  logBox.append(lHdr, opTitle, movesDiv);
  leftEl.appendChild(logBox);

  // Center: Prompt Header + 8x8 Board
  const hdr = document.createElement('div');
  hdr.style.textAlign = 'center';
  const bigMsg = document.createElement('div');
  bigMsg.style.fontSize = '24px';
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

  const files = op.side === 'black'
    ? new Array('h', 'g', 'f', 'e', 'd', 'c', 'b', 'a')
    : new Array('a', 'b', 'c', 'd', 'e', 'f', 'g', 'h');
  const ranks = op.side === 'black'
    ? new Array('1', '2', '3', '4', '5', '6', '7', '8')
    : new Array('8', '7', '6', '5', '4', '3', '2', '1');

  ranks.forEach((rk, rIdx) => {
    files.forEach((fl, fIdx) => {
      const sqName = fl + rk;
      const sq = document.createElement('div');
      const isLight = (rIdx + fIdx) % 2 === 0;
      sq.className = 'chess-sq ' + (isLight ? 'light' : 'dark');
      if (chessSelectedSq === sqName) sq.classList.add('selected');
      if (chessLastFrom === sqName || chessLastTo === sqName) sq.classList.add('last-move');

      const pCode = chessBoardState[sqName];
      if (pCode) sq.textContent = PIECE_UNICODE[pCode];

      sq.onclick = () => handleChessSquareClick(sqName);
      boardEl.appendChild(sq);
    });
  });

  centerEl.appendChild(boardEl);

  const newRunBtn = document.createElement('button');
  newRunBtn.className = 'btn-primary';
  newRunBtn.textContent = 'NEW RUN';
  newRunBtn.onclick = () => { initChessSession(); renderWorkspace(); };
  centerEl.appendChild(newRunBtn);

  // Right: Opening & Difficulty Controls
  const ctrlBox = document.createElement('div');
  ctrlBox.className = 'ws-panel-box';
  const oLbl = document.createElement('span');
  oLbl.className = 'ws-label';
  oLbl.textContent = 'OPENING LINE';
  ctrlBox.appendChild(oLbl);

  currentMod.simConfig.openings.forEach((item, idx) => {
    const b = document.createElement('button');
    b.style.width = '100%';
    b.style.textAlign = 'left';
    b.style.marginBottom = '6px';
    if (idx === chessOpeningIdx) b.className = 'btn-primary';
    b.textContent = item.eco + ' // ' + item.name;
    b.onclick = () => { chessOpeningIdx = idx; initChessSession(); renderWorkspace(); };
    ctrlBox.appendChild(b);
  });

  rightEl.appendChild(ctrlBox);
}

function handleChessSquareClick(sqName) {
  const op = currentMod.simConfig.openings[chessOpeningIdx];
  if (!op || chessMoveStep >= op.moves.length) return;

  const expected = op.moves[chessMoveStep];
  const playerPrefix = op.side === 'black' ? 'b' : 'w';
  const clickedPiece = chessBoardState[sqName];

  if (clickedPiece && clickedPiece.startsWith(playerPrefix)) {
    chessSelectedSq = sqName;
    renderWorkspace();
    return;
  }

  if (chessSelectedSq) {
    if (chessSelectedSq === expected.from && sqName === expected.to) {
      applyChessMove(expected.from, expected.to);
      chessMoveLog.push(expected.san);
      chessSelectedSq = null;
      chessMoveStep++;
      runStreak++;

      if (chessMoveStep < op.moves.length) {
        applyChessMove(expected.replyFrom, expected.replyTo);
        chessMoveLog.push(expected.replySan);
        chessStatusMsg = 'Move ' + (chessMoveStep + 1) + ' of ' + op.moves.length;
        chessSubMsg = 'Clean move! Play next theory response.';
      } else {
        cleanRuns++;
        chessStatusMsg = op.moves.length + ' moves without a slip!';
        chessSubMsg = 'Opening line completed cleanly.';
        if (typeof logTelemetryRun === 'function') {
          logTelemetryRun('Languages & Hobbies', op.moves.length, false, 100, runStreak);
        }
      }
    } else {
      runStreak = 0;
      chessStatusMsg = 'Slip detected — Run halted';
      chessSubMsg = expected.hint;
      chessSelectedSq = null;
    }
    renderWorkspace();
  }
}

/* ==========================================================================
   WEB-AUDIO PLAYABLE PIANO KEYBOARD (H002 MUSIC THEORY)
   ========================================================================== */

let audioCtx = null;

function playPianoTone(freq) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.75);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.75);
}

const origDrawSim = drawInteractiveSim;
drawInteractiveSim = function(centerEl) {
  if (currentMod && currentMod.simConfig && currentMod.simConfig.type === 'piano_staff') {
    stopSimAnimation();
    const box = document.createElement('div');
    box.className = 'hud-box';
    box.style.width = '100%';
    box.style.maxWidth = '680px';
    box.style.display = 'flex';
    box.style.flexDirection = 'column';
    box.style.alignItems = 'center';

    const readout = document.createElement('div');
    readout.className = 'mono text-cyan';
    readout.style.fontSize = '13px';
    readout.style.marginBottom = '14px';
    readout.textContent = 'CLICK ANY KEY TO HEAR PITCH & INSPECT FREQUENCY';

    const keysWrap = document.createElement('div');
    keysWrap.className = 'piano-keys';

    const notes = new Array(
      { name: 'C4', freq: 261.63, black: false }, { name: 'C#4', freq: 277.18, black: true },
      { name: 'D4', freq: 293.66, black: false }, { name: 'D#4', freq: 311.13, black: true },
      { name: 'E4', freq: 329.63, black: false }, { name: 'F4', freq: 349.23, black: false },
      { name: 'F#4', freq: 369.99, black: true }, { name: 'G4', freq: 392.00, black: false },
      { name: 'G#4', freq: 415.30, black: true }, { name: 'A4', freq: 440.00, black: false },
      { name: 'A#4', freq: 466.16, black: true }, { name: 'B4', freq: 493.88, black: false },
      { name: 'C5', freq: 523.25, black: false }
    );

    notes.forEach(n => {
      const k = document.createElement('div');
      k.className = n.black ? 'piano-black' : 'piano-white';
      k.textContent = n.name;
      k.onclick = () => {
        playPianoTone(n.freq);
        readout.textContent = 'NOTE: ' + n.name + '  //  FREQUENCY: ' + n.freq.toFixed(2) + ' Hz';
        k.classList.add('active-key');
        setTimeout(() => k.classList.remove('active-key'), 220);
      };
      keysWrap.appendChild(k);
    });

    box.append(readout, keysWrap);
    centerEl.appendChild(box);
    return;
  }
  origDrawSim(centerEl);
};

// BOOT APPLICATION
renderLabGrid('all');
if (typeof renderTelemetry === 'function') renderTelemetry();
