/* ==========================================================================
   ENGINEER 0001 // TRACK 01 — ENGINEERING CORE & FE INTERACTIVE WORKSPACES
   ========================================================================== */

window.ENG_MODULES = new Array(
  // ========================================================================
  // E001: MACHINE DYNAMICS & MECHANISMS (Animated 4-Bar Linkage Simulator)
  // ========================================================================
  {
    id: 'E001',
    track: 'eng',
    domain: 'Machine Dynamics',
    title: 'Machine Dynamics & Mechanisms',
    desc: 'Interactive four-bar linkage kinematics, Grashof mobility regimes, instantaneous centers, and gear train ratios.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // DEGREES OF FREEDOM & LINKS',
        title: 'What is a Four-Bar Linkage?',
        body: 'Every planar mechanism is built from rigid links connected by pin joints. A four-bar linkage has 1 fixed frame (ground), 1 input crank, 1 floating coupler, and 1 output rocker—giving it exactly 1 Degree of Freedom (DOF = 1). Move the link sliders on the right to see how changing link lengths changes motion.'
      },
      {
        step: 'LESSON 02 // THE GRASHOF CONDITION',
        title: 'When Can a Link Rotate a Full 360°?',
        body: 'Let s = shortest link, l = longest link, and p, q = the two intermediate links. If s + l <= p + q, at least one link can make a complete 360-degree revolution without locking up. If s + l > p + q, all links only rock back and forth (Non-Grashof triple rocker).'
      },
      {
        step: 'LESSON 03 // GEAR TRAINS & VELOCITY RATIO',
        title: 'How Teeth Control Speed & Direction',
        body: 'When two external spur gears mesh, their teeth push in opposite rotational directions (CW drives CCW). Angular velocity scales inversely with tooth count: omega_out / omega_in = - (N_driver / N_driven).'
      }
    ),
    explore: new Array(
      'Grashof Mobility Criterion: s + l <= p + q -> Crank-Rocker (if shortest link is crank), Double-Crank (if shortest is ground), or Double-Rocker (if shortest is coupler).',
      'Kutzbach Planar DOF: M = 3(L - 1) - 2*J1 - J2, where L = number of links, J1 = full pin/slider joints, J2 = half joints.',
      'Instantaneous Centers (Kennedy Theorem): Total ICs = N(N - 1)/2. Three rigid bodies in planar motion have three ICs lying on a single straight line.',
      'Compound Gear Train: omega_last / omega_first = (-1)^m * (Product of Driver Teeth) / (Product of Driven Teeth).'
    ),
    simConfig: {
      type: 'fourbar',
      controls: new Array(
        { id: 'sLink', label: 'Crank Length (s)', min: 30, max: 110, val: 55, unit: 'mm' },
        { id: 'cLink', label: 'Coupler Length (p)', min: 70, max: 170, val: 125, unit: 'mm' },
        { id: 'rLink', label: 'Rocker Length (q)', min: 60, max: 150, val: 105, unit: 'mm' },
        { id: 'gLink', label: 'Ground Frame (l)', min: 80, max: 180, val: 140, unit: 'mm' }
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // GRASHOF CLASSIFICATION: Given ground l = 140 mm, crank s = 50 mm, coupler p = 110 mm, rocker q = 100 mm. Identify the kinematic regime:',
        opts: new Array('Grashof Crank-Rocker (50 + 140 <= 110 + 100)', 'Non-Grashof Triple Rocker (190 > 210)', 'Grashof Double-Crank (ground is shortest)'),
        ans: 0,
        exp: 's + l = 50 + 140 = 190 mm, while p + q = 110 + 100 = 210 mm. Since 190 <= 210 and the shortest link is adjacent to ground, it is a Crank-Rocker.'
      },
      {
        prompt: 'SCENARIO 02 // COMPOUND GEAR TRAIN: Motor drives Gear A (18T) at 1200 RPM CW -> meshes with Gear B (54T). Gear C (20T) shares B\'s shaft -> meshes with Gear D (60T). Find Gear D speed & direction:',
        opts: new Array('133.3 RPM CW', '133.3 RPM CCW', '400 RPM CW'),
        ans: 0,
        exp: 'Ratio = (-18/54) * (-20/60) = (-1/3)*(-1/3) = +1/9 (same direction, CW). Output speed = 1200 / 9 = 133.3 RPM CW.'
      },
      {
        prompt: 'SCENARIO 03 // INSTANTANEOUS CENTERS: How many total instantaneous centers exist in an 8-link planar mechanism?',
        opts: new Array('28 instantaneous centers', '16 instantaneous centers', '56 instantaneous centers'),
        ans: 0,
        exp: 'N = n(n - 1) / 2 = 8(7) / 2 = 28 instantaneous centers.'
      },
      {
        prompt: 'SCENARIO 04 // KUTZBACH MOBILITY: A planar linkage has 5 links, 5 full pin joints, and 1 rolling-sliding cam half-joint. Compute its Degrees of Freedom (M):',
        opts: new Array('M = 1 DOF', 'M = 2 DOF', 'M = 0 DOF (locked structure)'),
        ans: 0,
        exp: 'M = 3(5 - 1) - 2(5) - 1(1) = 12 - 10 - 1 = 1 DOF.'
      }
    )
  },

  // ========================================================================
  // E002: CIRCUITS & ELECTROMAGNETISM (Interactive RC Circuit & Wave Sim)
  // ========================================================================
  {
    id: 'E002',
    track: 'eng',
    domain: 'Circuits & E&M',
    title: 'Circuits & Electromagnetism',
    desc: 'Interactive RC transient circuit schematic, Kirchhoff voltage/current sign conventions, and Lorentz magnetic force.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // VOLTAGE, CURRENT & OHM\'S LAW',
        title: 'How Charge Moves Through a Circuit',
        body: 'Voltage (V) is electrical pressure pushing charge; Current (I) is the flow rate of charge (Amperes); Resistance (R) opposes flow (Ohms). Ohm\'s Law connects all three: V = I * R. Increasing resistance cuts current in half for the same battery voltage.'
      },
      {
        step: 'LESSON 02 // KIRCHHOFF\'S SIGN CONVENTIONS (KVL & KCL)',
        title: 'Never Miss a Minus Sign Around a Loop',
        body: 'KCL: Total current entering any node equals total current leaving it. KVL: Walk clockwise around a closed loop—going from (-) to (+) across a battery is a voltage RISE (+V). Crossing a resistor in the direction of current is a voltage DROP (-I*R). Their sum is always zero.'
      },
      {
        step: 'LESSON 03 // CAPACITORS & RC TIME CONSTANT (tau = RC)',
        title: 'Why Capacitors Charge Exponentially',
        body: 'A capacitor stores energy in an electric field and resists sudden changes in voltage. When connected through resistor R, voltage approaches Vs exponentially: v_C(t) = Vs * (1 - e^(-t / tau)), where tau = R * C. After 1*tau, it reaches 63.2%; after 5*tau, it is 99.3% full. Adjust R and C on the right to see the curve shift.'
      }
    ),
    explore: new Array(
      'Ohm\'s Law & Power: V = I*R | P = V*I = I^2*R = V^2/R (passive sign convention: +P means absorbing power).',
      'Series vs Parallel: R_series = R1 + R2 | 1/R_parallel = 1/R1 + 1/R2. Capacitors invert this: C_parallel = C1 + C2 | 1/C_series = 1/C1 + 1/C2.',
      'RC & RL Transients: tau_RC = R_th * C | tau_RL = L / R_th. Complete response: x(t) = x(inf) + [x(0+) - x(inf)] * e^(-t / tau).',
      'Lorentz Force & Faraday\'s Law: F = q(v x B) | F = I(L x B) | EMF = -N * (dPhi_B / dt).'
    ),
    simConfig: {
      type: 'rc_circuit',
      controls: new Array(
        { id: 'vs', label: 'Source Voltage (Vs)', min: 5, max: 24, val: 12, unit: 'V' },
        { id: 'res', label: 'Resistance (R)', min: 1, max: 20, val: 5, unit: 'kOhm' },
        { id: 'cap', label: 'Capacitance (C)', min: 1, max: 50, val: 10, unit: 'uF' }
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // RC TRANSIENT RESPONSE: A 20 uF capacitor initially at 0 V charges through a 10 kOhm resistor from a 15 V DC source. What is v_C(t) at t = 0.20 s?',
        opts: new Array('9.48 V (1 time constant: 63.2% of 15 V)', '15.0 V (fully charged)', '5.52 V (36.8% of 15 V)'),
        ans: 0,
        exp: 'tau = R * C = (10,000 Ohm)(20e-6 F) = 0.20 s. At t = 1*tau, v_C = 15 * (1 - e^-1) = 15 * 0.6321 = 9.48 V.'
      },
      {
        prompt: 'SCENARIO 02 // NODAL ANALYSIS: Node A connects to a 12 V source via a 4 Ohm resistor, to ground via a 6 Ohm resistor, and has a 2 A current source entering Node A. Find Node A voltage V_A:',
        opts: new Array('12.0 V', '7.2 V', '4.8 V'),
        ans: 0,
        exp: 'KCL at Node A: (V_A - 12)/4 + V_A/6 = 2 -> Multiply by 12: 3(V_A - 12) + 2V_A = 24 -> 5V_A = 60 -> V_A = 12.0 V.'
      },
      {
        prompt: 'SCENARIO 03 // MAGNETIC FORCE VECTOR: An electron (-q) travels in the +y direction through a uniform magnetic field pointing in +z. What is the direction of the magnetic force on the electron?',
        opts: new Array('-x direction', '+x direction', '-z direction'),
        ans: 0,
        exp: 'For +q, (+j) x (+k) = +i (+x). Because an electron carries negative charge (-q), the force reverses to -x.'
      },
      {
        prompt: 'SCENARIO 04 // THEVENIN EQUIVALENT: A 24 V ideal source is in series with 6 Ohm, followed by a 12 Ohm resistor in parallel to ground. Find V_th and R_th seen at the 12 Ohm terminals:',
        opts: new Array('V_th = 16 V, R_th = 4 Ohm', 'V_th = 12 V, R_th = 18 Ohm', 'V_th = 8 V, R_th = 4 Ohm'),
        ans: 0,
        exp: 'Voltage divider: V_th = 24 * (12 / (6 + 12)) = 16 V. Shorting the 24 V source puts 6 Ohm || 12 Ohm -> R_th = (6*12)/(6+12) = 4 Ohm.'
      }
    )
  }
);
window.ENG_MODULES.push(
  // ========================================================================
  // E003: THERMODYNAMICS & POWER CYCLES (Interactive T-s & Carnot Simulator)
  // ========================================================================
  {
    id: 'E003',
    track: 'eng',
    domain: 'Thermodynamics',
    title: 'Thermodynamics & Power Cycles',
    desc: 'Interactive T-s vapor dome & Carnot/Rankine cycle analyzer, phase quality states, and first-law control volumes.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // PURE SUBSTANCE PHASES & THE VAPOR DOME',
        title: 'Reading T-s and P-v Diagrams From Scratch',
        body: 'At any given pressure P, water boils at a fixed saturation temperature T_sat. Left of the saturated liquid line is subcooled liquid; right of the saturated vapor line is superheated vapor. Inside the dome is a two-phase liquid-vapor mixture defined by quality x = m_vapor / m_total (0 <= x <= 1).'
      },
      {
        step: 'LESSON 02 // FIRST LAW FOR STEADY-FLOW DEVICES',
        title: 'Turbines, Pumps, Boilers & Nozzles',
        body: 'In steady-flow devices, energy balance simplifies to: q - w = (h_out - h_in) + (V_out^2 - V_in^2)/2 + g(z_out - z_in). Turbines and pumps are adiabatic (q = 0), so turbine work output is w_t = h_in - h_out, while pump work input is w_p = v_f * (P_high - P_low).'
      },
      {
        step: 'LESSON 03 // CARNOT LIMIT & CYCLE EFFICIENCY',
        title: 'Why No Heat Engine Can Reach 100% Efficiency',
        body: 'Thermal efficiency is eta = W_net / Q_in = 1 - Q_out / Q_in. Even a reversible Carnot engine operating between hot reservoir T_H and cold sink T_L is capped at eta_Carnot = 1 - (T_L / T_H), where temperatures must be in absolute Kelvin (K = C + 273.15). Adjust T_H and T_L on the right to see the Carnot limit shift.'
      }
    ),
    explore: new Array(
      'Carnot Thermal Efficiency: eta_Carnot = 1 - T_L / T_H | Carnot COP_R = T_L / (T_H - T_L) | COP_HP = T_H / (T_H - T_L).',
      'Mixture Properties Inside Dome: h = h_f + x * h_fg | s = s_f + x * s_fg | v = v_f + x * v_fg.',
      'Incompressible Pump Work: w_pump,in = v_f * (P_2 - P_1) / eta_pump (keep P in kPa and v_f in m^3/kg -> kJ/kg).',
      'Ideal Gas Isentropic Relations: T2 / T1 = (P2 / P1)^((k - 1)/k) = (V1 / V2)^(k - 1).'
    ),
    simConfig: {
      type: 'thermo_cycle',
      controls: new Array(
        { id: 'tHot', label: 'Boiler Temp (T_H)', min: 450, max: 1200, val: 850, unit: 'K' },
        { id: 'tCold', label: 'Condenser Temp (T_L)', min: 280, max: 420, val: 310, unit: 'K' },
        { id: 'qIn', label: 'Heat Input (Q_in)', min: 500, max: 3000, val: 1500, unit: 'kW' }
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // SATURATION QUALITY: Steam at 200 kPa has h_f = 504.7 kJ/kg and h_fg = 2201.6 kJ/kg. If its specific enthalpy is h = 1825.7 kJ/kg, compute the steam quality x:',
        opts: new Array('x = 0.60 (60% vapor)', 'x = 0.83 (83% vapor)', 'Superheated vapor (x > 1)'),
        ans: 0,
        exp: 'x = (h - h_f) / h_fg = (1825.7 - 504.7) / 2201.6 = 1321.0 / 2201.6 = 0.60.'
      },
      {
        prompt: 'SCENARIO 02 // RANKINE PUMP WORK: Saturated liquid water (v_f = 0.00101 m^3/kg) enters an ideal pump at 10 kPa and exits at 4,000 kPa. Compute the specific pump work input:',
        opts: new Array('4.03 kJ/kg', '403.0 kJ/kg', '0.40 kJ/kg'),
        ans: 0,
        exp: 'w_p = v_f * (P2 - P1) = 0.00101 m^3/kg * (4000 - 10) kPa = 4.0299 kJ/kg.'
      },
      {
        prompt: 'SCENARIO 03 // CARNOT REFRIGERATOR COP: A reversible refrigeration cycle maintains a cold space at -13 C while rejecting heat to a 27 C room. Find its maximum COP_R:',
        opts: new Array('COP_R = 6.50', 'COP_R = 7.50', 'COP_R = 0.48'),
        ans: 0,
        exp: 'Convert to Kelvin: T_L = -13 + 273 = 260 K, T_H = 27 + 273 = 300 K. COP_R = T_L / (T_H - T_L) = 260 / 40 = 6.50.'
      },
      {
        prompt: 'SCENARIO 04 // ISENTROPIC COMPRESSION: Air (k = 1.4) enters an ideal compressor at 300 K and 100 kPa and is compressed isentropically to 800 kPa. Compute exit temperature T2:',
        opts: new Array('543.4 K', '2400 K', '385.2 K'),
        ans: 0,
        exp: 'T2 = T1 * (P2/P1)^((k-1)/k) = 300 * (8)^(0.4/1.4) = 300 * (8)^0.2857 = 543.4 K.'
      }
    )
  },

  // ========================================================================
  // E004: LINEAR ALGEBRA & 3D VECTOR CALCULUS (Live Matrix Transformation)
  // ========================================================================
  {
    id: 'E004',
    track: 'eng',
    domain: 'Math & 3D Vectors',
    title: 'Linear Algebra & 3D Vector Calculus',
    desc: 'Interactive linear transformation grid, eigenvalues/determinants, 3D Jacobians, and Curl/Divergence theorems.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // MATRICES AS GEOMETRIC TRANSFORMATIONS',
        title: 'What a 2x2 Matrix Actually Does to Space',
        body: 'The columns of a 2x2 matrix A = [a b; c d] tell you where the unit basis vectors i-hat (1,0) and j-hat (0,1) land after transformation. The determinant det(A) = ad - bc is the exact area scaling factor. If det(A) = 0, space collapses onto a flat line (singular matrix). Adjust the matrix entries on the right to warp the grid.'
      },
      {
        step: 'LESSON 02 // EIGENVALUES & EIGENVECTORS',
        title: 'Directions That Never Rotate',
        body: 'Most vectors change direction when multiplied by matrix A. Eigenvectors v stay on their exact original span line—they only stretch or flip by scalar eigenvalue lambda: A*v = lambda*v. Fast exam check: sum of eigenvalues = trace(A) = a + d, and product of eigenvalues = det(A).'
      },
      {
        step: 'LESSON 03 // 3D COORDINATE JACOBIANS & FLUX',
        title: 'Why Spherical Integrals Have rho^2 sin(phi)',
        body: 'When switching from Cartesian (dx dy dz) to curved coordinates, grid boxes stretch with radius. Cylindrical coordinates add factor r (dV = r dr dtheta dz). Spherical coordinates add factor rho^2 * sin(phi) (dV = rho^2 sin(phi) drho dphi dtheta).'
      }
    ),
    explore: new Array(
      'Determinant & Trace Identities: det(A) = prod(lambda_i) | trace(A) = sum(lambda_i). Matrix A is invertible iff det(A) != 0.',
      'Cross Product & Curl: curl(F) = del x F measures local rotational circulation; a conservative field satisfies curl(F) = 0.',
      'Divergence Theorem: TripleIntegral_E (div F) dV = DoubleIntegral_S (F . n) dS (converts closed surface flux to volume integral).',
      'Stokes Theorem: DoubleIntegral_S (curl F . n) dS = LineIntegral_C (F . dr) (relates surface curl to boundary circulation).'
    ),
    simConfig: {
      type: 'matrix_2d',
      controls: new Array(
        { id: 'm11', label: 'a11 (i-hat x)', min: -2, max: 3, val: 1.5, unit: '' },
        { id: 'm12', label: 'a12 (j-hat x)', min: -2, max: 2, val: 0.5, unit: '' },
        { id: 'm21', label: 'a21 (i-hat y)', min: -2, max: 2, val: 0.0, unit: '' },
        { id: 'm22', label: 'a22 (j-hat y)', min: -2, max: 3, val: 1.2, unit: '' }
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // EIGENVALUE TRACE & DETERMINANT: Matrix A = [[5, 2], [1, 4]]. Find its two eigenvalues lambda_1 and lambda_2:',
        opts: new Array('lambda = 6 and lambda = 3', 'lambda = 5 and lambda = 4', 'lambda = 9 and lambda = 18'),
        ans: 0,
        exp: 'Trace = 5 + 4 = 9 (6 + 3 = 9), and det(A) = (5)(4) - (2)(1) = 18 (6 * 3 = 18).'
      },
      {
        prompt: 'SCENARIO 02 // DIVERGENCE THEOREM FLUX: Compute the outward flux of F = <2x, 3y, 4z> across the closed unit sphere x^2 + y^2 + z^2 = 1 (Volume = 4/3 * pi):',
        opts: new Array('12 * pi', '9 * pi', '4/3 * pi'),
        ans: 0,
        exp: 'div(F) = d(2x)/dx + d(3y)/dy + d(4z)/dz = 2 + 3 + 4 = 9. Flux = 9 * Volume = 9 * (4/3 * pi) = 12 * pi.'
      },
      {
        prompt: 'SCENARIO 03 // SPHERICAL JACOBIAN: Set up the volume differential dV for integrating f(rho, phi, theta) in spherical coordinates:',
        opts: new Array('rho^2 * sin(phi) drho dphi dtheta', 'r dr dtheta dz', 'rho * cos(phi) drho dphi dtheta'),
        ans: 0,
        exp: 'Spherical volume element requires Jacobian J = rho^2 * sin(phi).'
      }
    )
  },

  // ========================================================================
  // E005: SCHEMATICS & SYMBOL DECODER (Interactive Blueprint Inspector)
  // ========================================================================
  {
    id: 'E005',
    track: 'eng',
    domain: 'Circuits & E&M',
    title: 'Schematics & Symbol Decoder',
    desc: 'Interactive engineering blueprint symbol inspector for electrical, P&ID fluid systems, and GD&T tolerances.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // ELECTRICAL & ELECTRONIC SYMBOLS',
        title: 'Reading Circuit Blueprints Without Guessing',
        body: 'Resistors appear as zigzag lines (or rectangular boxes in IEC); Capacitors have two equal parallel lines; Inductors are a series of coiled loops; Diodes show a triangle pointing into a vertical bar (current flows with the arrow); Ground is three descending horizontal bars.'
      },
      {
        step: 'LESSON 02 // P&ID FLUID & PIPING VALVES',
        title: 'Identifying Valves & Flow Control',
        body: 'A standard two-way isolation valve looks like a bowtie (two triangles meeting at their tips). Adding a solid circle on top indicates a globe valve; a diagonal line with a stop indicates a one-way check valve preventing reverse flow.'
      },
      {
        step: 'LESSON 03 // GD&T FEATURE CONTROL FRAMES',
        title: 'Engineering Drawing Tolerances',
        body: 'Geometric Dimensioning & Tolerancing (GD&T) symbols sit in the first box of a feature control frame: Flatness (parallelogram), Perpendicularity (inverted T), Parallelism (two slanted parallel lines), Concentricity (two concentric circles), and True Position (crosshairs inside a circle).'
      }
    ),
    explore: new Array(
      'Electrical: Equal parallel plates = Capacitor | Unequal parallel plates = DC Battery Cell | Zigzag with arrow = Potentiometer.',
      'Fluid P&ID: Bowtie = Gate Valve | Bowtie + dark circle = Globe Valve | Circle with "PT" = Pressure Transmitter.',
      'GD&T Form & Orientation: Flatness (parallelogram), Straightness (horizontal bar), Perpendicularity (inverted T), True Position (target crosshair).'
    ),
    simConfig: {
      type: 'schematic_board',
      controls: new Array(
        { id: 'symIdx', label: 'Inspect Blueprint Symbol', min: 1, max: 5, val: 1, unit: 'of 5' }
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // BLUEPRINT COMPONENT: A schematic shows two parallel lines of unequal length, with the longer line labeled (+). Identify the component:',
        opts: new Array('DC Voltage Source / Battery Cell', 'Non-polarized Capacitor', 'Open SPST Switch'),
        ans: 0,
        exp: 'Unequal parallel lines denote a DC cell/battery (long line = positive terminal); equal lines denote a capacitor.'
      },
      {
        prompt: 'SCENARIO 02 // GD&T CALLOUT: A mechanical shaft drawing displays a feature control frame with a target crosshair symbol (circle with intersecting +) followed by 0.05 mm and Datum A. Name this tolerance:',
        opts: new Array('True Position', 'Concentricity', 'Circular Runout'),
        ans: 0,
        exp: 'The crosshair-in-circle symbol specifies True Position relative to the referenced datums.'
      },
      {
        prompt: 'SCENARIO 03 // FLUID P&ID: Which symbol prevents backflow in a pressurized hydraulic line?',
        opts: new Array('Check Valve (arrow/diagonal line between two vertical bars)', 'Gate Valve (open bowtie)', 'Relief Spring Valve'),
        ans: 0,
        exp: 'A check valve permits flow in one direction only and automatically closes against reverse pressure.'
      }
    )
  },
  {
    id: 'E006',
    track: 'eng',
    domain: 'Thermodynamics',
    title: 'FE Mechanical Exam Simulator',
    desc: 'Full timed FE Mechanical diagnostic block with toggleable FE Reference Handbook equations and mistake replay.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // FE EXAM ARCHITECTURE & PACING',
        title: 'How the NCEES FE Mechanical Exam is Structured',
        body: 'The FE Mechanical exam consists of 110 questions over 5 hours and 20 minutes (~2.9 minutes per problem). Every formula you need is inside the searchable NCEES Reference Handbook—success comes from recognizing the governing equation fast and avoiding unit traps.'
      },
      {
        step: 'LESSON 02 // THE THREE BIGGEST UNIT TRAPS',
        title: 'Catching Errors Before You Compute',
        body: 'Trap 1: Using Celsius instead of Kelvin in Carnot or Ideal Gas equations. Trap 2: Mixing kPa and Pa when computing pump work (1 kPa * 1 m^3 = 1 kJ). Trap 3: Confusing RPM with rad/s (omega = 2 * pi * RPM / 60).'
      }
    ),
    explore: new Array(
      'Statics & Mechanics of Materials: sigma = M*y / I | tau = T*r / J | delta = P*L / (A*E).',
      'Fluid Mechanics: Re = rho*V*D / mu | Continuity: A1*V1 = A2*V2 | Bernoulli: P1/gamma + V1^2/(2g) + z1 = P2/gamma + V2^2/(2g) + z2.',
      'Dynamics: v^2 = v0^2 + 2*a*(s - s0) | T = I*alpha | KE_rot = 0.5 * I * omega^2.',
      'Thermodynamics & Heat Transfer: q_cond = -k*A*(dT/dx) | q_conv = h*A*(T_s - T_inf) | eta_Carnot = 1 - T_L/T_H.'
    ),
    simConfig: {
      type: 'fe_summary',
      controls: new Array()
    },
    scenarios: new Array(
      {
        prompt: 'FE BLOCK 01 // FLUID MECHANICS: Incompressible water flows through a horizontal reducer from D1 = 12 cm at V1 = 1.5 m/s to D2 = 6 cm. Compute exit velocity V2:',
        opts: new Array('6.0 m/s', '3.0 m/s', '12.0 m/s'),
        ans: 0,
        exp: 'A1*V1 = A2*V2 -> V2 = V1 * (D1/D2)^2 = 1.5 * (12/6)^2 = 1.5 * 4 = 6.0 m/s.'
      },
      {
        prompt: 'FE BLOCK 02 // MECHANICS OF MATERIALS: A 2.0 m steel rod (E = 200 GPa, cross-section A = 500 mm^2) carries an axial tensile load of P = 50 kN. Compute total elongation delta:',
        opts: new Array('1.0 mm', '0.5 mm', '10.0 mm'),
        ans: 0,
        exp: 'delta = P*L / (A*E) = (50,000 N * 2.0 m) / (500e-6 m^2 * 200e9 Pa) = 100,000 / 100,000,000 = 0.001 m = 1.0 mm.'
      },
      {
        prompt: 'FE BLOCK 03 // DYNAMICS: A flywheel with moment of inertia I = 4.0 kg*m^2 accelerates from rest under a constant net torque of 12 N*m for 5.0 s. Find its final angular velocity:',
        opts: new Array('15.0 rad/s', '3.0 rad/s', '60.0 rad/s'),
        ans: 0,
        exp: 'alpha = T / I = 12 / 4 = 3.0 rad/s^2. omega = omega_0 + alpha*t = 0 + 3.0 * 5.0 = 15.0 rad/s.'
      },
      {
        prompt: 'FE BLOCK 04 // HEAT TRANSFER: A 0.2 m thick brick wall (k = 0.7 W/m*K, area A = 10 m^2) separates a 25 C room from 5 C outside air. Compute steady conductive heat loss:',
        opts: new Array('700 W', '70 W', '1400 W'),
        ans: 0,
        exp: 'Q_dot = k * A * (T1 - T2) / L = 0.7 * 10 * (25 - 5) / 0.2 = 140 / 0.2 = 700 W.'
      }
    )
  }
);
/* ==========================================================================
   E003 // Interactive Saturated Steam-Table & Quality (x) Interpolator
   ========================================================================== */
