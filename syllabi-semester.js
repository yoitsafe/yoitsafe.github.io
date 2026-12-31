/* ==========================================================================
   ENGINEER 0001 // 15-WEEK UNIVERSITY SYLLABI & RANDOMIZED PROBLEM ENGINE
   ========================================================================== */

(function upgradeToFullSemesterSyllabi() {
  const fullSyllabi = {
    E003: {
      lessons: new Array(
        {
          step: 'WEEKS 01–02 // UNIT 1: PURE SUBSTANCES & STEAM TABLES',
          title: 'Phase Boundaries, Saturation Dome & Quality Interpolation',
          body: 'At a given pressure P, boiling occurs at T_sat(P). Subcooled liquid has T < T_sat; superheated vapor has T > T_sat. Inside the two-phase dome, quality x = m_g / m_total governs every intensive property: y = y_f + x * y_fg (where y_fg = y_g - y_f).'
        },
        {
          step: 'WEEKS 03–04 // UNIT 2: CLOSED-SYSTEM FIRST LAW & BOUNDARY WORK',
          title: 'Polytropic Processes & Moving Pistons',
          body: 'For a closed system: Q - W = Delta_U + Delta_KE + Delta_PE. Moving boundary work is W_b = Integral(P dV). For a polytropic ideal gas process (P * V^n = const): W_b = (P2*V2 - P1*V1) / (1 - n) when n != 1, and W_b = P1*V1 * ln(V2/V1) when n = 1 (isothermal).'
        },
        {
          step: 'WEEKS 05–07 // UNIT 3: STEADY-FLOW CONTROL VOLUMES',
          title: 'Nozzles, Diffusers, Turbines, Compressors & Heat Exchangers',
          body: 'Conservation of mass: m_dot = rho * A * V = (A * V) / v. Steady-flow energy equation: q - w = (h2 - h1) + (V2^2 - V1^2)/2 + g(z2 - z1). Nozzles accelerate flow (w=0, q=0 -> V2 = sqrt(V1^2 + 2*(h1 - h2))); turbines extract shaft work (w_t = h1 - h2).'
        },
        {
          step: 'WEEKS 08–10 // UNIT 4: ENTROPY, SECOND LAW & ISENTROPIC EFFICIENCY',
          title: 'Quantifying Irreversibility & Real Turbomachinery Losses',
          body: 'Clausius inequality: Delta_S >= Integral(delta_Q / T). For ideal gases with constant specific heats: s2 - s1 = c_p * ln(T2/T1) - R * ln(P2/P1). Real turbines produce less work than ideal isentropic turbines: eta_T = (h1 - h2a) / (h1 - h2s). Real compressors require more work: eta_C = (h2s - h1) / (h2a - h1).'
        },
        {
          step: 'WEEKS 11–13 // UNIT 5: RANKINE & BRAYTON POWER CYCLES',
          title: 'Steam Power Plants & Gas Turbine Jet Engines',
          body: 'Rankine cycle: 1-2 Isentropic pump (w_p = v_f*(P2-P1)), 2-3 Isobaric boiler (q_in = h3 - h2), 3-4 Isentropic turbine (w_t = h3 - h4), 4-1 Condenser. Brayton gas turbine cycle thermal efficiency depends on pressure ratio r_p = P2/P1: eta_Brayton = 1 - r_p^((1 - k)/k).'
        },
        {
          step: 'WEEKS 14–15 // UNIT 6: OTTO, DIESEL & VAPOR-COMPRESSION REFRIGERATION',
          title: 'Internal Combustion Engines & Heat Pump Cycles',
          body: 'Otto spark-ignition efficiency depends on compression ratio r = V1/V2: eta_Otto = 1 - r^(1 - k). Vapor-compression refrigeration reverses Rankine using a throttling valve (h4 = h3, isenthalpic expansion) with COP_R = (h1 - h4) / (h2 - h1).'
        }
      ),
      explore: new Array(
        'Unit 1–2 (Closed Systems & Polytropic Work): Q - W = m*(u2 - u1) | W_b = (P2*V2 - P1*V1)/(1 - n) | Ideal Gas: P*v = R*T, c_p - c_v = R, k = c_p/c_v.',
        'Unit 3 (Control Volumes): m_dot = (A*V)/v | Nozzle V2 = sqrt(V1^2 + 2000*(h1 - h2) [kJ/kg]) | Throttling Valve: h2 = h1.',
        'Unit 4 (Entropy & Isentropic Efficiency): eta_Turbine = (h1 - h2a)/(h1 - h2s) | eta_Compressor = (h2s - h1)/(h2a - h1) | S_gen = Delta_S_sys + Q_surr/T_surr >= 0.',
        'Unit 5–6 (Power & Refrigeration Cycles): eta_Brayton = 1 - r_p^((1-k)/k) | eta_Otto = 1 - r^(1-k) | COP_R = q_L / w_net,in = (h1 - h4)/(h2 - h1).'
      )
    },
    E002: {
      lessons: new Array(
        {
          step: 'WEEKS 01–02 // UNIT 1: RESISTIVE NETWORKS & KIRCHHOFF LAWS',
          title: 'Passive Sign Convention, KCL, KVL & Divider Rules',
          body: 'Sum of currents entering a node equals zero (KCL). Sum of voltage drops around any closed mesh equals zero (KVL). Voltage divider: V_x = V_s * (R_x / R_eq). Current divider (two branches): I_1 = I_total * (R_2 / (R_1 + R_2)).'
        },
        {
          step: 'WEEKS 03–05 // UNIT 2: NODAL, MESH & THEVENIN EQUIVALENTS',
          title: 'Reducing Complex Multi-Source Networks',
          body: 'Any linear two-terminal network reduces to a single voltage source V_th (open-circuit terminal voltage) in series with R_th (equivalent resistance with independent sources zeroed: voltage sources shorted, current sources opened). Maximum power transfer occurs when R_L = R_th, delivering P_max = V_th^2 / (4 * R_th).'
        },
        {
          step: 'WEEKS 06–07 // UNIT 3: OPERATIONAL AMPLIFIERS (OP-AMPS)',
          title: 'Ideal Op-Amp Golden Rules & Amplifier Topologies',
          body: 'With negative feedback, an ideal op-amp obeys two rules: (1) Zero current enters either input terminal (i+ = i- = 0), and (2) Virtual short forces v+ = v-. Inverting amplifier gain: v_out / v_in = -(R_f / R_in). Non-inverting amplifier gain: v_out / v_in = 1 + (R_f / R_1).'
        },
        {
          step: 'WEEKS 08–10 // UNIT 4: FIRST-ORDER RC & RL TRANSIENTS',
          title: 'Natural & Step Responses in Time Domain',
          body: 'Capacitor voltage v_C(t) and inductor current i_L(t) cannot jump instantaneously. Find initial value x(0+), final steady-state value x(inf) (capacitors = open, inductors = short), and time constant tau (tau_RC = R_th*C, tau_RL = L/R_th): x(t) = x(inf) + [x(0+) - x(inf)] * e^(-t / tau).'
        },
        {
          step: 'WEEKS 11–13 // UNIT 5: SECOND-ORDER RLC CIRCUITS & DAMPING',
          title: 'Overdamped, Critically Damped & Underdamped Oscillations',
          body: 'Compare neper frequency alpha against resonant frequency omega_0 = 1 / sqrt(L*C). Series RLC: alpha = R / (2L). Parallel RLC: alpha = 1 / (2*R*C). If alpha > omega_0: Overdamped; alpha = omega_0: Critically damped (fastest non-oscillatory settling); alpha < omega_0: Underdamped ringing at omega_d = sqrt(omega_0^2 - alpha^2).'
        },
        {
          step: 'WEEKS 14–15 // UNIT 6: AC STEADY-STATE PHASORS & COMPLEX POWER',
          title: 'Impedance Z, Resonance & Power Factor Correction',
          body: 'In sinusoidal steady-state at frequency omega = 2*pi*f: Z_R = R, Z_L = j*omega*L, Z_C = 1 / (j*omega*C) = -j / (omega*C). Complex power S = P + j*Q = 0.5 * V_phasor * conj(I_phasor), where real power P = V_rms * I_rms * cos(theta_v - theta_i) and Power Factor pf = cos(theta_v - theta_i).'
        }
      ),
      explore: new Array(
        'Unit 1–2 (Thevenin & Max Power): V_th = V_oc | R_th = V_oc / I_sc | Max Power Transfer at R_L = R_th -> P_max = V_th^2 / (4*R_th).',
        'Unit 3 (Ideal Op-Amps): Inverting G = -R_f / R_in | Non-Inverting G = 1 + R_f / R_1 | Voltage Follower G = 1 (buffer).',
        'Unit 4–5 (Transients & 2nd-Order RLC): tau_RC = R*C | tau_RL = L/R | omega_0 = 1/sqrt(LC) | Series alpha = R/(2L) | Parallel alpha = 1/(2RC).',
        'Unit 6 (AC Phasors & Power): Z_L = j*omega*L | Z_C = -j/(omega*C) | Resonant f_0 = 1 / (2*pi*sqrt(LC)) | pf = cos(theta_Z).'
      )
    }
  };
  fullSyllabi.E001 = {
    lessons: new Array(
      {
        step: 'WEEKS 01–02 // UNIT 1: TOPOLOGY, DOF & GRASHOF MOBILITY',
        title: 'Planar Kinematic Chains & Link Classification',
        body: 'Mobility M = 3(L - 1) - 2*J1 - J2. For a four-bar linkage (M = 1), Grashof criterion s + l <= p + q guarantees continuous 360° crank rotation. Change-point mechanisms occur when s + l = p + q (collinear alignment twice per revolution).'
      },
      {
        step: 'WEEKS 03–05 // UNIT 2: ANALYTICAL POSITION & LOOP-CLOSURE EQUATIONS',
        title: 'Vector Loop & Freudenstein Equation',
        body: 'Model each link as a planar vector R_i = r_i * e^(j*theta_i). Closed loop requires R2 + R3 - R4 - R1 = 0. Splitting into real (cos) and imaginary (sin) components solves coupler angle theta_3 and rocker angle theta_4 for any input crank angle theta_2.'
      },
      {
        step: 'WEEKS 06–08 // UNIT 3: VELOCITY ANALYSIS & INSTANTANEOUS CENTERS',
        title: 'Relative Velocity & Kennedy\'s Theorem',
        body: 'Velocity of point B relative to A on a rigid link is v_B = v_A + omega x r_{B/A}, directed perpendicular to link AB with magnitude omega * r_{B/A}. Total Instantaneous Centers = N(N - 1)/2, located via Kennedy\'s Rule of Three.'
      },
      {
        step: 'WEEKS 09–11 // UNIT 4: ACCELERATION ANALYSIS & CORIOLIS COMPONENT',
        title: 'Normal, Tangential & Sliding-Link Coriolis Acceleration',
        body: 'Total acceleration of B relative to A has a radial normal term (-omega^2 * r_{B/A}, pointing toward the pivot) and a tangential term (alpha x r_{B/A}). When a collar slides along a rotating link, add Coriolis acceleration a_Coriolis = 2 * omega x v_rel.'
      },
      {
        step: 'WEEKS 12–13 // UNIT 5: CAM-FOLLOWER DESIGN & JERK CONTINUITY',
        title: 'SVAJ Diagrams & Fundamental Law of Cam Design',
        body: 'Cam profiles are designed via Displacement (S), Velocity (V), Acceleration (A), and Jerk (J) curves. To prevent infinite jerk and follower jump at high RPM, acceleration must be continuous (cycloidal or 3-4-5 polynomial motion rather than parabolic).'
      },
      {
        step: 'WEEKS 14–15 // UNIT 6: GEAR TRAINS, EPICYCLIC PLANETARY & FLYWHEELS',
        title: 'Planetary Tabular Method & Torque Fluctuation Smoothing',
        body: 'For planetary gear trains, relative speed ratio e = (omega_last - omega_arm) / (omega_first - omega_arm) = (-1)^m * (Product of Driver Teeth) / (Product of Driven Teeth). Flywheels absorb cyclic torque pulses using E = 0.5 * I * (omega_max^2 - omega_min^2) = I * omega_avg^2 * C_s.'
      }
    ),
    explore: new Array(
      'Unit 1–2 (Mobility & Loop Closure): M = 3(L-1) - 2J1 - J2 | Grashof: s + l <= p + q | Vector Loop: r2*cos(th2) + r3*cos(th3) - r4*cos(th4) - r1 = 0.',
      'Unit 3–4 (Velocity & Coriolis): v_B/A = omega * r_BA | a_n = omega^2 * r | a_t = alpha * r | a_Coriolis = 2 * omega * v_rel (rotated 90° in sense of omega).',
      'Unit 5–6 (Cams, Gears & Flywheels): Involute contact ratio > 1.2 | Planetary: (w_ring - w_arm)/(w_sun - w_arm) = -N_sun/N_ring | Flywheel: Delta_KE = I * omega_avg^2 * C_s.'
    )
  };

  fullSyllabi.E004 = {
    lessons: new Array(
      {
        step: 'WEEKS 01–03 // UNIT 1: LINEAR SYSTEMS, RANK & SUBSPACES',
        title: 'Row Echelon Reduction, Nullspace & Column Space',
        body: 'An m x n matrix A maps R^n to R^m. Rank(A) equals the number of pivot columns. By the Rank-Nullity Theorem: Rank(A) + Nullity(A) = n (total columns). Ax = b is consistent iff Rank(A) = Rank([A | b]).'
      },
      {
        step: 'WEEKS 04–06 // UNIT 2: EIGENVALUES, DIAGONALIZATION & SYMMETRIC MATRICES',
        title: 'Spectral Theorem & Coupled ODE Decoupling',
        body: 'Solve det(A - lambda*I) = 0 for eigenvalues. If A has n linearly independent eigenvectors, A = P * D * P^(-1). Real symmetric matrices (A = A^T) always have real eigenvalues and mutually orthogonal eigenvectors (Q * D * Q^T).'
      },
      {
        step: 'WEEKS 07–09 // UNIT 3: MULTIVARIABLE GRADIENTS, JACOBIANS & LAGRANGE',
        title: 'Directional Derivatives & Constrained Optimization',
        body: 'Gradient del(f) = <f_x, f_y, f_z> points in the direction of steepest ascent and is orthogonal to level surfaces f(x,y,z) = c. To optimize f(x,y,z) subject to constraint g(x,y,z) = k, solve del(f) = lambda * del(g).'
      },
      {
        step: 'WEEKS 10–12 // UNIT 4: MULTIPLE INTEGRALS & CURVILINEAR JACOBIANS',
        title: 'Cylindrical & Spherical Volume Integration',
        body: 'Change of variables scales differential volume by |det(J)|: Cylindrical (x = r cos th, y = r sin th, z = z) -> dV = r dr dth dz. Spherical (x = rho sin phi cos th, y = rho sin phi sin th, z = rho cos phi) -> dV = rho^2 sin(phi) drho dphi dth.'
      },
      {
        step: 'WEEKS 13–15 // UNIT 5: LINE INTEGRALS, GREEN\'S, STOKES\' & DIVERGENCE',
        title: 'Fundamental Theorems of Vector Calculus',
        body: 'Conservative fields F = del(phi) are path-independent and satisfy curl(F) = 0 on simply connected domains. Green\'s Theorem converts 2D boundary circulation into double curl integral; Stokes\' generalizes to 3D surfaces; Divergence Theorem converts closed surface flux into triple divergence integral.'
      }
    ),
    explore: new Array(
      'Unit 1–2 (Linear Algebra): Rank(A) + Nullity(A) = n | det(A) = prod(lambda_i) | trace(A) = sum(lambda_i) | Orthogonal Q^(-1) = Q^T.',
      'Unit 3–4 (Gradients & Jacobians): D_u f = del(f) . u_hat | Lagrange: del(f) = lambda * del(g) | Spherical dV = rho^2 * sin(phi) drho dphi dth.',
      'Unit 5 (Vector Theorems): Green: Line(P dx + Q dy) = Double(Q_x - P_y) dA | Divergence: Double(F . n) dS = Triple(div F) dV.'
    )
  };
  fullSyllabi.C001 = {
    lessons: new Array(
      {
        step: 'WEEKS 01–03 // UNIT 1: MATRICES, VECTORIZATION & COLON SLICING',
        title: 'Preallocation, Element-Wise Operators & Logical Indexing',
        body: 'In MATLAB, matrix algebra (*, ^) differs from element-wise array math (.*, .^, ./). Always preallocate arrays with zeros(N,1) before loops, and use logical masks like v(v > 0) = 0 for O(N) vectorized filtering.'
      },
      {
        step: 'WEEKS 04–07 // UNIT 2: LINEAR SYSTEMS, CURVE FITTING & SPLINES',
        title: 'Backslash Operator (A\\b), polyfit & Least Squares',
        body: 'Solve linear systems Ax = b using x = A \\ b (never inv(A)*b, which loses numerical precision). Fit polynomial regressions with p = polyfit(x, y, deg) and evaluate via polyval(p, x_query).'
      },
      {
        step: 'WEEKS 08–11 // UNIT 3: NUMERICAL ROOT-FINDING & QUADRATURE',
        title: 'fzero, fminsearch & Trapezoidal/Simpson Integration',
        body: 'Find nonlinear roots with fzero(@(x) f(x), x0) and local minima with fminsearch. Integrate discrete data arrays with trapz(x, y) or continuous function handles with integral(@(x) f(x), a, b).'
      },
      {
        step: 'WEEKS 12–15 // UNIT 4: ODE45 STATE-SPACE & CONTROL TRANSFER FUNCTIONS',
        title: 'Converting Higher-Order ODEs into First-Order State Vectors',
        body: 'Convert an n-th order ODE into n coupled first-order equations x\' = f(t, x) and integrate via [t, X] = ode45(@odefun, [t0 tf], x0). Model LTI systems with sys = tf(num, den), step(sys), and bode(sys).'
      }
    ),
    explore: new Array(
      'Unit 1–2: Element-wise .* , .^ , ./ | Linear Solve: x = A \\ b | Regression: p = polyfit(x, y, n); y_fit = polyval(p, x).',
      'Unit 3–4: Root: fzero(fn, x0) | Integral: integral(fn, a, b) | State-Space ODE: [t, y] = ode45(@(t,y) [y(2); -k/m*y(1)], [0 10], [1; 0]).'
    )
  };

  fullSyllabi.C002 = {
    lessons: new Array(
      {
        step: 'WEEKS 01–04 // UNIT 1: PYTHON DATA STRUCTURES & COMPREHENSIONS',
        title: 'Lists, Tuples, Dictionaries, Sets & Generator Expressions',
        body: 'Lists are mutable O(1) append arrays; tuples are immutable hashable records; dicts and sets provide O(1) average-case hash lookups. Use list comprehensions [f(x) for x in seq if cond] for clean transformations.'
      },
      {
        step: 'WEEKS 05–08 // UNIT 2: NUMPY VECTORIZATION & BROADCASTING',
        title: 'Axes, Strides, Views vs. Copies & Linear Algebra (@)',
        body: 'NumPy operations execute in compiled C loops. Understand axis=0 (down rows/columns) vs. axis=1 (across columns). Matrix multiplication uses A @ B or np.linalg.solve(A, b).'
      },
      {
        step: 'WEEKS 09–12 // UNIT 3: SCIPY SOLVERS, INTERPOLATION & FFT',
        title: 'solve_ivp, root_scalar, interp1d & Spectral Analysis',
        body: 'Integrate ODEs with scipy.integrate.solve_ivp(fun, [t0, tf], y0, method="RK45"). Transform time-domain signals into frequency spectra using np.fft.rfft(signal) and np.fft.rfftfreq(N, dt).'
      },
      {
        step: 'WEEKS 13–15 // UNIT 4: OBJECT-ORIENTED SIMULATION & DATA PIPELINES',
        title: 'Classes, Dataclasses & Pandas Time-Series Telemetry',
        body: 'Encapsulate physical state in @dataclass models with __post_init__ validation, and analyze sensor logs using Pandas vectorized boolean masks and rolling window aggregations.'
      }
    ),
    explore: new Array(
      'Unit 1–2: Slicing a[start:stop:step] | Broadcasting aligns trailing dims | Linear Solve: np.linalg.solve(A, b).',
      'Unit 3–4: ODE: solve_ivp(f, (0, 10), y0) | FFT: freqs = np.fft.rfftfreq(N, d=dt); mag = np.abs(np.fft.rfft(y)).'
    )
  };

  fullSyllabi.C003 = {
    lessons: new Array(
      {
        step: 'WEEKS 01–04 // UNIT 1: TYPES, REFERENCES (&) & POINTER ARITHMETIC (*)',
        title: 'Stack Frames, Memory Addresses & Const Correctness',
        body: 'Pass large objects by const reference (const std::vector<double>&) to eliminate deep copies while guaranteeing immutability. Understand pointer dereferencing (*p) vs. address-of (&x).'
      },
      {
        step: 'WEEKS 05–08 // UNIT 2: OOP, CONSTRUCTORS & RULE OF FIVE',
        title: 'Classes, Operator Overloading & Deterministic Destructors',
        body: 'C++ classes encapsulate private state with public interfaces. Use member initializer lists in constructors and RAII destructors so files, sockets, and heap buffers release deterministically.'
      },
      {
        step: 'WEEKS 09–12 // UNIT 3: SMART POINTERS & HEAP LIFETIME MANAGEMENT',
        title: 'std::unique_ptr, std::shared_ptr & Zero-Leak Architecture',
        body: 'Avoid raw new/delete in modern C++. Use std::make_unique<T>(...) for exclusive ownership and std::make_shared<T>(...) when lifetime is shared across subsystems.'
      },
      {
        step: 'WEEKS 13–15 // UNIT 4: STL CONTAINERS, ALGORITHMS & BIG-O COMPLEXITY',
        title: 'std::vector, std::unordered_map, Lambdas & std::sort',
        body: 'Prefer contiguous std::vector for cache locality; use std::unordered_map for O(1) key lookup. Pair <algorithm> functions (std::sort, std::transform, std::accumulate) with inline lambdas.'
      }
    ),
    explore: new Array(
      'Unit 1–2: Const Ref: void fn(const T& x) | Initializer List: Vec3(double x, double y) : x_(x), y_(y) {}',
      'Unit 3–4: Smart Ptr: auto p = std::make_unique<Node>(val); | Sort: std::sort(v.begin(), v.end(), [](auto a, auto b){ return a < b; });'
    )
  };
  function generateDynamicScenario(modId) {
    const rInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    if (modId === 'E003') {
      const tL = rInt(280, 330);
      const tH = rInt(750, 1150);
      const qIn = rInt(800, 2400);
      const eta = ((1 - tL / tH) * 100).toFixed(1);
      const wNet = (qIn * (1 - tL / tH)).toFixed(1);
      const wrong1 = ((1 - tH / (tH + tL)) * 100).toFixed(1);
      const wrong2 = ((tL / tH) * 100).toFixed(1);
      return {
        prompt: 'DYNAMIC THERMO // CARNOT & POWER CYCLE: A reversible heat engine receives Q_in = ' + qIn + ' kW from a reservoir at T_H = ' + tH + ' K and rejects heat to a sink at T_L = ' + tL + ' K. Compute thermal efficiency and net power output:',
        opts: new Array(
          'eta = ' + eta + '%  |  W_net = ' + wNet + ' kW',
          'eta = ' + wrong1 + '%  |  W_net = ' + (qIn * 0.5).toFixed(1) + ' kW',
          'eta = ' + wrong2 + '%  |  W_net = ' + (qIn - Number(wNet)).toFixed(1) + ' kW'
        ),
        ans: 0,
        exp: 'eta_Carnot = 1 - (T_L / T_H) = 1 - (' + tL + ' / ' + tH + ') = ' + eta + '%. W_net = eta * Q_in = ' + wNet + ' kW.'
      };
    }

    if (modId === 'E002') {
      const R = rInt(2, 15);
      const C = rInt(4, 40);
      const Vs = rInt(10, 24);
      const tau = R * C;
      const v1 = (Vs * 0.6321).toFixed(2);
      const v2 = (Vs * 0.8647).toFixed(2);
      return {
        prompt: 'DYNAMIC CIRCUITS // RC STEP RESPONSE: An uncharged ' + C + ' uF capacitor charges through a ' + R + ' kOhm resistor from a ' + Vs + ' V DC source. Find time constant tau and capacitor voltage at t = 2*tau:',
        opts: new Array(
          'tau = ' + tau + ' ms  |  v_C(2*tau) = ' + v2 + ' V',
          'tau = ' + tau + ' ms  |  v_C(2*tau) = ' + v1 + ' V',
          'tau = ' + (R + C) + ' ms  |  v_C(2*tau) = ' + Vs.toFixed(2) + ' V'
        ),
        ans: 0,
        exp: 'tau = R * C = ' + R + ' kOhm * ' + C + ' uF = ' + tau + ' ms. At t = 2*tau, v_C = ' + Vs + ' * (1 - e^-2) = ' + Vs + ' * 0.8647 = ' + v2 + ' V.'
      };
    }

    if (modId === 'E001') {
      const s = rInt(30, 55);
      const l = rInt(125, 160);
      const p = rInt(90, 120);
      const q = rInt(85, 115);
      const grashof = (s + l) <= (p + q);
      return {
        prompt: 'DYNAMIC KINEMATICS // GRASHOF REGIME: A four-bar linkage has crank s = ' + s + ' mm, coupler p = ' + p + ' mm, rocker q = ' + q + ' mm, and ground l = ' + l + ' mm. Evaluate s + l vs. p + q and classify the mechanism:',
        opts: new Array(
          grashof ? 'Grashof Crank-Rocker (' + (s + l) + ' <= ' + (p + q) + ')' : 'Non-Grashof Triple Rocker (' + (s + l) + ' > ' + (p + q) + ')',
          grashof ? 'Non-Grashof Triple Rocker (' + (s + l) + ' > ' + (p + q) + ')' : 'Grashof Crank-Rocker (' + (s + l) + ' <= ' + (p + q) + ')',
          'Change-Point Double-Crank (' + (s + l) + ' = ' + (p + q) + ')'
        ),
        ans: 0,
        exp: 's + l = ' + s + ' + ' + l + ' = ' + (s + l) + ' mm, while p + q = ' + p + ' + ' + q + ' = ' + (p + q) + ' mm.'
      };
    }

    if (modId === 'E004') {
      const l1 = rInt(2, 7);
      const l2 = rInt(-4, 5);
      const tr = l1 + l2;
      const det = l1 * l2;
      return {
        prompt: 'DYNAMIC LINEAR ALGEBRA // SPECTRAL INVARIANTS: A 2x2 stiffness matrix has trace(A) = ' + tr + ' and det(A) = ' + det + '. Determine its two eigenvalues:',
        opts: new Array(
          'lambda_1 = ' + l1 + ', lambda_2 = ' + l2,
          'lambda_1 = ' + tr + ', lambda_2 = ' + det,
          'lambda_1 = ' + (-l1) + ', lambda_2 = ' + (-l2)
        ),
        ans: 0,
        exp: 'Sum of eigenvalues = trace(A) = ' + l1 + ' + (' + l2 + ') = ' + tr + ', and product = det(A) = ' + det + '.'
      };
    }

    return null;
  }
    if (modId === 'C001') {
      const n = rInt(3, 8);
      const val = rInt(2, 6);
      return {
        prompt: 'DYNAMIC MATLAB // ARRAY INDEXING & ELEMENT MATH: A = ones(' + n + ', ' + n + ') * ' + val + '; B = A .* A; What is the value of B(2, ' + n + ')?',
        opts: new Array(
          String(val * val),
          String(val * val * n),
          'Index exceeds matrix dimensions'
        ),
        ans: 0,
        exp: 'A is ' + n + 'x' + n + ' filled with ' + val + '. Element-wise A .* A squares each entry to ' + (val * val) + ', and (2, ' + n + ') is in bounds.'
      };
    }

    if (modId === 'C002') {
      const rows = rInt(3, 7);
      const cols = rInt(4, 9);
      return {
        prompt: 'DYNAMIC NUMPY // BROADCASTING SHAPE: Matrix M has shape (' + rows + ', 1) and vector v has shape (1, ' + cols + '). What is the shape of M + v?',
        opts: new Array(
          '(' + rows + ', ' + cols + ')',
          '(' + rows + ', 1)',
          'ValueError: shapes not aligned'
        ),
        ans: 0,
        exp: 'Dimensions of size 1 stretch to match the opposite array -> (' + rows + ', ' + cols + ').'
      };
    }

    if (modId === 'C003') {
      const initVal = rInt(10, 40);
      const delta = rInt(5, 25);
      return {
        prompt: 'DYNAMIC C++ // POINTER DEREFERENCE: int x = ' + initVal + '; int* p = &x; *p += ' + delta + '; What is x?',
        opts: new Array(
          String(initVal + delta),
          String(initVal),
          'Memory address of x'
        ),
        ans: 0,
        exp: 'p points directly to x (&x), so *p += ' + delta + ' mutates x in place to ' + (initVal + delta) + '.'
      };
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

