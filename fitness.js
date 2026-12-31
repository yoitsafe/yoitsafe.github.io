/* ==========================================================================
   ENGINEER 0001 // LIVE US TIMEZONES & BIOMETRIC FITNESS TELEMETRY (LOCAL)
   ========================================================================== */

(function initUsTimezones() {
  function updateClocks() {
    const now = new Date();
    const fmt = (tz) => now.toLocaleTimeString('en-US', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
    const elEst = document.getElementById('tz-est');
    const elCst = document.getElementById('tz-cst');
    const elPst = document.getElementById('tz-pst');
    if (elEst) elEst.textContent = fmt('America/New_York');
    if (elCst) elCst.textContent = fmt('America/Chicago');
    if (elPst) elPst.textContent = fmt('America/Los_Angeles');
  }
  updateClocks();
  setInterval(updateClocks, 1000);
})();

const FITNESS_KEY = 'eng01_fitness_v1';

const MET_VALUES = {
  'Calisthenics — Skill & Statics (Planche / Lever / Handstand)': 5.5,
  'Calisthenics — High-Intensity Circuit (Pull-Ups / Dips / Muscle-Ups)': 8.0,
  'Dumbbell Strength — Hypertrophy / Progressive Overload': 6.0,
  'Dumbbell Conditioning — Metabolic / Supersets': 7.5,
  'Core & Mobility / Active Recovery': 3.5
};

function loadFitnessData() {
  try {
    const raw = localStorage.getItem(FITNESS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    profile: { weightLbs: 165, heightIn: 70, age: 20, bmrFactor: 1.0 },
    logs: new Array(),
    routines: new Array(
      { category: 'CALISTHENICS', title: 'Upper Body Statics & Pulling (Template)', items: 'Add your custom holds, sets, and reps here.' },
      { category: 'DUMBBELLS', title: 'Dumbbell Push / Pull / Legs (Template)', items: 'Add your custom dumbbell exercises and weights here.' }
    )
  };
}

function saveFitnessData(data) {
  localStorage.setItem(FITNESS_KEY, JSON.stringify(data));
}

function calculateCaloriesBurned(category, durationMin, profile) {
  const met = MET_VALUES[category] || 6.0;
  const weightKg = (Number(profile.weightLbs) || 165) * 0.453592;
  const hours = (Number(durationMin) || 30) / 60;
  const factor = Number(profile.bmrFactor) || 1.0;
  return Math.round(met * weightKg * hours * factor);
}
/* ==========================================================================
   FITNESS VIEW RENDERER (BIOMETRIC PROFILE, BACKDATE LOGGING & ROUTINES)
   ========================================================================== */

function renderFitnessView() {
  const root = document.getElementById('fitness-root');
  if (!root) return;
  const data = loadFitnessData();
  const totalSessions = data.logs.length;
  const totalKcal = data.logs.reduce((acc, item) => acc + (Number(item.kcal) || 0), 0);
  const uniqueDays = new Set(data.logs.map(l => l.date)).size;
  const todayIso = new Date().toISOString().split('T')[0];

  root.innerHTML = '';

  // 1. Header & JSON Sync Controls
  const header = document.createElement('div');
  header.style.display = 'flex';
  header.style.flexWrap = 'wrap';
  header.style.justifyContent = 'space-between';
  header.style.alignItems = 'flex-end';
  header.style.gap = '16px';
  header.style.borderBottom = '1px solid #1c2638';
  header.style.paddingBottom = '22px';
  header.style.marginBottom = '24px';

  header.innerHTML =
    '<div>' +
      '<div class="mono text-cyan" style="font-size: 12px; letter-spacing: 0.2em;">ENGINEER 0001 // KINESIS &amp; BIOMETRICS</div>' +
      '<h1 style="font-size: 38px; font-weight: 900; margin-top: 4px;">FITNESS &amp; TRAINING LOG</h1>' +
      '<p class="text-secondary" style="font-size: 14px; margin-top: 6px;">Saved locally on this device. Backdate missed sessions, track MET calorie expenditure, and store custom calisthenics &amp; dumbbell routines.</p>' +
    '</div>';

  const syncBtns = document.createElement('div');
  syncBtns.style.display = 'flex';
  syncBtns.style.gap = '8px';

  const expBtn = document.createElement('button');
  expBtn.className = 'btn-outline-cyan';
  expBtn.textContent = 'EXPORT BACKUP (.JSON)';
  expBtn.onclick = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'engineer01-fitness-' + todayIso + '.json';
    a.click();
  };

  const impBtn = document.createElement('button');
  impBtn.textContent = 'IMPORT (.JSON)';
  impBtn.onclick = () => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json';
    inp.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed && parsed.profile && Array.isArray(parsed.logs)) {
            saveFitnessData(parsed);
            renderFitnessView();
          }
        } catch (err) {}
      };
      reader.readAsText(file);
    };
    inp.click();
  };

  syncBtns.append(expBtn, impBtn);
  header.appendChild(syncBtns);
  root.appendChild(header);

  // 2. Top KPI Strip
  const kpiStrip = document.createElement('div');
  kpiStrip.className = 'grid-3';
  kpiStrip.style.marginBottom = '24px';
  kpiStrip.innerHTML =
    '<div class="hud-box"><div class="mono text-muted" style="font-size: 11px;">TOTAL WORKOUTS LOGGED</div><div style="font-size: 28px; font-weight: 900; margin-top: 6px;">' + totalSessions + '</div><div class="mono text-cyan" style="font-size: 11px; margin-top: 4px;">' + uniqueDays + ' ACTIVE TRAINING DAYS</div></div>' +
    '<div class="hud-box"><div class="mono text-muted" style="font-size: 11px;">CUMULATIVE CALORIES BURNED</div><div class="text-amber" style="font-size: 28px; font-weight: 900; margin-top: 6px;">' + totalKcal.toLocaleString() + ' kcal</div><div class="mono text-muted" style="font-size: 11px; margin-top: 4px;">CALIBRATED TO ' + data.profile.weightLbs + ' LBS</div></div>' +
    '<div class="hud-box"><div class="mono text-muted" style="font-size: 11px;">STORAGE &amp; SYNC</div><div class="text-emerald" style="font-size: 28px; font-weight: 900; margin-top: 6px;">LOCAL ACTIVE</div><div class="mono text-muted" style="font-size: 11px; margin-top: 4px;">PER-DEVICE BROWSER VAULT</div></div>';
  root.appendChild(kpiStrip);

  // 3. Two-Column Logger + Biometric Calibration
  const mainGrid = document.createElement('div');
  mainGrid.className = 'grid-2';
  mainGrid.style.marginBottom = '24px';

  // Left: Backdate-Capable Workout Check-In
  const logCard = document.createElement('div');
  logCard.className = 'hud-box';
  logCard.innerHTML = '<div class="hud-box-header"><span class="text-cyan">LOG WORKOUT SESSION (BACKDATE SUPPORTED)</span><span>CHECK-IN</span></div>';

  const form = document.createElement('div');
  form.style.display = 'flex';
  form.style.flexDirection = 'column';
  form.style.gap = '12px';

  const dateInput = document.createElement('input');
  dateInput.type = 'date';
  dateInput.value = todayIso;
  dateInput.style.cssText = 'background:#060911;border:1px solid #2e405e;color:#f8fafc;padding:9px 12px;font-family:var(--font-mono);font-size:13px;';

  const typeSelect = document.createElement('select');
  typeSelect.style.cssText = 'background:#060911;border:1px solid #2e405e;color:#f8fafc;padding:9px 12px;font-family:var(--font-mono);font-size:12px;';
  Object.keys(MET_VALUES).forEach(k => {
    const opt = document.createElement('option');
    opt.value = k;
    opt.textContent = k;
    typeSelect.appendChild(opt);
  });

  const durInput = document.createElement('input');
  durInput.type = 'number';
  durInput.min = '5';
  durInput.max = '300';
  durInput.value = '45';
  durInput.placeholder = 'Duration (minutes)';
  durInput.style.cssText = 'background:#060911;border:1px solid #2e405e;color:#f8fafc;padding:9px 12px;font-family:var(--font-mono);font-size:13px;';

  const notesInput = document.createElement('input');
  notesInput.type = 'text';
  notesInput.placeholder = 'Session focus (e.g., Weighted Pull-ups + DB Press)';
  notesInput.style.cssText = 'background:#060911;border:1px solid #2e405e;color:#f8fafc;padding:9px 12px;font-size:13px;';

  const submitBtn = document.createElement('button');
  submitBtn.className = 'btn-primary';
  submitBtn.textContent = '+ RECORD WORKOUT & CALCULATE KCAL';
  submitBtn.onclick = () => {
    const kcal = calculateCaloriesBurned(typeSelect.value, durInput.value, data.profile);
    data.logs.unshift({
      date: dateInput.value || todayIso,
      type: typeSelect.value,
      duration: Number(durInput.value) || 45,
      notes: notesInput.value.trim() || 'Logged training session',
      kcal
    });
    data.logs.sort((a, b) => b.date.localeCompare(a.date));
    saveFitnessData(data);
    renderFitnessView();
  };

  form.append(dateInput, typeSelect, durInput, notesInput, submitBtn);
  logCard.appendChild(form);

  // Right: Biometric Calibration Profile
  const bioCard = document.createElement('div');
  bioCard.className = 'hud-box';
  bioCard.innerHTML = '<div class="hud-box-header"><span class="text-cyan">BIOMETRIC METABOLIC CALIBRATION</span><span>SAVED LOCALLY</span></div>';

  const bioGrid = document.createElement('div');
  bioGrid.style.display = 'grid';
  bioGrid.style.gridTemplateColumns = '1fr 1fr';
  bioGrid.style.gap = '12px';

  const mkField = (label, val) => {
    const wrap = document.createElement('div');
    const lbl = document.createElement('label');
    lbl.className = 'mono text-muted';
    lbl.style.fontSize = '11px';
    lbl.textContent = label;
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.step = '0.05';
    inp.value = val;
    inp.style.cssText = 'width:100%;margin-top:4px;background:#060911;border:1px solid #2e405e;color:#f8fafc;padding:8px 10px;font-family:var(--font-mono);font-size:13px;';
    wrap.append(lbl, inp);
    return { wrap, inp };
  };

  const fWeight = mkField('BODY WEIGHT (LBS)', data.profile.weightLbs);
  const fHeight = mkField('HEIGHT (INCHES)', data.profile.heightIn);
  const fAge = mkField('AGE (YEARS)', data.profile.age);
  const fFactor = mkField('METABOLIC MULTIPLIER (0.85–1.25)', data.profile.bmrFactor);

  bioGrid.append(fWeight.wrap, fHeight.wrap, fAge.wrap, fFactor.wrap);

  const saveBioBtn = document.createElement('button');
  saveBioBtn.className = 'btn-outline-cyan';
  saveBioBtn.style.marginTop = '14px';
  saveBioBtn.style.width = '100%';
  saveBioBtn.textContent = 'SAVE BIOMETRIC PROFILE TO DEVICE';
  saveBioBtn.onclick = () => {
    data.profile = {
      weightLbs: Number(fWeight.inp.value) || 165,
      heightIn: Number(fHeight.inp.value) || 70,
      age: Number(fAge.inp.value) || 20,
      bmrFactor: Number(fFactor.inp.value) || 1.0
    };
    saveFitnessData(data);
    renderFitnessView();
  };

  bioCard.append(bioGrid, saveBioBtn);
  mainGrid.append(logCard, bioCard);
  root.appendChild(mainGrid);

  // 4. Custom Routines & Recent Workout History
  const bottomGrid = document.createElement('div');
  bottomGrid.className = 'grid-2';

  const routineBox = document.createElement('div');
  routineBox.className = 'hud-box';
  routineBox.innerHTML = '<div class="hud-box-header"><span class="text-cyan">CALISTHENICS &amp; DUMBBELL ROUTINE VAULT</span><span>CUSTOMIZABLE</span></div>';

  data.routines.forEach((rt, idx) => {
    const item = document.createElement('div');
    item.className = 'ws-panel-box';
    item.style.marginBottom = '10px';
    item.innerHTML = '<div class="mono text-amber" style="font-size:10px;">' + rt.category + '</div><div style="font-weight:700;font-size:14px;margin:4px 0;">' + rt.title + '</div><p class="text-secondary" style="font-size:13px;">' + rt.items + '</p>';
    routineBox.appendChild(item);
  });

  const addRtBtn = document.createElement('button');
  addRtBtn.className = 'btn-outline-cyan';
  addRtBtn.style.width = '100%';
  addRtBtn.textContent = '+ ADD YOUR CUSTOM ROUTINE';
  addRtBtn.onclick = () => {
    const title = prompt('Routine Name (e.g., Weighted Calisthenics Pull Day):');
    if (!title) return;
    const cat = prompt('Category (CALISTHENICS or DUMBBELLS):', 'CALISTHENICS') || 'CALISTHENICS';
    const items = prompt('Exercises, sets & reps:') || '';
    data.routines.push({ category: cat.toUpperCase(), title, items });
    saveFitnessData(data);
    renderFitnessView();
  };
  routineBox.appendChild(addRtBtn);

  const histBox = document.createElement('div');
  histBox.className = 'hud-box';

  const hHdr = document.createElement('div');
  hHdr.className = 'hud-box-header';
  const hTitle = document.createElement('span');
  hTitle.className = 'text-cyan';
  hTitle.textContent = 'RECENT TRAINING LOGS';
  const hCount = document.createElement('span');
  hCount.textContent = totalSessions + ' ENTRIES';
  hHdr.append(hTitle, hCount);
  histBox.appendChild(hHdr);

  if (data.logs.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.className = 'text-muted';
    emptyMsg.style.fontSize = '13px';
    emptyMsg.textContent = 'No sessions logged yet. Record your first workout above (including any missed past dates).';
    histBox.appendChild(emptyMsg);
  } else {
    data.logs.slice(0, 12).forEach((entry) => {
      const row = document.createElement('div');
      row.className = 'ws-panel-box';
      row.style.marginBottom = '8px';
      row.style.display = 'flex';
      row.style.justifyContent = 'space-between';
      row.style.alignItems = 'center';

      const leftInfo = document.createElement('div');
      const dateLine = document.createElement('div');
      dateLine.className = 'mono text-cyan';
      dateLine.style.fontSize = '11px';
      dateLine.textContent = entry.date + ' // ' + entry.duration + ' MIN';

      const typeLine = document.createElement('div');
      typeLine.style.fontWeight = '700';
      typeLine.style.fontSize = '13px';
      typeLine.textContent = entry.type;

      const noteLine = document.createElement('div');
      noteLine.className = 'text-secondary';
      noteLine.style.fontSize = '12px';
      noteLine.textContent = entry.notes;

      leftInfo.append(dateLine, typeLine, noteLine);

      const kcalBadge = document.createElement('div');
      kcalBadge.className = 'mono text-amber';
      kcalBadge.style.fontWeight = '800';
      kcalBadge.style.fontSize = '14px';
      kcalBadge.textContent = entry.kcal + ' kcal';

      row.append(leftInfo, kcalBadge);
      histBox.appendChild(row);
    });
  }

  bottomGrid.append(routineBox, histBox);
  root.appendChild(bottomGrid);
}

window.addEventListener('DOMContentLoaded', renderFitnessView);
