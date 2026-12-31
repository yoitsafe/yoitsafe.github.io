/* ==========================================================================
   ENGINEER 0001 // PRJ-001 DUAL-MODE TELEMETRY & ANALYTICS ENGINE
   ========================================================================== */

const TELEMETRY_STORAGE_KEY = 'eng0001_visitor_telemetry_v2';
let telemetryMode = 'visitor';
let chartRange = '1M';

const ENGINEER_BASELINE = {
  sessions: 164,
  lastSession: 'DEC 29, 2026',
  solved: 448,
  bestStreak: 21,
  feScores: new Array(64, 68, 71, 75, 78, 82, 84),
  focusHours: 196.5,
  activeDays: 102,
  domains: {
    'Machine Dynamics': 81,
    'Circuits & E&M': 66,
    'Thermodynamics': 74,
    'Math & 3D Vectors': 84,
    'MATLAB / Python / C++': 88,
    'Languages & Hobbies': 76
  },
  history: new Array(58, 62, 65, 69, 67, 73, 77, 81, 84),
  heatmap: Array.from({ length: 182 }, (_, i) => (i % 7 === 0 ? 0 : (i * 11 + 3) % 4))
};

function getVisitorTelemetry() {
  const raw = localStorage.getItem(TELEMETRY_STORAGE_KEY);
  if (raw) {
    try { return JSON.parse(raw); } catch (e) {}
  }
  return {
    sessions: 0,
    lastSession: 'NONE YET',
    solved: 0,
    bestStreak: 0,
    feScores: new Array(),
    focusHours: 0,
    activeDays: 0,
    domains: {
      'Machine Dynamics': 0,
      'Circuits & E&M': 0,
      'Thermodynamics': 0,
      'Math & 3D Vectors': 0,
      'MATLAB / Python / C++': 0,
      'Languages & Hobbies': 0
    },
    history: new Array(),
    heatmap: new Array(182).fill(0)
  };
}

function saveVisitorTelemetry(data) {
  localStorage.setItem(TELEMETRY_STORAGE_KEY, JSON.stringify(data));
  renderTelemetry();
}

function setTelemetryMode(mode) {
  telemetryMode = mode;
  const vBtn = document.getElementById('btn-mode-visitor');
  const hBtn = document.getElementById('btn-mode-engineer');
  if (vBtn && hBtn) {
    vBtn.className = mode === 'visitor' ? 'btn-primary' : '';
    hBtn.className = mode === 'engineer' ? 'btn-primary' : '';
  }
  renderTelemetry();
}

function resetVisitorStats() {
  if (telemetryMode !== 'visitor') return;
  localStorage.removeItem(TELEMETRY_STORAGE_KEY);
  renderTelemetry();
}

function setChartRange(r) {
  chartRange = r;
  document.querySelectorAll('.range-btn').forEach(btn => {
    btn.className = btn.dataset.range === r ? 'range-btn btn-primary' : 'range-btn';
  });
  renderTelemetry();
}

function logTelemetryRun(domain, itemsCompleted, isFeExam, accuracyPct, streakCount) {
  const data = getVisitorTelemetry();
  data.sessions += 1;
  data.solved += itemsCompleted;
  data.bestStreak = Math.max(data.bestStreak, streakCount || 1);
  data.focusHours = +(data.focusHours + 0.25).toFixed(2);
  data.activeDays = Math.max(data.activeDays, 1);
  data.lastSession = new Date().toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  }).toUpperCase();

  if (isFeExam) data.feScores.push(accuracyPct);
  data.history.push(accuracyPct);

  if (data.domains[domain] !== undefined) {
    const prev = data.domains[domain];
    data.domains[domain] = prev === 0 ? accuracyPct : Math.min(100, Math.round((prev + accuracyPct) / 2));
  }

  const todayIdx = data.heatmap.length - 1;
  data.heatmap[todayIdx] = Math.min(3, data.heatmap[todayIdx] + 1);
  saveVisitorTelemetry(data);
}
function drawSparklineSvg(svgId, points, strokeColor) {
  const svg = document.getElementById(svgId);
  if (!svg) return;
  const vals = points && points.length >= 2 ? points : new Array(0, 0);
  const min = Math.min(...vals);
  const max = Math.max(...vals, min + 1);

  const coords = vals.map((v, idx) => {
    const x = (idx / (vals.length - 1)) * 120;
    const y = 28 - ((v - min) / (max - min)) * 24;
    return x.toFixed(1) + ',' + y.toFixed(1);
  }).join(' ');

  svg.innerHTML = '';
  const ns = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
  const poly = document.createElementNS(ns, 'polyline');
  poly.setAttribute('fill', 'none');
  poly.setAttribute('stroke', strokeColor);
  poly.setAttribute('stroke-width', '2');
  poly.setAttribute('points', coords);
  svg.appendChild(poly);
}

