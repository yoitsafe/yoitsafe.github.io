/* ==========================================================================
   ENGINEER 0001 // TRACK 04 — CHESS OPENING ENGINE & PLAYABLE PIANO WORKSPACES
   ========================================================================== */

window.HOBBY_MODULES = new Array(
  {
    id: 'H001',
    track: 'hobby',
    domain: 'Languages & Hobbies',
    title: 'Chess Opening & Tactical Trainer',
    desc: 'Playable 8x8 board with deep opening theory, sharp tactical traps, and instant mistake-stopping.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // OPENING DEVELOPMENT & CENTER CONTROL',
        title: 'Why Every Opening Fights for e4, d4, e5, and d5',
        body: 'The four central squares control the entire board. In the first 8–10 moves, prioritize occupying or attacking the center with pawns, developing knights before bishops, castling early to safeguard your king, and never moving the same piece twice without a concrete tactical reason.'
      },
      {
        step: 'LESSON 02 // RECOGNIZING TACTICAL BLUNDERS EARLY',
        title: 'Pins, Forks, and Weak f2/f7 Squares',
        body: 'Before castling, f2 (for White) and f7 (for Black) are defended only by the King. Sharp lines like the Fried Liver Attack (Ng5 + Bc4) or Sicilian Najdorf punish slow flank pawn moves with immediate central breaks.'
      }
    ),
    explore: new Array(
      'Ruy Lopez (Spanish): 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6.',
      'Sicilian Najdorf: 1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 (controls b5 and prepares ...e5).',
      'Queen\'s Gambit Declined: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7.',
      'King\'s Indian Defense: 1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O.'
    ),
    simConfig: {
      type: 'chess_engine',
      openings: new Array(
        {
          name: 'Ruy Lopez: Morphy Defense',
          eco: 'C78',
          side: 'white',
          moves: new Array(
            { from: 'e2', to: 'e4', san: '1. e4', replyFrom: 'e7', replyTo: 'e5', replySan: '1...e5', hint: 'Claim the center with your king pawn (e2 to e4).' },
            { from: 'g1', to: 'f3', san: '2. Nf3', replyFrom: 'b8', replyTo: 'c6', replySan: '2...Nc6', hint: 'Develop kingside knight to attack e5 (g1 to f3).' },
            { from: 'f1', to: 'b5', san: '3. Bb5', replyFrom: 'a7', replyTo: 'a6', replySan: '3...a6', hint: 'Pin or pressure the defender of e5 with the Spanish Bishop (f1 to b5).' },
            { from: 'b5', to: 'a4', san: '4. Ba4', replyFrom: 'g8', replyTo: 'f6', replySan: '4...Nf6', hint: 'Maintain the diagonal tension by retreating to a4 (b5 to a4).' },
            { from: 'e1', to: 'g1', san: '5. O-O', replyFrom: 'f8', replyTo: 'e7', replySan: '5...Be7', hint: 'Castle kingside to tuck your king and activate the rook (click e1 then g1).' },
            { from: 'f1', to: 'e1', san: '6. Re1', replyFrom: 'b7', replyTo: 'b5', replySan: '6...b5', hint: 'Defend e4 and prepare c3-d4 central expansion (f1 to e1).' },
            { from: 'a4', to: 'b3', san: '7. Bb3', replyFrom: 'd7', replyTo: 'd6', replySan: '7...d6', hint: 'Retreat the bishop to safety on the a2-g8 diagonal (a4 to b3).' },
            { from: 'c2', to: 'c3', san: '8. c3', replyFrom: 'e8', replyTo: 'g8', replySan: '8...O-O', hint: 'Support the d4 pawn push and give the bishop a retreat square (c2 to c3).' }
          )
        },
        {
          name: 'Sicilian Defense: Najdorf System',
          eco: 'B90',
          side: 'black',
          preMove: { from: 'e2', to: 'e4', san: '1. e4' },
          moves: new Array(
            { from: 'c7', to: 'c5', san: '1...c5', replyFrom: 'g1', replyTo: 'f3', replySan: '2. Nf3', hint: 'Counter White\'s center asymmetrically from the flank (c7 to c5).' },
            { from: 'd7', to: 'd6', san: '2...d6', replyFrom: 'd2', replyTo: 'd4', replySan: '3. d4', hint: 'Control e5 and prepare kingside knight development (d7 to d6).' },
            { from: 'c5', to: 'd4', san: '3...cxd4', replyFrom: 'f3', replyTo: 'd4', replySan: '4. Nxd4', hint: 'Trade your flank c-pawn for White\'s central d-pawn (c5 to d4).' },
            { from: 'g8', to: 'f6', san: '4...Nf6', replyFrom: 'b1', replyTo: 'c3', replySan: '5. Nc3', hint: 'Develop with tempo by attacking White\'s undefended e4 pawn (g8 to f6).' },
            { from: 'a7', to: 'a6', san: '5...a6', replyFrom: 'c1', replyTo: 'g5', replySan: '6. Bg5', hint: 'Play the signature Najdorf move controlling b5 (a7 to a6).' },
            { from: 'e7', to: 'e6', san: '6...e6', replyFrom: 'f2', replyTo: 'f4', replySan: '7. f4', hint: 'Blunt the g5 bishop and reinforce d5 (e7 to e6).' }
          )
        },
        {
          name: 'Queen\'s Gambit Declined: Orthodox',
          eco: 'D37',
          side: 'white',
          moves: new Array(
            { from: 'd2', to: 'd4', san: '1. d4', replyFrom: 'd7', replyTo: 'd5', replySan: '1...d5', hint: 'Open with the queen pawn (d2 to d4).' },
            { from: 'c2', to: 'c4', san: '2. c4', replyFrom: 'e7', replyTo: 'e6', replySan: '2...e6', hint: 'Offer the c4 wing pawn to undermine Black\'s d5 center (c2 to c4).' },
            { from: 'b1', to: 'c3', san: '3. Nc3', replyFrom: 'g8', replyTo: 'f6', replySan: '3...Nf6', hint: 'Increase pressure on d5 and control e4 (b1 to c3).' },
            { from: 'c1', to: 'g5', san: '4. Bg5', replyFrom: 'f8', replyTo: 'e7', replySan: '4...Be7', hint: 'Pin the f6 knight to intensify central pressure (c1 to g5).' },
            { from: 'e2', to: 'e3', san: '5. e3', replyFrom: 'e8', replyTo: 'g8', replySan: '5...O-O', hint: 'Solidify the center and open the f1 bishop diagonal (e2 to e3).' },
            { from: 'g1', to: 'f3', san: '6. Nf3', replyFrom: 'b8', replyTo: 'd7', replySan: '6...Nbd7', hint: 'Complete minor-piece development toward e5 (g1 to f3).' }
          )
        }
      )
    },
    scenarios: new Array()
  }
);
window.HOBBY_MODULES.push(
  {
    id: 'H002',
    track: 'hobby',
    domain: 'Languages & Hobbies',
    title: 'Music Theory & Sight-Reading',
    desc: 'Interactive Web-Audio piano keyboard, treble/bass staff reader, intervals, and chord voicings.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // HALF-STEPS, WHOLE-STEPS & INTERVALS',
        title: 'Measuring Distance Between Any Two Notes',
        body: 'Every adjacent key on a piano (including black keys) is 1 half-step (semitone). Two half-steps equal 1 whole-step. Major scales follow the exact pattern W-W-H-W-W-W-H. Click the piano keys in the center stage to hear each pitch and see its frequency.'
      },
      {
        step: 'LESSON 02 // BUILDING MAJOR, MINOR & DIMINISHED TRIADS',
        title: 'Stacking Thirds to Form Harmony',
        body: 'A Major triad stacks a Major 3rd (4 half-steps) + Minor 3rd (3 half-steps), giving root-3-5 (e.g., C - E - G). Lowering the middle note by one half-step creates a Minor triad (C - Eb - G); lowering both the 3rd and 5th creates a Diminished triad (C - Eb - Gb).'
      },
      {
        step: 'LESSON 03 // READING TREBLE & BASS CLEF LINES',
        title: 'Instant Staff Sight-Reading Anchors',
        body: 'In Treble Clef (G clef), the five lines from bottom to top are E4 - G4 - B4 - D5 - F5, and the four spaces spell F4 - A4 - C5 - E5. Middle C (C4) sits on the first ledger line directly below the treble staff.'
      }
    ),
    explore: new Array(
      'Circle of Fifths (Sharps): C (0) -> G (1: F#) -> D (2: F#, C#) -> A (3: F#, C#, G#) -> E (4) -> B (5).',
      'Circle of Fifths (Flats): F (1: Bb) -> Bb (2: Bb, Eb) -> Eb (3: Bb, Eb, Ab) -> Ab (4) -> Db (5).',
      'Seventh Chords: Major 7 (1 - 3 - 5 - 7) | Dominant 7 (1 - 3 - 5 - b7) | Minor 7 (1 - b3 - 5 - b7).'
    ),
    simConfig: {
      type: 'piano_staff',
      controls: new Array()
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // CHORD VOICING: Which exact notes form an F# Minor triad (root - b3 - 5)?',
        opts: new Array('F# - A - C#', 'F# - A# - C#', 'F# - A - C'),
        ans: 0,
        exp: 'F# Major is F# - A# - C#. Lowering the third (A#) by a half-step yields F# Minor: F# - A - C#.'
      },
      {
        prompt: 'SCENARIO 02 // KEY SIGNATURES: A piece is written with 3 flats (Bb, Eb, Ab) and resolves to a minor tonic. Identify the relative minor key:',
        opts: new Array('C Minor', 'Eb Major', 'F Minor'),
        ans: 0,
        exp: 'Three flats belong to Eb Major; counting down 3 half-steps from Eb gives its relative minor, C Minor.'
      },
      {
        prompt: 'SCENARIO 03 // INTERVAL IDENTIFICATION: How many half-steps span a Dominant 7th interval (from root up to b7, e.g., G4 to F5)?',
        opts: new Array('10 half-steps (Minor 7th)', '11 half-steps (Major 7th)', '9 half-steps (Major 6th)'),
        ans: 0,
        exp: 'An octave is 12 half-steps; a minor 7th (b7) is 2 half-steps below the octave -> 10 half-steps.'
      }
    )
  }
);
/* ==========================================================================
   H002 // Jazz Chord Stacker & Polyphonic Voicing Lab
   ========================================================================== */
