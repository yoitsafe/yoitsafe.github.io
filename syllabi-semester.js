/* ==========================================================================
   ENGINEER 0001 // 15-WEEK KATEX SYLLABI, DYNAMIC PROBLEMS & AI LANGUAGE COACH
   ========================================================================== */

(function upgradeToFullSemesterSyllabi() {
  const fullSyllabi = {
    E003: {
      lessons: new Array(
        {
          step: 'LECTURE 01 // DAY 1: SYSTEMS, PROPERTIES & STATE POSTULATE',
          title: 'Closed Systems, Control Volumes & Intensive vs. Extensive Properties',
          body: 'Day 1 starts with boundaries: a closed system has fixed mass ($dm = 0$), while a control volume allows mass flow ($\\dot{m} = \\rho A V$) across open ports. Intensive properties ($T, P, v, u, h, s$) are independent of mass; extensive properties ($V, U, H, S$) scale with mass. By the State Postulate, two independent intensive properties fix the state of a simple compressible substance.'
        },
        {
          step: 'LECTURE 02 // PURE SUBSTANCES & STEAM TABLE INTERPOLATION',
          title: 'Phase Boundaries, Saturation Dome & Quality ($x$)',
          body: 'At pressure $P$, phase change occurs at $T_{\\text{sat}}(P)$. Subcooled liquid has $T < T_{\\text{sat}}$; superheated vapor has $T > T_{\\text{sat}}$. Inside the two-phase vapor dome, quality $x = m_g / m_{\\text{total}} \\in [0, 1]$ governs every intensive property via linear interpolation: $y = y_f + x\\,y_{fg}$, where $y_{fg} = y_g - y_f$.'
        },
        {
          step: 'LECTURE 03 // CLOSED-SYSTEM FIRST LAW & MOVING BOUNDARY WORK',
          title: 'Polytropic Processes & Energy Conservation',
          body: 'Conservation of energy for a closed system: $Q - W = \\Delta U + \\Delta KE + \\Delta PE$. Moving piston boundary work is $W_b = \\int_1^2 P\\,dV$. For a polytropic ideal-gas process ($P V^n = C$): $W_b = \\frac{P_2 V_2 - P_1 V_1}{1 - n}$ for $n \\neq 1$, and $W_b = P_1 V_1 \\ln(V_2 / V_1)$ for $n = 1$ (isothermal).'
        },
        {
          step: 'LECTURE 04 // STEADY-FLOW CONTROL VOLUMES',
          title: 'Nozzles, Turbines, Compressors & Throttling Valves',
          body: 'Steady-flow energy balance per unit mass: $q - w = (h_2 - h_1) + \\frac{V_2^2 - V_1^2}{2} + g(z_2 - z_1)$. Adiabatic nozzles convert enthalpy to kinetic energy ($V_2 = \\sqrt{V_1^2 + 2(h_1 - h_2)}$); turbines extract shaft work ($w_t = h_1 - h_2$); throttling valves expand isenthalpically ($h_2 = h_1$).'
        },
        {
          step: 'LECTURE 05 // SECOND LAW, ENTROPY & ISENTROPIC EFFICIENCY',
          title: 'Clausius Inequality & Real Turbomachinery Losses',
          body: 'Clausius inequality: $\\Delta S \\ge \\int \\frac{\\delta Q}{T}$. For ideal gases with constant specific heats: $s_2 - s_1 = c_p \\ln(T_2/T_1) - R \\ln(P_2/P_1)$. Real turbines produce less work than ideal isentropic turbines: $\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}$. Real compressors require extra work: $\\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}$.'
        },
        {
          step: 'LECTURE 06 // VAPOR & GAS POWER + REFRIGERATION CYCLES',
          title: 'Rankine, Brayton, Otto & Vapor-Compression Cycles',
          body: 'Rankine steam cycle: pump ($w_p = v_f(P_2 - P_1)$), boiler ($q_{\\text{in}} = h_3 - h_2$), turbine ($w_t = h_3 - h_4$). Brayton gas turbine efficiency: $\\eta_{\\text{Brayton}} = 1 - r_p^{(1-k)/k}$. Otto spark-ignition efficiency: $\\eta_{\\text{Otto}} = 1 - r^{1-k}$. Vapor-compression refrigeration performance: $\\text{COP}_R = \\frac{h_1 - h_4}{h_2 - h_1}$.'
        }
      ),
      explore: new Array(
        '$$y = y_f + x\\,y_{fg} \\quad | \\quad W_b = \\int_1^2 P\\,dV = \\frac{P_2 V_2 - P_1 V_1}{1 - n} \\quad (n \\neq 1)$$',
        '$$q - w = (h_2 - h_1) + \\frac{V_2^2 - V_1^2}{2} + g(z_2 - z_1) \\quad | \\quad \\dot{m} = \\frac{A V}{v}$$',
        '$$\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}, \\quad \\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}, \\quad \\eta_{\\text{Carnot}} = 1 - \\frac{T_L}{T_H}$$',
        '$$\\eta_{\\text{Brayton}} = 1 - r_p^{(1-k)/k}, \\quad \\eta_{\\text{Otto}} = 1 - r^{1-k}, \\quad \\text{COP}_R = \\frac{h_1 - h_4}{h_2 - h_1}$$'
      )
    },
    E002: {
      lessons: new Array(
        {
          step: 'LECTURE 01 // DAY 1: PASSIVE SIGN CONVENTION, KCL & KVL',
          title: 'Charge, Current, Power Absorption & Kirchhoff Laws',
          body: 'Current enters the positive voltage terminal in the passive sign convention: $P = V I$ ($P > 0$ absorbs power; $P < 0$ supplies power). Kirchhoff\'s Current Law (KCL): $\\sum I_{\\text{in}} = 0$ at every node. Kirchhoff\'s Voltage Law (KVL): $\\sum V_k = 0$ around every closed loop.'
        },
        {
          step: 'LECTURE 02 // NODAL, MESH & THEVENIN EQUIVALENTS',
          title: 'Linear Network Reduction & Maximum Power Transfer',
          body: 'Any linear two-terminal network reduces to open-circuit voltage $V_{\\text{th}} = V_{\\text{oc}}$ in series with equivalent resistance $R_{\\text{th}} = V_{\\text{oc}} / I_{\\text{sc}}$ (with independent voltage sources shorted and current sources opened). Maximum power transfers to load $R_L = R_{\\text{th}}$, yielding $P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}}$.'
        },
        {
          step: 'LECTURE 03 // OPERATIONAL AMPLIFIERS (OP-AMPS)',
          title: 'Ideal Op-Amp Golden Rules & Closed-Loop Gain',
          body: 'With negative feedback, ideal op-amps enforce $i_+ = i_- = 0$ (zero input bias current) and $v_+ = v_-$ (virtual short). Inverting amplifier gain: $\\frac{v_{\\text{out}}}{v_{\\text{in}}} = -\\frac{R_f}{R_{\\text{in}}}$. Non-inverting amplifier gain: $\\frac{v_{\\text{out}}}{v_{\\text{in}}} = 1 + \\frac{R_f}{R_1}$.'
        },
        {
          step: 'LECTURE 04 // FIRST-ORDER RC & RL TRANSIENTS',
          title: 'Natural & Step Responses in Time Domain',
          body: 'Capacitor voltage $v_C(t)$ and inductor current $i_L(t)$ are continuous across switching instants ($t = 0$). Using initial value $x(0^+)$, steady-state final value $x(\\infty)$, and time constant ($\\tau_{RC} = R_{\\text{th}} C$, $\\tau_{RL} = L / R_{\\text{th}}$): $x(t) = x(\\infty) + [x(0^+) - x(\\infty)] e^{-t/\\tau}$.'
        },
        {
          step: 'LECTURE 05 // SECOND-ORDER RLC DAMPING & AC PHASORS',
          title: 'Resonance, Complex Impedance & Power Factor',
          body: 'Compare neper frequency $\\alpha$ against resonant frequency $\\omega_0 = 1/\\sqrt{LC}$: $\\alpha > \\omega_0$ is overdamped, $\\alpha = \\omega_0$ is critically damped, and $\\alpha < \\omega_0$ is underdamped. In AC steady state: $Z_L = j\\omega L$, $Z_C = \\frac{1}{j\\omega C}$, and real power $P = V_{\\text{rms}} I_{\\text{rms}} \\cos(\\theta_v - \\theta_i)$.'
        }
      ),
      explore: new Array(
        '$$V_{\\text{th}} = V_{\\text{oc}}, \\quad R_{\\text{th}} = \\frac{V_{\\text{oc}}}{I_{\\text{sc}}}, \\quad P_{\\max} = \\frac{V_{\\text{th}}^2}{4R_{\\text{th}}}$$',
        '$$x(t) = x(\\infty) + \\left[x(0^+) - x(\\infty)\\right]e^{-t/\\tau}, \\quad \\tau_{RC} = R_{\\text{th}}C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}}$$',
        '$$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Z_L = j\\omega L, \\quad Z_C = \\frac{1}{j\\omega C}, \\quad \\mathbf{F} = q(\\mathbf{v} \\times \\mathbf{B})$$'
      )
    },
    E004: {
      lessons: new Array(
        {
          step: 'LECTURE 01 // CALC 2 TO CALC 3 BRIDGE: PARAMETRIC & POLAR TO 3D',
          title: 'Extending Arc Length, Polar Area & Vectors into $\\mathbb{R}^3$',
          body: 'Calc 2 taught parametric curves $\\mathbf{r}(t) = \\langle x(t), y(t) \\rangle$, arc length $ds = \\sqrt{(dx/dt)^2 + (dy/dt)^2}\\,dt$, and polar area $dA = r\\,dr\\,d\\theta$. Calc 3 lifts these directly into 3D space $\\mathbf{r}(t) = \\langle x(t), y(t), z(t) \\rangle$, adding cross products $\\mathbf{a} \\times \\mathbf{b}$ for surface normals and planes $\\mathbf{n} \\cdot (\\mathbf{r} - \\mathbf{r}_0) = 0$.'
        },
        {
          step: 'LECTURE 02 // LINEAR ALGEBRA: RANK, EIGENVALUES & DIAGONALIZATION',
          title: 'Subspaces, Spectral Decomposition & Coupled Systems',
          body: 'By the Rank-Nullity Theorem, $\\text{Rank}(A) + \\text{Nullity}(A) = n$. Solving $\\det(A - \\lambda I) = 0$ yields eigenvalues $\\lambda_i$ where $A\\mathbf{v} = \\lambda\\mathbf{v}$. Symmetric matrices ($A = A^T$) always diagonalize orthogonally as $A = Q D Q^T$, decoupling coupled differential equations.'
        },
        {
          step: 'LECTURE 03 // PARTIAL DERIVATIVES, GRADIENTS & LAGRANGE MULTIPLIERS',
          title: 'Directional Derivatives & Constrained Optimization',
          body: 'The gradient $\\nabla f = \\langle f_x, f_y, f_z \\rangle$ points along steepest ascent and sits normal to level surfaces $f(x,y,z) = c$. Directional derivative along unit vector $\\hat{\\mathbf{u}}$: $D_{\\hat{\\mathbf{u}}} f = \\nabla f \\cdot \\hat{\\mathbf{u}}$. Constrained extrema satisfy $\\nabla f = \\lambda \\nabla g$.'
        },
        {
          step: 'LECTURE 04 // MULTIPLE INTEGRALS & CURVILINEAR JACOBIANS',
          title: 'Generalizing Polar $r\\,dr\\,d\\theta$ to Cylindrical & Spherical Coordinates',
          body: 'Just as Calc 2 polar integration scales area by the Jacobian $r$, 3D coordinate transforms scale volume by $|\\det(J)|$: Cylindrical volume element $dV = r\\,dr\\,d\\theta\\,dz$, and Spherical volume element $dV = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$.'
        },
        {
          step: 'LECTURE 05 // LINE INTEGRALS, GREEN\'S, STOKES\' & DIVERGENCE THEOREMS',
          title: 'Unifying Circulation, Curl & Flux Across Boundaries',
          body: 'Conservative fields $\\mathbf{F} = \\nabla \\phi$ are path-independent ($\\nabla \\times \\mathbf{F} = \\mathbf{0}$). Green\'s Theorem equates 2D boundary circulation to double curl; Stokes\' Theorem extends circulation to 3D open surfaces: $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F})\\cdot\\mathbf{n}\\,dS$; Divergence Theorem equates closed flux to volume divergence: $\\iint_S \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV$.'
        }
      ),
      explore: new Array(
        '$$\\text{Rank}(A) + \\text{Nullity}(A) = n, \\quad \\det(A) = \\prod_{i=1}^n \\lambda_i, \\quad \\text{tr}(A) = \\sum_{i=1}^n \\lambda_i$$',
        '$$D_{\\hat{\\mathbf{u}}} f = \\nabla f \\cdot \\hat{\\mathbf{u}}, \\quad \\nabla f = \\lambda \\nabla g, \\quad dV_{\\text{sph}} = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$$',
        '$$\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F})\\cdot\\mathbf{n}\\,dS, \\quad \\iint_S \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV$$'
      )
    }
  };
  fullSyllabi.E001 = {
    lessons: new Array(
      {
        step: 'LECTURE 01 // DAY 1: TOPOLOGY, DOF & GRASHOF MOBILITY',
        title: 'Kutzbach Criterion & Planar Four-Bar Classification',
        body: 'Planar mobility is governed by Kutzbach\'s equation: $M = 3(L - 1) - 2J_1 - J_2$, where $L$ is total links, $J_1$ is 1-DOF revolute/prismatic joints, and $J_2$ is 2-DOF higher pairs. For a four-bar linkage ($M=1$), Grashof\'s criterion $s + l \\le p + q$ guarantees full $360^\\circ$ crank rotation.'
      },
      {
        step: 'LECTURE 02 // VECTOR LOOP CLOSURE & VELOCITY POLYGONS',
        title: 'Analytical Kinematics & Kennedy\'s Instantaneous Centers',
        body: 'Closed-loop position requires $\\mathbf{R}_2 + \\mathbf{R}_3 - \\mathbf{R}_4 - \\mathbf{R}_1 = \\mathbf{0}$. Relative velocity between two points on a rigid link is $\\mathbf{v}_{B/A} = \\boldsymbol{\\omega} \\times \\mathbf{r}_{B/A}$ (magnitude $\\omega r_{B/A}$, perpendicular to link $AB$). Total instant centers equal $N(N - 1)/2$.'
      },
      {
        step: 'LECTURE 03 // ACCELERATION ANALYSIS, CORIOLIS & GEAR TRAINS',
        title: 'Normal/Tangential Acceleration, Coriolis & Planetary Gears',
        body: 'Total acceleration $\\mathbf{a}_{B/A} = \\boldsymbol{\\alpha} \\times \\mathbf{r}_{B/A} - \\omega^2 \\mathbf{r}_{B/A}$. Sliding collars on rotating links add Coriolis acceleration $\\mathbf{a}_{\\text{Cor}} = 2\\boldsymbol{\\omega} \\times \\mathbf{v}_{\\text{rel}}$. Planetary gear trains obey $\\frac{\\omega_{\\text{last}} - \\omega_{\\text{arm}}}{\\omega_{\\text{first}} - \\omega_{\\text{arm}}} = e$.'
      }
    ),
    explore: new Array(
      '$$M = 3(L - 1) - 2J_1 - J_2 \\quad | \\quad s + l \\le p + q \\text{ (Grashof)}$$',
      '$$\\mathbf{v}_{B/A} = \\boldsymbol{\\omega} \\times \\mathbf{r}_{B/A}, \\quad \\mathbf{a}_{\\text{Cor}} = 2\\boldsymbol{\\omega} \\times \\mathbf{v}_{\\text{rel}}, \\quad \\Delta KE = I\\omega_{\\text{avg}}^2 C_s$$'
    )
  };

  function generateDynamicScenario(modId) {
    const rInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    if (modId === 'E003') {
      const tL = rInt(280, 330), tH = rInt(750, 1150), qIn = rInt(800, 2400);
      const eta = ((1 - tL / tH) * 100).toFixed(1);
      const wNet = (qIn * (1 - tL / tH)).toFixed(1);
      return {
        prompt: 'DYNAMIC THERMO: A reversible heat engine receives $Q_{\\text{in}} = ' + qIn + '\\text{ kW}$ at $T_H = ' + tH + '\\text{ K}$ and rejects heat at $T_L = ' + tL + '\\text{ K}$. Find $\\eta_{\\text{th}}$ and $\\dot{W}_{\\text{net}}$:',
        opts: new Array(
          '$\\eta = ' + eta + '\\% \\quad | \\quad \\dot{W}_{\\text{net}} = ' + wNet + '\\text{ kW}$',
          '$\\eta = ' + ((tL / tH) * 100).toFixed(1) + '\\% \\quad | \\quad \\dot{W}_{\\text{net}} = ' + (qIn - Number(wNet)).toFixed(1) + '\\text{ kW}$',
          '$\\eta = 50.0\\% \\quad | \\quad \\dot{W}_{\\text{net}} = ' + (qIn * 0.5).toFixed(1) + '\\text{ kW}$'
        ),
        ans: 0,
        exp: '$\\eta_{\\text{Carnot}} = 1 - \\frac{T_L}{T_H} = 1 - \\frac{' + tL + '}{' + tH + '} = ' + eta + '\\%$, and $\\dot{W}_{\\text{net}} = \\eta Q_{\\text{in}} = ' + wNet + '\\text{ kW}$.'
      };
    }

    if (modId === 'E002') {
      const R = rInt(2, 15), C = rInt(4, 40), Vs = rInt(10, 24);
      const tau = R * C;
      return {
        prompt: 'DYNAMIC CIRCUITS: An uncharged $' + C + '\\,\\mu\\text{F}$ capacitor charges through $R = ' + R + '\\text{ k}\\Omega$ from $V_s = ' + Vs + '\\text{ V}$. Find $\\tau$ and $v_C(2\\tau)$:',
        opts: new Array(
          '$\\tau = ' + tau + '\\text{ ms} \\quad | \\quad v_C(2\\tau) = ' + (Vs * 0.8647).toFixed(2) + '\\text{ V}$',
          '$\\tau = ' + tau + '\\text{ ms} \\quad | \\quad v_C(2\\tau) = ' + (Vs * 0.6321).toFixed(2) + '\\text{ V}$',
          '$\\tau = ' + (R + C) + '\\text{ ms} \\quad | \\quad v_C(2\\tau) = ' + Vs.toFixed(2) + '\\text{ V}$'
        ),
        ans: 0,
        exp: '$\\tau = RC = ' + tau + '\\text{ ms}$, and $v_C(2\\tau) = ' + Vs + '(1 - e^{-2}) = ' + (Vs * 0.8647).toFixed(2) + '\\text{ V}$.'
      };
    }

    if (modId === 'E004') {
      const l1 = rInt(2, 7), l2 = rInt(-4, 5);
      return {
        prompt: 'DYNAMIC LINEAR ALGEBRA: A $2\\times 2$ stiffness matrix has $\\text{tr}(A) = ' + (l1 + l2) + '$ and $\\det(A) = ' + (l1 * l2) + '$. Find its eigenvalues $\\lambda_1, \\lambda_2$:',
        opts: new Array(
          '$\\lambda_1 = ' + l1 + ',\\; \\lambda_2 = ' + l2 + '$',
          '$\\lambda_1 = ' + (l1 + l2) + ',\\; \\lambda_2 = ' + (l1 * l2) + '$',
          '$\\lambda_1 = ' + (-l1) + ',\\; \\lambda_2 = ' + (-l2) + '$'
        ),
        ans: 0,
        exp: '$\\lambda_1 + \\lambda_2 = \\text{tr}(A) = ' + (l1 + l2) + '$ and $\\lambda_1 \\lambda_2 = \\det(A) = ' + (l1 * l2) + '$.'
      };
    }

    return null;
  }
  const LANG_DIALOGUES = {
    L001: new Array(
      {
        scene: 'CDMX TAQUERIA // ORDERING FOOD',
        aiPrompt: '¡Buenas tardes! ¿Qué te gustaría ordenar hoy? Tenemos tacos al pastor, de asada y agua de horchata.',
        englishHint: 'Good afternoon! What would you like to order today? We have al pastor, carne asada tacos, and horchata.',
        sampleReply: 'Hola, me gustaría tres tacos al pastor con todo y un agua de horchata, por favor.',
        keywords: new Array('tacos', 'pastor', 'asada', 'horchata', 'gustaría', 'quiero', 'por favor'),
        coachNote: 'Using "me gustaría..." (I would like) + "por favor" sounds polite and natural anywhere in Mexico.'
      },
      {
        scene: 'MEXICO CITY METRO // ASKING DIRECTIONS',
        aiPrompt: 'Disculpa, ¿sabes cómo llegar al Museo Nacional de Antropología desde aquí?',
        englishHint: 'Excuse me, do you know how to get to the National Museum of Anthropology from here?',
        sampleReply: 'Sí, toma la línea uno del metro hacia Observatorio y bájate en Chapultepec.',
        keywords: new Array('metro', 'línea', 'chapultepec', 'derecho', 'izquierda', 'derecha', 'toma'),
        coachNote: 'Imperative verbs like "toma" (take) and "bájate" (get off) are essential for giving street directions.'
      }
    ),
    L002: new Array(
      {
        scene: 'PARIS BOULANGERIE // ORDERING COFFEE & PASTRIES',
        aiPrompt: 'Bonjour ! Vous désirez un café ou une viennoiserie ce matin ?',
        englishHint: 'Hello! Would you like a coffee or a pastry this morning?',
        sampleReply: 'Bonjour, je voudrais un café crème et un croissant, s’il vous plaît.',
        keywords: new Array('bonjour', 'voudrais', 'café', 'croissant', 'plaît'),
        coachNote: 'Always open with "Bonjour" before asking, and use "je voudrais" (I would like) for polite requests.'
      }
    )
  };

  let langTurnIdx = 0;
  let langCoachFeedback = 'Speak or type your reply below to practice real-world conversation.';

  function speakPhrase(text, langCode) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = langCode;
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  window.addEventListener('DOMContentLoaded', () => {
    const all = getAllModules();
    all.forEach(m => {
      if (fullSyllabi[m.id]) {
        m.learnLessons = fullSyllabi[m.id].lessons;
        m.explore = fullSyllabi[m.id].explore;
      }
      const dyn = generateDynamicScenario(m.id);
      if (dyn && m.scenarios) m.scenarios.unshift(dyn);
    });
    if (typeof renderLabGrid === 'function') renderLabGrid('all');

    const prevDrawLang = drawInteractiveSim;
    drawInteractiveSim = function(centerEl) {
      if (currentMod && (currentMod.id === 'L001' || currentMod.id === 'L002')) {
        stopSimAnimation();
        centerEl.querySelectorAll('.sim-active-box').forEach(el => el.remove());
        const scenes = LANG_DIALOGUES[currentMod.id];
        const sc = scenes[langTurnIdx % scenes.length];
        const voiceLang = currentMod.id === 'L001' ? 'es-MX' : 'fr-FR';

        const box = document.createElement('div');
        box.className = 'hud-box sim-active-box';
        box.style.width = '100%';
        box.style.maxWidth = '720px';

        box.innerHTML =
          '<div class="hud-box-header"><span class="text-cyan">AI CONVERSATION PARTNER // ' + sc.scene + '</span><span>IMMERSION SIM</span></div>' +
          '<div style="font-size:17px;font-weight:700;margin-bottom:6px;color:#f8fafc;">“' + sc.aiPrompt + '”</div>' +
          '<div class="text-muted" style="font-size:12.5px;margin-bottom:12px;">Translation: ' + sc.englishHint + '</div>';

        const btnBar = document.createElement('div');
        btnBar.style.cssText = 'display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;';

        const listenBtn = document.createElement('button');
        listenBtn.className = 'btn-outline-cyan';
        listenBtn.textContent = '▶ HEAR NATIVE AUDIO';
        listenBtn.onclick = () => speakPhrase(sc.aiPrompt, voiceLang);

        const hintBtn = document.createElement('button');
        hintBtn.textContent = 'SHOW MODEL RESPONSE';
        hintBtn.onclick = () => {
          langCoachFeedback = 'MODEL REPLY: "' + sc.sampleReply + '" — ' + sc.coachNote;
          speakPhrase(sc.sampleReply, voiceLang);
          renderWorkspace();
        };

        const nextSceneBtn = document.createElement('button');
        nextSceneBtn.textContent = 'NEXT SCENARIO →';
        nextSceneBtn.onclick = () => { langTurnIdx++; langCoachFeedback = 'New scenario loaded. Reply naturally!'; renderWorkspace(); };

        btnBar.append(listenBtn, hintBtn, nextSceneBtn);

        const inputRow = document.createElement('div');
        inputRow.style.cssText = 'display:flex;gap:8px;margin-bottom:10px;';
        const replyInp = document.createElement('input');
        replyInp.type = 'text';
        replyInp.placeholder = currentMod.id === 'L001' ? 'Type your reply in Spanish...' : 'Type your reply in French...';
        replyInp.style.cssText = 'flex:1;background:#060911;border:1px solid #2e405e;color:#f8fafc;padding:9px 12px;font-size:13.5px;';

        const sendBtn = document.createElement('button');
        sendBtn.className = 'btn-primary';
        sendBtn.textContent = 'SEND REPLY';
        sendBtn.onclick = () => {
          const val = replyInp.value.trim().toLowerCase();
          if (!val) return;
          const hits = sc.keywords.filter(kw => val.includes(kw));
          speakPhrase(replyInp.value.trim(), voiceLang);
          if (hits.length > 0) {
            runStreak++;
            if (typeof logTelemetryRun === 'function') logTelemetryRun('Languages & Hobbies', 1, false, 100, runStreak);
            langCoachFeedback = 'GREAT PHRASING! Recognized key vocabulary (' + hits.join(', ') + '). ' + sc.coachNote;
          } else {
            langCoachFeedback = 'GOOD EFFORT! Try incorporating key terms like: ' + sc.keywords.slice(0, 4).join(', ') + '. ' + sc.coachNote;
          }
          renderWorkspace();
        };

        inputRow.append(replyInp, sendBtn);

        const fbDiv = document.createElement('div');
        fbDiv.className = 'ws-panel-box';
        fbDiv.style.fontSize = '13px';
        fbDiv.style.color = '#34d399';
        fbDiv.textContent = langCoachFeedback;

        box.append(btnBar, inputRow, fbDiv);
        centerEl.prepend(box);
        return;
      }
      prevDrawLang(centerEl);
    };
  });

  window.generateNewDynamicProblem = function() {
    if (!currentMod) return;
    const dyn = generateDynamicScenario(currentMod.id);
    if (dyn) {
      currentMod.scenarios[0] = dyn;
      scenarioIndex = 0;
      renderWorkspace();
    }
  };
})();
/* ==========================================================================
   L001 & L002 // Web Speech API Microphone Speech-to-Text Auto-Hook
   ========================================================================== */
