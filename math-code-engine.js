/* ==========================================================================
   ENGINEER 0001 // KATEX MATH TYPESETTING & LIVE CODE EXECUTION SANDBOX
   ========================================================================== */

(function initKatexLoader() {
  const cdn = ['https:', '', 'cdn.jsdelivr.net', 'npm', 'katex@0.16.11', 'dist'].join('/');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = cdn + '/katex.min.css';
  document.head.appendChild(link);

  const s1 = document.createElement('script');
  s1.src = cdn + '/katex.min.js';
  s1.onload = () => {
    const s2 = document.createElement('script');
    s2.src = cdn + '/contrib/auto-render.min.js';
    s2.onload = () => { window.katexReady = true; renderMathInWorkspace(); };
    document.head.appendChild(s2);
  };
  document.head.appendChild(s1);
})();

function renderMathInWorkspace() {
  if (!window.katexReady || typeof renderMathInElement !== 'function') return;
  const targets = [
    document.getElementById('ws-left-col'),
    document.getElementById('ws-center-col'),
    document.getElementById('ws-fe-drawer')
  ];
  targets.forEach(el => {
    if (el) {
      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  });
}


// Upgrade key engineering formulas with crisp LaTeX notation
window.addEventListener('DOMContentLoaded', () => {
  const latexExplore = {
    E001: [
      '$$M = 3(L - 1) - 2J_1 - J_2 \\quad | \\quad s + l \\le p + q \\text{ (Grashof Mobility)}$$',
      '$$\\mathbf{v}_{B/A} = \\boldsymbol{\\omega} \\times \\mathbf{r}_{B/A}, \\quad \\mathbf{a}_{\\text{Coriolis}} = 2\\boldsymbol{\\omega} \\times \\mathbf{v}_{\\text{rel}}$$',
      '$$\\frac{\\omega_{\\text{ring}} - \\omega_{\\text{arm}}}{\\omega_{\\text{sun}} - \\omega_{\\text{arm}}} = -\\frac{N_{\\text{sun}}}{N_{\\text{ring}}}, \\quad \\Delta KE = I\\omega_{\\text{avg}}^2 C_s$$'
    ],
    E002: [
      '$$V_{\\text{th}} = V_{\\text{oc}}, \\quad R_{\\text{th}} = \\frac{V_{\\text{oc}}}{I_{\\text{sc}}}, \\quad P_{\\max} = \\frac{V_{\\text{th}}^2}{4R_{\\text{th}}} \\text{ at } R_L = R_{\\text{th}}$$',
      '$$x(t) = x(\\infty) + \\left[x(0^+) - x(\\infty)\\right]e^{-t/\\tau}, \\quad \\tau_{RC} = R_{\\text{th}}C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}}$$',
      '$$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Z_L = j\\omega L, \\quad Z_C = \\frac{1}{j\\omega C}, \\quad \\mathbf{F} = q(\\mathbf{v} \\times \\mathbf{B})$$'
    ],
    E003: [
      '$$y = y_f + x\\,y_{fg} \\quad (0 \\le x \\le 1), \\quad W_b = \\int_1^2 P\\,dV = \\frac{P_2 V_2 - P_1 V_1}{1 - n}$$',
      '$$\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}, \\quad \\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}, \\quad s_2 - s_1 = c_p \\ln\\frac{T_2}{T_1} - R \\ln\\frac{P_2}{P_1}$$',
      '$$\\eta_{\\text{Carnot}} = 1 - \\frac{T_L}{T_H}, \\quad \\eta_{\\text{Brayton}} = 1 - r_p^{(1-k)/k}, \\quad \\text{COP}_R = \\frac{h_1 - h_4}{h_2 - h_1}$$'
    ],
    E004: [
      '$$\\text{Rank}(A) + \\text{Nullity}(A) = n, \\quad \\det(A) = \\prod_{i=1}^n \\lambda_i, \\quad \\text{tr}(A) = \\sum_{i=1}^n \\lambda_i$$',
      '$$\\nabla f = \\lambda \\nabla g, \\quad dV_{\\text{sph}} = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$$',
      '$$\\iint_S (\\nabla \\times \\mathbf{F}) \\cdot \\mathbf{n}\\,dS = \\oint_C \\mathbf{F} \\cdot d\\mathbf{r}, \\quad \\iiint_E (\\nabla \\cdot \\mathbf{F})\\,dV = \\iint_S (\\mathbf{F} \\cdot \\mathbf{n})\\,dS$$'
    ],
    E006: [
      '$$\\sigma = \\frac{My}{I}, \\quad \\tau = \\frac{Tr}{J}, \\quad \\delta = \\frac{PL}{AE}, \\quad A_1 V_1 = A_2 V_2$$',
      '$$\\frac{P_1}{\\gamma} + \\frac{V_1^2}{2g} + z_1 = \\frac{P_2}{\\gamma} + \\frac{V_2^2}{2g} + z_2, \\quad \\dot{Q}_{\\text{cond}} = -kA\\frac{dT}{dx}$$'
    ]
  };

  getAllModules().forEach(m => {
    if (latexExplore[m.id]) m.explore = latexExplore[m.id];
  });

  const feDrawer = document.getElementById('ws-fe-drawer');
  if (feDrawer) {
    feDrawer.innerHTML = '<strong>FE REFERENCE EQUATIONS:</strong> &nbsp; $v^2 = v_0^2 + 2a(s - s_0)$ &nbsp;|&nbsp; $\\tau_{RC} = RC$ &nbsp;|&nbsp; $\\eta_{\\text{Carnot}} = 1 - \\frac{T_L}{T_H}$ &nbsp;|&nbsp; $\\delta = \\frac{PL}{AE}$ &nbsp;|&nbsp; $A_1 V_1 = A_2 V_2$';
  }
});

/* ==========================================================================
   LIVE INTERACTIVE CODE SANDBOX (MATLAB / PYTHON / C++) & KATEX HOOK
   ========================================================================== */

window.addEventListener('DOMContentLoaded', () => {
  const origRenderWorkspace = renderWorkspace;
  renderWorkspace = function() {
    origRenderWorkspace();
    setTimeout(renderMathInWorkspace, 15);
  };

  const prevDrawSim = drawInteractiveSim;
  drawInteractiveSim = function(centerEl) {
    if (currentMod && (currentMod.id === 'C001' || currentMod.id === 'C002' || currentMod.id === 'C003')) {
      stopSimAnimation();
      const box = document.createElement('div');
      box.className = 'hud-box';
      box.style.width = '100%';
      box.style.maxWidth = '720px';

      const hdr = document.createElement('div');
      hdr.className = 'hud-box-header';
      hdr.innerHTML = '<span class="text-cyan">LIVE INTERACTIVE SANDBOX // ' + currentMod.id + '</span><span>EDIT PARAMETERS &amp; EXECUTE</span>';

      const editor = document.createElement('textarea');
      editor.className = 'mono';
      editor.rows = 6;
      editor.style.width = '100%';
      editor.style.background = '#050811';
      editor.style.color = '#f8fafc';
      editor.style.border = '1px solid #2e405e';
      editor.style.padding = '12px';
      editor.style.fontSize = '13px';
      editor.style.lineHeight = '1.6';
      editor.style.resize = 'vertical';

      const presets = {
        C001: 'a11 = 3; a12 = 4;\na21 = 1; a22 = 2;\n% Computes element-wise square (A .^ 2) & determinant det(A)',
        C002: 'rows = 4;\ncols = 3;\nscale = 2.5;\n# Broadcasts (rows, 1) + (1, cols) and computes Frobenius norm',
        C003: 'int x = 25;\nint delta = 15;\n// Simulates int* ptr = &x; *ptr += delta; at stack address 0x7ff0'
      };
      editor.value = presets[currentMod.id];

      const runBar = document.createElement('div');
      runBar.style.display = 'flex';
      runBar.style.justifyContent = 'space-between';
      runBar.style.alignItems = 'center';
      runBar.style.marginTop = '10px';
      runBar.style.marginBottom = '10px';

      const runBtn = document.createElement('button');
      runBtn.className = 'btn-primary';
      runBtn.textContent = '▶ RUN CODE';

      const resetBtn = document.createElement('button');
      resetBtn.textContent = 'RESET PRESET';
      resetBtn.onclick = () => { editor.value = presets[currentMod.id]; executeSandbox(); };

      runBar.append(runBtn, resetBtn);

      const consoleOut = document.createElement('pre');
      consoleOut.className = 'mono';
      consoleOut.style.background = '#060911';
      consoleOut.style.border = '1px solid #1c2638';
      consoleOut.style.borderLeft = '3px solid #34d399';
      consoleOut.style.padding = '12px';
      consoleOut.style.fontSize = '12.5px';
      consoleOut.style.color = '#e2e8f0';
      consoleOut.style.whiteSpace = 'pre-wrap';

      function executeSandbox() {
        const src = editor.value;
        const getNum = (name, fallback) => {
          const m = src.match(new RegExp(name + '\\s*=\\s*(-?\\d+(?:\\.\\d+)?)'));
          return m ? Number(m[1]) : fallback;
        };

        if (currentMod.id === 'C001') {
          const a11 = getNum('a11', 3), a12 = getNum('a12', 4);
          const a21 = getNum('a21', 1), a22 = getNum('a22', 2);
          const det = a11 * a22 - a12 * a21;
          consoleOut.textContent =
            '>> A = [' + a11 + '  ' + a12 + '; ' + a21 + '  ' + a22 + ']\n' +
            '>> A .^ 2 (Element-wise) = [' + (a11*a11) + '  ' + (a12*a12) + '; ' + (a21*a21) + '  ' + (a22*a22) + ']\n' +
            '>> det(A) = ' + det + (det === 0 ? '  [WARNING: Matrix is singular]' : '  [Invertible]');
        } else if (currentMod.id === 'C002') {
          const r = Math.max(1, Math.min(12, Math.round(getNum('rows', 4))));
          const c = Math.max(1, Math.min(12, Math.round(getNum('cols', 3))));
          const s = getNum('scale', 2.5);
          const norm = Math.sqrt(r * c * s * s).toFixed(3);
          consoleOut.textContent =
            '>>> Broadcast Output Shape: (' + r + ', ' + c + ')  |  Total Elements: ' + (r * c) + '\n' +
            '>>> Memory Buffer Size (float64): ' + (r * c * 8) + ' bytes\n' +
            '>>> np.linalg.norm(M * ' + s + ') = ' + norm;
        } else if (currentMod.id === 'C003') {
          const x = Math.round(getNum('x', 25));
          const delta = Math.round(getNum('delta', 15));
          consoleOut.textContent =
            '[STACK 0x7ff0] int x   = ' + x + '  -> after (*ptr += ' + delta + ') -> ' + (x + delta) + '\n' +
            '[STACK 0x7fe8] int* ptr = 0x7ff0 (dereferenced value *ptr = ' + (x + delta) + ')\n' +
            '[ALIAS  0x7ff0] int& ref = ' + (x + delta);
        }
      }

      runBtn.onclick = executeSandbox;
      executeSandbox();

      box.append(hdr, editor, runBar, consoleOut);
      centerEl.appendChild(box);
      return;
    }
    prevDrawSim(centerEl);
  };
});