(function () {
  'use strict';

  const ROOTS = [
    { name: 'C', semi: 0 }, { name: 'Db', semi: 1 }, { name: 'D', semi: 2 },
    { name: 'Eb', semi: 3 }, { name: 'E', semi: 4 }, { name: 'F', semi: 5 },
    { name: 'Gb', semi: 6 }, { name: 'G', semi: 7 }, { name: 'Ab', semi: 8 },
    { name: 'A', semi: 9 }, { name: 'Bb', semi: 10 }, { name: 'B', semi: 11 }
  ];

  const VOICINGS = {
    'maj7 (1-3-5-7)':,
    'm7 (1-b3-5-b7)':,
    'dom7 (1-3-5-b7)':,
    'm7b5 (1-b3-b5-b7)':,
    'dim7 (1-b3-b5-bb7)':,
    'maj9 (1-3-5-7-9)':,
    'm9 (1-b3-5-b7-9)':,
    '7#9 (1-3-5-b7-#9)':,
    'sus4 (1-4-5-b7)':     [0, 5, 7, 10]
  };

  let audioCtx = null;
  let stackedNotes = new Set();
  let holdMode = false;

  function playFreq(freq, delay) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime + (delay || 0);
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc2.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.45);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.5);
    osc2.stop(now + 1.5);
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function midiToName(midi) {
    const names = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
    return names[midi % 12] + (Math.floor(midi / 12) - 1);
  }

  function mountJazzStacker() {
    const txt = document.body.innerText || '';
    if (!txt.includes('H002') && !txt.includes('Music Theory')) return;
    if (document.getElementById('h002-jazz-stacker')) return;

    const host =
      document.querySelector('#workspace-center') ||
      document.querySelector('.workspace-main') ||
      document.querySelector('main');
    if (!host) return;

    const panel = document.createElement('div');
    panel.id = 'h002-jazz-stacker';
    panel.style.cssText =
      'margin:12px 0;padding:12px 14px;background:rgba(15,23,42,0.94);border:1px solid rgba(56,189,248,0.35);border-radius:8px;font-family:"JetBrains Mono",monospace;color:#e2e8f0;';

    panel.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
        '<span style="font-size:11px;font-weight:700;color:#38bdf8;">H002 // JAZZ CHORD STACKER & VOICING LAB</span>' +
        '<div style="display:flex;gap:6px;">' +
          '<button id="h002-hold-btn" style="background:rgba(30,41,59,0.9);border:1px solid #64748b;color:#cbd5e1;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">STACK HOLD: OFF</button>' +
          '<button id="h002-clear-btn" style="background:rgba(248,113,113,0.15);border:1px solid #f87171;color:#fca5a5;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">CLEAR</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;">' +
        '<select id="h002-root" style="background:#060b14;border:1px solid rgba(56,189,248,0.4);color:#38bdf8;padding:5px 8px;border-radius:4px;font-family:\'JetBrains Mono\',monospace;font-size:11px;">' +
          ROOTS.map(r => '<option value="' + r.semi + '">' + r.name + '</option>').join('') +
        '</select>' +
        '<select id="h002-voicing" style="background:#060b14;border:1px solid rgba(56,189,248,0.4);color:#f8fafc;padding:5px 8px;border-radius:4px;font-family:\'JetBrains Mono\',monospace;font-size:11px;">' +
          Object.keys(VOICINGS).map(v => '<option value="' + v + '">' + v + '</option>').join('') +
        '</select>' +
        '<button id="h002-play-block" style="background:#0284c7;border:1px solid #38bdf8;color:#fff;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:11px;font-weight:700;">▶ PLAY CHORD</button>' +
        '<button id="h002-play-arp" style="background:rgba(52,211,153,0.18);border:1px solid #34d399;color:#34d399;padding:5px 10px;border-radius:4px;cursor:pointer;font-size:11px;font-weight:700;">▶ ARPEGGIATE</button>' +
      '</div>' +
      '<div id="h002-stack-readout" style="font-size:11px;color:#fbbf24;background:#060b14;padding:6px 10px;border:1px solid rgba(56,189,248,0.2);border-radius:4px;">' +
        'ACTIVE STACK: C4 - E4 - G4 - B4 (Cmaj7)' +
      '</div>';

    host.prepend(panel);

    const rootSel = panel.querySelector('#h002-root');
    const voicSel = panel.querySelector('#h002-voicing');
    const readout = panel.querySelector('#h002-stack-readout');
    const holdBtn = panel.querySelector('#h002-hold-btn');

    function triggerVoicing(arpeggiate) {
      const rootSemi = parseInt(rootSel.value, 10);
      const intervals = VOICINGS[voicSel.value];
      const baseMidi = 60 + rootSemi; // C4 octave
      const midis = intervals.map(iv => baseMidi + iv);
      stackedNotes = new Set(midis);

      midis.forEach((m, idx) => playFreq(midiToFreq(m), arpeggiate ? idx * 0.11 : 0));
      const rootName = ROOTS.find(r => r.semi === rootSemi).name;
      readout.textContent = 'ACTIVE STACK: ' + midis.map(midiToName).join(' - ') + ' (' + rootName + ' ' + voicSel.value.split(' ')[0] + ')';
    }

    panel.querySelector('#h002-play-block').onclick = () => triggerVoicing(false);
    panel.querySelector('#h002-play-arp').onclick = () => triggerVoicing(true);

    holdBtn.onclick = () => {
      holdMode = !holdMode;
      holdBtn.textContent = holdMode ? 'STACK HOLD: ON' : 'STACK HOLD: OFF';
      holdBtn.style.borderColor = holdMode ? '#34d399' : '#64748b';
      holdBtn.style.color = holdMode ? '#34d399' : '#cbd5e1';
    };

    panel.querySelector('#h002-clear-btn').onclick = () => {
      stackedNotes.clear();
      readout.textContent = 'ACTIVE STACK: NONE (Select a voicing or toggle STACK HOLD)';
    };

    // Allow clicking existing piano keys to stack notes when STACK HOLD is ON
    host.addEventListener('click', e => {
      if (!holdMode) return;
      const keyEl = e.target.closest('[data-note],[data-midi],.piano-key,.white-key,.black-key');
      if (!keyEl) return;
      const label = (keyEl.dataset.note || keyEl.textContent || '').trim();
      const map = { C4: 60, 'C#4': 61, D4: 62, 'D#4': 63, E4: 64, F4: 65, 'F#4': 66, G4: 67, 'G#4': 68, A4: 69, 'A#4': 70, B4: 71, C5: 72, 'C#5': 73, D5: 74, 'D#5': 75, E5: 76, F5: 77, G5: 79 };
      const midi = parseInt(keyEl.dataset.midi, 10) || map[label];
      if (midi) {
        if (stackedNotes.has(midi)) stackedNotes.delete(midi);
        else stackedNotes.add(midi);
        const arr = Array.from(stackedNotes).sort((a, b) => a - b);
        arr.forEach(m => playFreq(midiToFreq(m), 0));
        readout.textContent = arr.length ? 'CUSTOM STACK: ' + arr.map(midiToName).join(' - ') : 'ACTIVE STACK: NONE';
      }
    });
  }

  const obs = new MutationObserver(mountJazzStacker);
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