(function () {
  'use strict';

  // Saturated Water Table indexed by Pressure P (kPa) -> [Tsat(C), vf, vg, hf, hg, sf, sg]
  const STEAM_TABLE = [
    { P: 10,   T: 45.81,  vf: 0.001010, vg: 14.670, hf: 191.81,  hg: 2583.9, sf: 0.6492, sg: 8.1488 },
    { P: 50,   T: 81.32,  vf: 0.001030, vg: 3.2403, hf: 340.54,  hg: 2645.2, sf: 1.0912, sg: 7.5931 },
    { P: 100,  T: 99.61,  vf: 0.001043, vg: 1.6941, hf: 417.51,  hg: 2675.0, sf: 1.3028, sg: 7.3589 },
    { P: 101.3,T: 99.97,  vf: 0.001043, vg: 1.6734, hf: 419.06,  hg: 2675.6, sf: 1.3069, sg: 7.3542 },
    { P: 200,  T: 120.21, vf: 0.001061, vg: 0.8858, hf: 504.71,  hg: 2706.3, sf: 1.5302, sg: 7.1270 },
    { P: 500,  T: 151.83, vf: 0.001093, vg: 0.3748, hf: 640.09,  hg: 2748.1, sf: 1.8604, sg: 6.8207 },
    { P: 1000, T: 179.88, vf: 0.001127, vg: 0.1944, hf: 762.51,  hg: 2777.1, sf: 2.1381, sg: 6.5850 },
    { P: 2000, T: 212.38, vf: 0.001177, vg: 0.0996, hf: 908.47,  hg: 2798.3, sf: 2.4467, sg: 6.3390 },
    { P: 5000, T: 263.94, vf: 0.001286, vg: 0.0394, hf: 1154.5,  hg: 2794.2, sf: 2.9207, sg: 5.9737 },
    { P: 10000,T: 311.00, vf: 0.001452, vg: 0.0180, hf: 1407.8,  hg: 2725.5, sf: 3.3603, sg: 5.6159 }
  ];

  function interpRow(P) {
    if (P <= STEAM_TABLE[0].P) return STEAM_TABLE[0];
    if (P >= STEAM_TABLE[STEAM_TABLE.length - 1].P) return STEAM_TABLE[STEAM_TABLE.length - 1];
    for (let i = 0; i < STEAM_TABLE.length - 1; i++) {
      const a = STEAM_TABLE[i];
      const b = STEAM_TABLE[i + 1];
      if (P >= a.P && P <= b.P) {
        const f = (P - a.P) / (b.P - a.P);
        const lerp = (k) => a[k] + f * (b[k] - a[k]);
        return {
          P,
          T: lerp('T'),
          vf: lerp('vf'),
          vg: lerp('vg'),
          hf: lerp('hf'),
          hg: lerp('hg'),
          sf: lerp('sf'),
          sg: lerp('sg')
        };
      }
    }
    return STEAM_TABLE[2];
  }

  function mountSteamCalc() {
    const pageText = document.body.innerText || '';
    if (!pageText.includes('E003') && !pageText.includes('Thermodynamics')) return;
    if (document.getElementById('e003-steam-calc')) return;

    const host =
      document.querySelector('#workspace-center') ||
      document.querySelector('.workspace-main') ||
      document.querySelector('.drawer-body') ||
      document.querySelector('main');
    if (!host) return;

    const box = document.createElement('div');
    box.id = 'e003-steam-calc';
    box.style.cssText =
      'margin:14px 0;padding:14px;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);border-radius:8px;font-family:"JetBrains Mono",monospace;color:#e2e8f0;';

    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<span style="font-size:12px;font-weight:700;color:#38bdf8;">E003 // SATURATED STEAM-TABLE & QUALITY INTERPOLATOR</span>' +
        '<span style="font-size:10px;color:#94a3b8;">y = y_f + x·y_fg</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:12px;">' +
        '<div>' +
          '<label style="display:block;font-size:10px;color:#94a3b8;margin-bottom:4px;">PRESSURE P (kPa): <strong id="e003-p-val" style="color:#38bdf8;">100</strong></label>' +
          '<input id="e003-p-in" type="number" min="10" max="10000" step="10" value="100" style="width:100%;padding:6px;background:#060b14;border:1px solid rgba(56,189,248,0.4);color:#f8fafc;border-radius:4px;font-family:\'JetBrains Mono\',monospace;">' +
        '</div>' +
        '<div>' +
          '<label style="display:block;font-size:10px;color:#94a3b8;margin-bottom:4px;">QUALITY x (0 to 1): <strong id="e003-x-val" style="color:#fbbf24;">0.50</strong></label>' +
          '<input id="e003-x-in" type="range" min="0" max="1" step="0.01" value="0.50" style="width:100%;margin-top:6px;">' +
        '</div>' +
      '</div>' +
      '<div id="e003-steam-out" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;font-size:11px;"></div>';

    host.prepend(box);

    const pIn = box.querySelector('#e003-p-in');
    const xIn = box.querySelector('#e003-x-in');
    const pVal = box.querySelector('#e003-p-val');
    const xVal = box.querySelector('#e003-x-val');
    const out = box.querySelector('#e003-steam-out');

    function update() {
      const P = Math.max(10, Math.min(10000, parseFloat(pIn.value) || 100));
      const x = Math.max(0, Math.min(1, parseFloat(xIn.value) || 0));
      pVal.textContent = P.toFixed(1);
      xVal.textContent = x.toFixed(2);

      const r = interpRow(P);
      const v = r.vf + x * (r.vg - r.vf);
      const h = r.hf + x * (r.hg - r.hf);
      const s = r.sf + x * (r.sg - r.sf);
      const u = h - P * v;

      const cards = [
        ['T_sat', r.T.toFixed(2) + ' °C', '#38bdf8'],
        ['Specific Vol (v)', v.toFixed(5) + ' m³/kg', '#e2e8f0'],
        ['Enthalpy (h)', h.toFixed(1) + ' kJ/kg', '#34d399'],
        ['Internal Energy (u)', u.toFixed(1) + ' kJ/kg', '#fbbf24'],
        ['Entropy (s)', s.toFixed(4) + ' kJ/kg·K', '#c084fc']
      ];

      out.innerHTML = cards
        .map(c =>
          '<div style="background:#060b14;padding:8px;border:1px solid rgba(56,189,248,0.2);border-radius:4px;">' +
            '<div style="font-size:10px;color:#64748b;">' + c[0] + '</div>' +
            '<div style="font-size:13px;font-weight:700;color:' + c[2] + ';margin-top:2px;">' + c[1] + '</div>' +
          '</div>'
        )
        .join('');
    }

    pIn.addEventListener('input', update);
    xIn.addEventListener('input', update);
    update();
  }

  const obs = new MutationObserver(mountSteamCalc);
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();

/* ==========================================================================
   E001 // Machine Dynamics: Spring-Mass-Damper & Forced Resonance Simulator
   Governing ODE: m·x'' + b·x' + k·x = F0·cos(ω·t)
   ========================================================================== */
(function () {
  'use strict';

  let dyn = {
    m: 2.0,     // kg
    b: 1.2,     // N·s/m
    k: 32.0,    // N/m
    F0: 0.0,    // N (0 = free vibration, >0 = forced)
    w: 4.0,     // rad/s driving frequency
    x: 1.0,     // m displacement
    v: 0.0,     // m/s velocity
    t: 0.0,
    history: [],
    paused: false
  };

  function resetSim(impulse) {
    dyn.x = impulse ? 0.0 : 1.0;
    dyn.v = impulse ? 3.5 : 0.0;
    dyn.t = 0.0;
    dyn.history = [];
  }

  function mountE001Dynamics() {
    const pageText = document.body.innerText || '';
    if (!pageText.includes('E001') && !pageText.includes('Machine Dynamics')) return;
    if (document.getElementById('e001-dyn-sim')) return;

    const host =
      document.querySelector('#workspace-center') ||
      document.querySelector('.workspace-main') ||
      document.querySelector('.drawer-body') ||
      document.querySelector('main');
    if (!host) return;

    const box = document.createElement('div');
    box.id = 'e001-dyn-sim';
    box.style.cssText =
      'margin:14px 0;padding:14px;background:rgba(15,23,42,0.94);border:1px solid rgba(56,189,248,0.35);border-radius:8px;font-family:"JetBrains Mono",monospace;color:#e2e8f0;';

    box.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">' +
        '<span style="font-size:12px;font-weight:700;color:#38bdf8;">E001 // SPRING-MASS-DAMPER TELEMETRY (m·x\'\' + b·x\' + k·x = F₀·cos(ωt))</span>' +
        '<div style="display:flex;gap:6px;">' +
          '<button id="e001-reset" style="background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#38bdf8;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">RELEASE x₀=1m</button>' +
          '<button id="e001-impulse" style="background:rgba(251,191,36,0.16);border:1px solid #fbbf24;color:#fbbf24;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">IMPULSE v₀</button>' +
          '<button id="e001-pause" style="background:rgba(30,41,59,0.9);border:1px solid #64748b;color:#cbd5e1;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:10px;">PAUSE</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:10px;font-size:10px;">' +
        '<div><label>MASS m: <strong id="e001-m-v" style="color:#38bdf8;">2.0</strong> kg</label><input id="e001-m" type="range" min="0.5" max="10" step="0.5" value="2.0" style="width:100%;"></div>' +
        '<div><label>DAMPING b: <strong id="e001-b-v" style="color:#34d399;">1.2</strong> N·s/m</label><input id="e001-b" type="range" min="0" max="25" step="0.2" value="1.2" style="width:100%;"></div>' +
        '<div><label>STIFFNESS k: <strong id="e001-k-v" style="color:#fbbf24;">32</strong> N/m</label><input id="e001-k" type="range" min="5" max="100" step="1" value="32" style="width:100%;"></div>' +
        '<div><label>FORCE F₀: <strong id="e001-f-v" style="color:#f87171;">0</strong> N</label><input id="e001-f" type="range" min="0" max="30" step="1" value="0" style="width:100%;"></div>' +
        '<div><label>DRIVE ω: <strong id="e001-w-v" style="color:#c084fc;">4.0</strong> rad/s</label><input id="e001-w" type="range" min="0.5" max="12" step="0.1" value="4.0" style="width:100%;"></div>' +
      '</div>' +
      '<div id="e001-metrics" style="display:flex;flex-wrap:wrap;gap:12px;font-size:11px;margin-bottom:8px;padding:6px 10px;background:#060b14;border:1px solid rgba(56,189,248,0.2);border-radius:4px;"></div>' +
      '<canvas id="e001-canvas" style="width:100%;height:230px;display:block;background:#060b14;border:1px solid rgba(56,189,248,0.28);border-radius:6px;"></canvas>';

    host.prepend(box);
    const mIn = box.querySelector('#e001-m');
    const bIn = box.querySelector('#e001-b');
    const kIn = box.querySelector('#e001-k');
    const fIn = box.querySelector('#e001-f');
    const wIn = box.querySelector('#e001-w');
    const metrics = box.querySelector('#e001-metrics');
    const canvas = box.querySelector('#e001-canvas');
    const ctx = canvas.getContext('2d');

    function syncLabels() {
      box.querySelector('#e001-m-v').textContent = dyn.m.toFixed(1);
      box.querySelector('#e001-b-v').textContent = dyn.b.toFixed(1);
      box.querySelector('#e001-k-v').textContent = dyn.k.toFixed(0);
      box.querySelector('#e001-f-v').textContent = dyn.F0.toFixed(0);
      box.querySelector('#e001-w-v').textContent = dyn.w.toFixed(1);

      const wn = Math.sqrt(dyn.k / dyn.m);
      const bCrit = 2 * Math.sqrt(dyn.m * dyn.k);
      const zeta = dyn.b / bCrit;
      let regime = 'UNDERDAMPED (ζ < 1)';
      let rCol = '#38bdf8';
      if (Math.abs(zeta - 1) < 0.03) { regime = 'CRITICALLY DAMPED (ζ ≈ 1)'; rCol = '#34d399'; }
      else if (zeta > 1) { regime = 'OVERDAMPED (ζ > 1)'; rCol = '#fbbf24'; }
      else if (dyn.b === 0) { regime = 'UNDAMPED HARMONIC (ζ = 0)'; rCol = '#c084fc'; }

      metrics.innerHTML =
        '<span>ωₙ = <strong style="color:#38bdf8;">' + wn.toFixed(2) + ' rad/s</strong></span>' +
        '<span>b_crit = <strong style="color:#94a3b8;">' + bCrit.toFixed(2) + '</strong></span>' +
        '<span>ζ = <strong style="color:#fbbf24;">' + zeta.toFixed(2) + '</strong></span>' +
        '<span style="color:' + rCol + ';font-weight:700;">' + regime + '</span>';
    }

    mIn.oninput = () => { dyn.m = parseFloat(mIn.value); syncLabels(); };
    bIn.oninput = () => { dyn.b = parseFloat(bIn.value); syncLabels(); };
    kIn.oninput = () => { dyn.k = parseFloat(kIn.value); syncLabels(); };
    fIn.oninput = () => { dyn.F0 = parseFloat(fIn.value); syncLabels(); };
    wIn.oninput = () => { dyn.w = parseFloat(wIn.value); syncLabels(); };

    box.querySelector('#e001-reset').onclick = () => resetSim(false);
    box.querySelector('#e001-impulse').onclick = () => resetSim(true);
    box.querySelector('#e001-pause').onclick = (e) => {
      dyn.paused = !dyn.paused;
      e.target.textContent = dyn.paused ? 'PLAY' : 'PAUSE';
    };

    resetSim(false);
    syncLabels();

    function stepPhysics(dt) {
      // 4 substeps per frame for numerical stability at high k
      const h = dt / 4;
      for (let i = 0; i < 4; i++) {
        const force = dyn.F0 * Math.cos(dyn.w * dyn.t);
        const acc = (force - dyn.b * dyn.v - dyn.k * dyn.x) / dyn.m;
        dyn.v += acc * h;
        dyn.x += dyn.v * h;
        dyn.t += h;
      }
      dyn.history.push(Math.max(-1.6, Math.min(1.6, dyn.x)));
      if (dyn.history.length > 260) dyn.history.shift();
    }

    function draw() {
      if (!document.body.contains(canvas)) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(300, rect.width || 560);
      const h = Math.max(180, rect.height || 230);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!dyn.paused) stepPhysics(0.016);

      ctx.fillStyle = '#060b14';
      ctx.fillRect(0, 0, w, h);

      const splitX = Math.min(170, w * 0.32);

      // Left Zone: Animated Vertical Spring-Mass-Damper Rig
      const anchorY = 24;
      const eqY = h * 0.52;
      const massY = Math.max(54, Math.min(h - 36, eqY + dyn.x * 46));
      const rigX = splitX * 0.5;

      // Ceiling support
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rigX - 36, anchorY);
      ctx.lineTo(rigX + 36, anchorY);
      ctx.stroke();

      // Equilibrium dashed line
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.beginPath();
      ctx.moveTo(12, eqY);
      ctx.lineTo(splitX - 10, eqY);
      ctx.stroke();
      ctx.restore();

      // Zig-zag Spring (left side of rig)
      const sx = rigX - 16;
      const coils = 10;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(sx, anchorY);
      for (let i = 1; i <= coils; i++) {
        const py = anchorY + ((massY - 16 - anchorY) * i) / coils;
        const px = i === coils ? sx : sx + (i % 2 === 0 ? -8 : 8);
        ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Dashpot Damper (right side of rig)
      const dx = rigX + 16;
      const midY = (anchorY + massY - 16) * 0.5;
      ctx.strokeStyle = '#34d399';
      ctx.beginPath();
      ctx.moveTo(dx, anchorY);
      ctx.lineTo(dx, midY);
      ctx.strokeRect(dx - 6, midY - 8, 12, 18);
      ctx.moveTo(dx, midY + 4);
      ctx.lineTo(dx, massY - 16);
      ctx.stroke();

      // Mass Block
      ctx.fillStyle = 'rgba(56,189,248,0.22)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.fillRect(rigX - 28, massY - 16, 56, 32);
      ctx.strokeRect(rigX - 28, massY - 16, 56, 32);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('m=' + dyn.m.toFixed(1), rigX - 21, massY + 4);

      // Divider
      ctx.strokeStyle = 'rgba(56,189,248,0.25)';
      ctx.beginPath();
      ctx.moveTo(splitX, 10);
      ctx.lineTo(splitX, h - 10);
      ctx.stroke();

      // Right Zone: Live x(t) Displacement Waveform
      const plotX = splitX + 14;
      const plotW = w - plotX - 14;
      ctx.strokeStyle = 'rgba(148,163,184,0.25)';
      ctx.beginPath();
      ctx.moveTo(plotX, eqY);
      ctx.lineTo(plotX + plotW, eqY);
      ctx.stroke();

      if (dyn.history.length > 1) {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        dyn.history.forEach((val, idx) => {
          const px = plotX + (idx / 260) * plotW;
          const py = eqY + val * 46;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }

      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('x(t) = ' + dyn.x.toFixed(3) + ' m  |  v(t) = ' + dyn.v.toFixed(2) + ' m/s', plotX, 20);

      requestAnimationFrame(draw);
    }

    draw();
  }

  const obs = new MutationObserver(mountE001Dynamics);
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();

/* ==========================================================================
   E005 // Interactive Digital Logic Gate & Truth-Table Simulator
   ========================================================================== */
(function () {
  'use strict';

  const GATES = {
    AND:  { fn: (a, b) => a & b, expr: 'Q = A · B' },
    OR:   { fn: (a, b) => a | b, expr: 'Q = A + B' },
    XOR:  { fn: (a, b) => a ^ b, expr: 'Q = A ⊕ B' },
    NAND: { fn: (a, b) => (a & b) ^ 1, expr: 'Q = ¬(A · B)' },
    NOR:  { fn: (a, b) => (a | b) ^ 1, expr: 'Q = ¬(A + B)' },
    XNOR: { fn: (a, b) => (a ^ b) ^ 1, expr: 'Q = ¬(A ⊕ B)' }
  };

  let gState = { gate: 'XOR', A: 1, B: 0 };

  function mountLogicSandbox() {
    const txt = document.body.innerText || '';
    if (!txt.includes('E005') && !txt.includes('Schematics & Symbol Decoder')) return;
    if (document.getElementById('e005-logic-box')) return;

    const host =
      document.querySelector('#workspace-center') ||
      document.querySelector('.workspace-main') ||
      document.querySelector('main');
    if (!host) return;

    const box = document.createElement('div');
    box.id = 'e005-logic-box';
    box.style.cssText =
      'margin:14px 0;padding:14px;background:rgba(15,23,42,0.94);border:1px solid rgba(56,189,248,0.35);border-radius:8px;font-family:"JetBrains Mono",monospace;color:#e2e8f0;';

    box.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">' +
        '<span style="font-size:12px;font-weight:700;color:#38bdf8;">E005 // INTERACTIVE LOGIC GATE & SIGNAL SANDBOX</span>' +
        '<div id="e005-gate-btns" style="display:flex;flex-wrap:wrap;gap:4px;"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center;">' +
        '<div style="background:#060b14;border:1px solid rgba(56,189,248,0.25);border-radius:6px;padding:10px;">' +
          '<div style="display:flex;gap:8px;margin-bottom:8px;">' +
            '<button id="e005-tog-a" style="flex:1;padding:6px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-weight:700;"></button>' +
            '<button id="e005-tog-b" style="flex:1;padding:6px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-weight:700;"></button>' +
          '</div>' +
          '<canvas id="e005-canvas" style="width:100%;height:140px;display:block;"></canvas>' +
        '</div>' +
        '<div id="e005-truth" style="background:#060b14;border:1px solid rgba(56,189,248,0.25);border-radius:6px;padding:10px;font-size:11px;"></div>' +
      '</div>';

    host.prepend(box);

    const gateBtns = box.querySelector('#e005-gate-btns');
    const togA = box.querySelector('#e005-tog-a');
    const togB = box.querySelector('#e005-tog-b');
    const truthDiv = box.querySelector('#e005-truth');
    const canvas = box.querySelector('#e005-canvas');
    const ctx = canvas.getContext('2d');

    Object.keys(GATES).forEach(g => {
      const btn = document.createElement('button');
      btn.textContent = g;
      btn.dataset.gate = g;
      btn.style.cssText = 'padding:4px 8px;border-radius:4px;cursor:pointer;font-family:"JetBrains Mono",monospace;font-size:10px;border:1px solid rgba(56,189,248,0.35);';
      btn.onclick = () => { gState.gate = g; render(); };
      gateBtns.appendChild(btn);
    });

    togA.onclick = () => { gState.A ^= 1; render(); };
    togB.onclick = () => { gState.B ^= 1; render(); };

    function render() {
      const spec = GATES[gState.gate];
      const Q = spec.fn(gState.A, gState.B);

      gateBtns.querySelectorAll('button').forEach(b => {
        const active = b.dataset.gate === gState.gate;
        b.style.background = active ? '#0284c7' : 'rgba(30,41,59,0.9)';
        b.style.color = active ? '#fff' : '#94a3b8';
      });

      togA.textContent = 'INPUT A: ' + gState.A + (gState.A ? ' (HIGH)' : ' (LOW)');
      togA.style.background = gState.A ? 'rgba(52,211,153,0.2)' : 'rgba(30,41,59,0.8)';
      togA.style.border = gState.A ? '1px solid #34d399' : '1px solid #475569';
      togA.style.color = gState.A ? '#34d399' : '#94a3b8';

      togB.textContent = 'INPUT B: ' + gState.B + (gState.B ? ' (HIGH)' : ' (LOW)');
      togB.style.background = gState.B ? 'rgba(52,211,153,0.2)' : 'rgba(30,41,59,0.8)';
      togB.style.border = gState.B ? '1px solid #34d399' : '1px solid #475569';
      togB.style.color = gState.B ? '#34d399' : '#94a3b8';

      // Truth table
      const rows = [[0, 0], [0, 1], [1, 0], [1, 1]];
      truthDiv.innerHTML =
        '<div style="color:#38bdf8;font-weight:700;margin-bottom:6px;">' + gState.gate + ' // ' + spec.expr + '</div>' +
        '<table style="width:100%;border-collapse:collapse;text-align:center;">' +
          '<tr style="color:#64748b;border-bottom:1px solid rgba(148,163,184,0.2);"><th>A</th><th>B</th><th>Q</th></tr>' +
          rows.map(r => {
            const out = spec.fn(r[0], r[1]);
            const match = r[0] === gState.A && r[1] === gState.B;
            return '<tr style="background:' + (match ? 'rgba(56,189,248,0.18)' : 'transparent') + ';color:' + (match ? '#38bdf8' : '#cbd5e1') + ';font-weight:' + (match ? '700' : '400') + ';">' +
              '<td style="padding:4px;">' + r[0] + '</td><td>' + r[1] + '</td><td style="color:' + (out ? '#34d399' : '#f87171') + ';">' + out + '</td></tr>';
          }).join('') +
        '</table>';

      // Gate schematic canvas
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(220, rect.width || 260);
      const h = 140;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const gx = w * 0.42, gy = h * 0.5;
      // Wires
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = gState.A ? '#34d399' : '#475569';
      ctx.beginPath(); ctx.moveTo(16, gy - 22); ctx.lineTo(gx - 22, gy - 22); ctx.stroke();

      ctx.strokeStyle = gState.B ? '#34d399' : '#475569';
      ctx.beginPath(); ctx.moveTo(16, gy + 22); ctx.lineTo(gx - 22, gy + 22); ctx.stroke();

      ctx.strokeStyle = Q ? '#34d399' : '#f87171';
      ctx.beginPath(); ctx.moveTo(gx + 34, gy); ctx.lineTo(w - 28, gy); ctx.stroke();

      // Gate body
      ctx.fillStyle = 'rgba(30,41,59,0.95)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.fillRect(gx - 22, gy - 32, 50, 64);
      ctx.strokeRect(gx - 22, gy - 32, 50, 64);

      if (gState.gate.startsWith('N') || gState.gate === 'XNOR') {
        ctx.beginPath(); ctx.arc(gx + 33, gy, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(gState.gate, gx - 14, gy + 4);
      ctx.fillStyle = Q ? '#34d399' : '#f87171';
      ctx.fillText('Q=' + Q, w - 26, gy + 4);
    }

    render();
  }

  const obs = new MutationObserver(mountLogicSandbox);
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();