function renderTelemetry() {
  const d = telemetryMode === 'visitor' ? getVisitorTelemetry() : ENGINEER_BASELINE;
  const feAvg = d.feScores.length ? Math.round(d.feScores.reduce((a, b) => a + b, 0) / d.feScores.length) : 0;
  const fePeak = d.feScores.length ? Math.max(...d.feScores) : 0;

  // Sync Home Page Snapshot Card
  const homeSolved = document.getElementById('home-stat-solved');
  if (homeSolved) {
    homeSolved.textContent = d.solved;
    document.getElementById('home-stat-fe').textContent = feAvg + '%';
    document.getElementById('home-stat-streak').textContent = d.bestStreak + 'd';
    document.getElementById('home-telemetry-mode').textContent =
      telemetryMode === 'visitor' ? 'MODE: VISITOR (LOCAL)' : 'MODE: ENGINEER 0001 LOG';
  }

  // PRJ-001 Top Status Bar & KPIs
  const srcEl = document.getElementById('tel-source');
  if (!srcEl) return;

  srcEl.textContent = telemetryMode === 'visitor' ? 'BROWSER LOCALSTORAGE' : 'ENGINEER 0001 ARCHIVE';
  document.getElementById('tel-sessions').textContent = d.sessions;
  document.getElementById('tel-last').textContent = d.lastSession;
  document.getElementById('kpi-solved').textContent = d.solved;
  document.getElementById('kpi-streak').textContent = d.bestStreak;
  document.getElementById('kpi-fe').textContent = feAvg + '%';
  document.getElementById('kpi-fe-peak').textContent = fePeak + '%';
  document.getElementById('kpi-hours').textContent = d.focusHours.toFixed(1) + ' HR';
  document.getElementById('kpi-days').textContent = d.activeDays;

  drawSparklineSvg('spark-1', d.history.slice(-8), '#22d3ee');
  drawSparklineSvg('spark-2', d.feScores.length ? d.feScores : new Array(0, 0), '#34d399');
  drawSparklineSvg('spark-3', d.history.map((_, i) => i * 2 + 1).slice(-8), '#fbbf24');

  // Domain Mastery Progress Bars
  const barsEl = document.getElementById('domain-bars');
  barsEl.innerHTML = '';
  Object.entries(d.domains).forEach(([name, pct]) => {
    const wrap = document.createElement('div');
    wrap.style.marginBottom = '12px';

    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.fontSize = '11px';
    row.style.marginBottom = '5px';

    const lbl = document.createElement('span');
    lbl.className = 'text-secondary mono';
    lbl.textContent = name;

    const val = document.createElement('span');
    val.className = 'text-cyan mono';
    val.style.fontWeight = '700';
    val.textContent = pct + '%';

    row.append(lbl, val);

    const track = document.createElement('div');
    track.style.width = '100%';
    track.style.height = '6px';
    track.style.background = '#060911';
    track.style.border = '1px solid #1c2638';

    const fill = document.createElement('div');
    fill.style.height = '100%';
    fill.style.background = '#22d3ee';
    fill.style.width = pct + '%';
    fill.style.transition = 'width 0.3s ease';

    track.appendChild(fill);
    wrap.append(row, track);
    barsEl.appendChild(wrap);
  });

  // Rolling Accuracy Trend Canvas
  const canvas = document.getElementById('trendCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width || 560;
    canvas.height = 175;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const pts = d.history.length ? d.history : new Array(0);
    const delta = pts.length >= 2 ? (pts[pts.length - 1] - pts[0]).toFixed(1) : '0.0';
    document.getElementById('trend-delta').textContent = (Number(delta) >= 0 ? '+' : '') + delta + '%';

    ctx.strokeStyle = 'rgba(28, 38, 56, 0.85)';
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const y = 16 + (g / 4) * (canvas.height - 32);
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(canvas.width - 14, y);
      ctx.stroke();
    }

    if (d.history.length > 0) {
      const stepX = (canvas.width - 52) / Math.max(pts.length - 1, 1);
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.beginPath();
      pts.forEach((val, idx) => {
        const x = 32 + idx * stepX;
        const y = canvas.height - 18 - (val / 100) * (canvas.height - 36);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      pts.forEach((val, idx) => {
        const x = 32 + idx * stepX;
        const y = canvas.height - 18 - (val / 100) * (canvas.height - 36);
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText('NO SESSIONS LOGGED YET — COMPLETE A TEST IN LAB TO RECORD TELEMETRY', 32, canvas.height / 2);
    }
  }

  // 365-Day Consistency Heatmap
  const hmEl = document.getElementById('heatmap-grid');
  hmEl.innerHTML = '';
  const levelClasses = new Array('hm-cell', 'hm-cell hm-1', 'hm-cell hm-2', 'hm-cell hm-3');
  const activeCount = d.heatmap.filter(v => v > 0).length;
  document.getElementById('heatmap-summary').textContent = activeCount + ' active study days logged (' + chartRange + ')';

  d.heatmap.forEach(lvl => {
    const cell = document.createElement('span');
    cell.className = levelClasses[Math.min(lvl, 3)];
    hmEl.appendChild(cell);
  });
}

/* ==========================================================================
   PRJ-001 // Clean Test-Data Wipe & .JSON Telemetry Backup/Restore
   ========================================================================== */
(function () {
  'use strict';

  const PRESERVE_RE = /fitness|biometric|workout|routine|weight|height/i;
  const TARGET_RE = /prj|telemetry|stats|session|streak|fe|mastery|score|attempt|engineer/i;

  function getTelemetryKeys() {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && TARGET_RE.test(k) && !PRESERVE_RE.test(k)) {
        keys.push(k);
      }
    }
    return keys;
  }

  function wipeTelemetryOnly() {
    getTelemetryKeys().forEach(k => localStorage.removeItem(k));
    window.location.reload();
  }

  function exportTelemetryJSON() {
    const payload = { exportedAt: new Date().toISOString(), storage: {} };
    getTelemetryKeys().forEach(k => {
      payload.storage[k] = localStorage.getItem(k);
    });
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'engineer01-telemetry-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function importTelemetryJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const data = JSON.parse(e.target.result);
        const store = data && data.storage ? data.storage : data;
        Object.keys(store).forEach(k => {
          if (!PRESERVE_RE.test(k)) {
            localStorage.setItem(k, typeof store[k] === 'string' ? store[k] : JSON.stringify(store[k]));
          }
        });
        window.location.reload();
      } catch (err) {
        alert('Invalid telemetry .JSON file.');
      }
    };
    reader.readAsText(file);
  }

  function mountTelemetryTools() {
    const txt = document.body.innerText || '';
    if (!txt.includes('PROJECT KNIGHT') && !txt.includes('TELEMETRY FEED ONLINE')) return;
    if (document.getElementById('prj001-clean-tools')) return;

    const resetBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.trim().toUpperCase() === 'RESET'
    );
    const bar = resetBtn ? resetBtn.parentElement : document.querySelector('#prj-001, .telemetry-header, main');
    if (!bar) return;

    const wrap = document.createElement('span');
    wrap.id = 'prj001-clean-tools';
    wrap.style.cssText = 'display:inline-flex;flex-wrap:wrap;gap:6px;margin-left:8px;vertical-align:middle;';
    wrap.innerHTML =
      '<button id="prj001-wipe-btn" title="Clear test runs while keeping Fitness logs" style="background:rgba(248,113,113,0.16);border:1px solid #f87171;color:#fca5a5;padding:3px 8px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:10px;font-weight:700;">WIPE TEST DATA (0)</button>' +
      '<button id="prj001-exp-btn" title="Download PRJ-001 backup JSON" style="background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#38bdf8;padding:3px 8px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:10px;font-weight:700;">EXPORT (.JSON)</button>' +
      '<button id="prj001-imp-btn" title="Restore PRJ-001 backup JSON" style="background:rgba(52,211,153,0.16);border:1px solid #34d399;color:#34d399;padding:3px 8px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:10px;font-weight:700;">IMPORT (.JSON)</button>' +
      '<input id="prj001-file-in" type="file" accept=".json,application/json" style="display:none;">';

    if (resetBtn) resetBtn.insertAdjacentElement('afterend', wrap);
    else bar.prepend(wrap);

    wrap.querySelector('#prj001-wipe-btn').onclick = () => {
      if (confirm('Clear PRJ-001 test sessions and reset local stats to 0? (Fitness logs stay untouched.)')) {
        wipeTelemetryOnly();
      }
    };

    wrap.querySelector('#prj001-exp-btn').onclick = exportTelemetryJSON;

    const fileIn = wrap.querySelector('#prj001-file-in');
    wrap.querySelector('#prj001-imp-btn').onclick = () => fileIn.click();
    fileIn.onchange = e => importTelemetryJSON(e.target.files[0]);
  }

  const obs = new MutationObserver(mountTelemetryTools);
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