(function () {
  'use strict';

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  function attachSpeechMic() {
    const pageText = document.body.innerText || '';
    const isSpanish = pageText.includes('L001') || pageText.includes('Spanish');
    const isFrench = pageText.includes('L002') || pageText.includes('French');
    if (!isSpanish && !isFrench) return;

    const inputs = document.querySelectorAll('input[type="text"], textarea');
    inputs.forEach(input => {
      if (input.dataset.micAttached === 'true' || input.offsetParent === null) return;
      input.dataset.micAttached = 'true';

      const micBtn = document.createElement('button');
      micBtn.type = 'button';
      micBtn.title = isSpanish ? 'Speak Spanish (es-ES)' : 'Speak French (fr-FR)';
      micBtn.textContent = '🎤 MIC';
      micBtn.style.cssText =
        'margin-left:6px;padding:6px 10px;background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#38bdf8;border-radius:4px;cursor:pointer;font-family:"JetBrains Mono",monospace;font-size:11px;font-weight:600;vertical-align:middle;';

      if (!SpeechRec) {
        micBtn.textContent = 'MIC N/A';
        micBtn.style.opacity = '0.5';
        micBtn.onclick = () => alert('SpeechRecognition is not supported in this browser. Try Chrome or Edge.');
        input.insertAdjacentElement('afterend', micBtn);
        return;
      }

      const rec = new SpeechRec();
      rec.interimResults = true;
      rec.continuous = false;
      let listening = false;

      rec.onstart = () => {
        listening = true;
        micBtn.textContent = '● LISTENING...';
        micBtn.style.background = 'rgba(248,113,113,0.22)';
        micBtn.style.borderColor = '#f87171';
        micBtn.style.color = '#fca5a5';
      };

      rec.onresult = e => {
        let transcript = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          transcript += e.results[i][0].transcript;
        }
        input.value = transcript;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      };

      rec.onend = () => {
        listening = false;
        micBtn.textContent = '🎤 MIC';
        micBtn.style.background = 'rgba(56,189,248,0.16)';
        micBtn.style.borderColor = '#38bdf8';
        micBtn.style.color = '#38bdf8';
      };

      rec.onerror = () => {
        listening = false;
        micBtn.textContent = '🎤 RETRY';
      };

      micBtn.onclick = () => {
        if (listening) {
          rec.stop();
          return;
        }
        const nowText = document.body.innerText || '';
        rec.lang = nowText.includes('L002') || nowText.includes('French') ? 'fr-FR' : 'es-ES';
        rec.start();
      };

      input.insertAdjacentElement('afterend', micBtn);
    });
  }

  const obs = new MutationObserver(attachSpeechMic);
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
