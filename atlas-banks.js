/* ==========================================================================
   ENGINEER 0001 // DENSE 16-MODULE COURSE ATLAS BANKS (400+ SKILLS)
   Zero-dependency compact tuple format -> auto-hydrates atlasUnits
   ========================================================================== */
window.ATLAS_TUPLE_BANKS = window.ATLAS_TUPLE_BANKS || {};

window.ATLAS_TUPLE_BANKS.E004 = new Array(
  new Array('[MATH 220] Systems & RREF', 'RREF Pivot Rules', 'Leading entry = 1; zeros above and below every pivot', 'Reduced Row Echelon Form uniquely identifies basic variables (pivot columns) and free variables (non-pivot columns).', 'Multiplying a row by 0 is illegal; always apply row ops to the augmented b column.'),
  new Array('[MATH 220] Systems & RREF', 'Inconsistent System Test', 'Row [0 0 ... 0 | c] with c != 0 => No Solution', 'A zero row on the left equal to a nonzero constant on the right represents 0 = c, a contradiction.', 'A zero row [0 0 ... 0 | 0] does NOT mean inconsistent—it indicates redundant equations.'),
  new Array('[MATH 220] Systems & RREF', 'Homogeneous System A*x = 0', 'Always consistent; nontrivial solutions iff free vars > 0', 'Every homogeneous system has at least the trivial solution x = 0. Infinitely many exist iff Rank(A) < n.', 'Do not confuse inconsistent systems with homogeneous systems—Ax = 0 is never inconsistent.'),
  new Array('[MATH 220] Matrix Algebra', 'Matrix Product Dimensions', '(m x n) * (n x p) = (m x p); AB != BA in general', 'Entry (i,j) is the dot product of row i of A with column j of B. Inner dimensions must match.', 'Matrix multiplication is non-commutative: (A+B)^2 = A^2 + AB + BA + B^2, NOT A^2 + 2AB + B^2.'),
  new Array('[MATH 220] Matrix Algebra', '2x2 Matrix Inverse', 'A^-1 = (1/(ad - bc)) * [d, -b; -c, a]', 'Swap main diagonal entries, negate off-diagonals, and divide by determinant ad - bc.', 'If ad - bc = 0, matrix A is singular and has NO inverse.'),
  new Array('[MATH 220] Matrix Algebra', 'Inverse & Transpose Products', '(AB)^-1 = B^-1 A^-1  |  (AB)^T = B^T A^T', 'Both inverse and transpose reverse multiplication order (socks-and-shoes rule).', 'Forgetting to reverse order when inverting or transposing a matrix product.'),
  new Array('[MATH 220] Determinants', 'Determinant Scaling Rule', 'det(c * A) = c^n * det(A) for n x n matrix A', 'Factoring scalar c out of an n x n determinant pulls one factor of c from each of the n rows.', 'Writing det(cA) = c*det(A) instead of c^n * det(A).'),
  new Array('[MATH 220] Determinants', 'Row Op Effect on det(A)', 'Row swap flips sign; row scale by k multiplies det by k', 'Adding a multiple of one row to another leaves det(A) completely unchanged.', 'Forgetting the minus sign when swapping two rows during determinant elimination.'),
  new Array('[MATH 220] Subspaces', 'Rank-Nullity Theorem', 'Rank(A) + Nullity(A) = n (total columns)', 'Input dimensions either survive into Col(A) (Rank) or collapse into Nul(A) (Nullity).', 'Using total rows m instead of total columns n on the right-hand side.'),
  new Array('[MATH 220] Subspaces', 'Basis for Column Space Col(A)', 'Pivot columns of ORIGINAL matrix A (not RREF)', 'Elementary row operations change column linear combinations while preserving linear dependencies.', 'Taking pivot columns from the RREF matrix instead of the original matrix A.'),
  new Array('[MATH 220] Eigenvalues', 'Characteristic Equation', 'det(A - lambda * I) = 0', 'Eigenvectors v != 0 satisfy Av = lambda*v, requiring (A - lambda*I) to be singular.', 'Setting v = 0 as an eigenvector (v must be nonzero, though lambda = 0 is allowed).'),
  new Array('[MATH 220] Eigenvalues', 'Trace & Determinant Identities', 'tr(A) = sum(lambda_i)  |  det(A) = prod(lambda_i)', 'Fast eigenvalue check: eigenvalues must sum to main diagonal trace and multiply to det(A).', 'Sign error in quadratic characteristic polynomial lambda^2 - tr(A)*lambda + det(A) = 0.'),
  new Array('[MATH 230] 3D Vectors', 'Dot Product & Orthogonality', 'a . b = a1*b1 + a2*b2 + a3*b3 = ||a|| ||b|| cos(theta)', 'Returns a scalar measuring parallel alignment; a . b = 0 iff vectors are perpendicular.', 'Confusing dot product (scalar) with cross product (3D vector).'),
  new Array('[MATH 230] 3D Vectors', 'Cross Product & Area', '||a x b|| = ||a|| ||b|| sin(theta) = parallelogram area', 'Produces a vector orthogonal to both a and b via right-hand rule; triangle area is half.', 'Forgetting the negative sign on the middle j-hat cofactor.'),
  new Array('[MATH 230] 3D Vectors', 'Plane Equation in R3', 'n1(x - x0) + n2(y - y0) + n3(z - z0) = 0', 'Defined by one point P0(x0,y0,z0) and normal vector n = <n1, n2, n3>.', 'Using two in-plane vectors without taking their cross product to get normal n.'),
  new Array('[MATH 230] Gradients', 'Gradient Vector & Normal', 'grad(f) = <df/dx, df/dy, df/dz> normal to f(x,y,z) = c', 'Points in direction of steepest ascent with maximum rate of change ||grad(f)||.', 'Evaluating partial derivatives after plugging in the point instead of before.'),
  new Array('[MATH 230] Gradients', 'Directional Derivative', 'D_u f = grad(f) . u_hat  (where ||u_hat|| = 1)', 'Projects gradient onto unit direction vector u_hat = v / ||v||.', 'Dotting grad(f) directly with unnormalized vector v instead of unit vector v / ||v||.'),
  new Array('[MATH 230] Gradients', 'Lagrange Multipliers', 'grad(f) = lambda * grad(g)  subject to  g(x,y,z) = c', 'Constrained extrema occur where objective and constraint level surfaces share parallel normals.', 'Forgetting to include the constraint equation g(x,y,z) = c when solving the system.'),
  new Array('[MATH 230] Integrals', 'Cylindrical Volume Element', 'dV = r dr dtheta dz  (x = r cos theta, y = r sin theta)', 'Extends polar area r dr dtheta vertically along z for cylinders and cones.', 'Omitting the Jacobian factor r in cylindrical double or triple integrals.'),
  new Array('[MATH 230] Integrals', 'Spherical Volume Element', 'dV = rho^2 sin(phi) drho dphi dtheta  (0 <= phi <= pi)', 'Polar angle phi measures down from +z axis (0 to pi); azimuth theta runs 0 to 2*pi.', 'Integrating polar angle phi from 0 to 2*pi instead of 0 to pi (gives zero).'),
  new Array('[MATH 230] Vector Calc', 'Conservative Field Test', 'curl(F) = del x F = 0  =>  F = grad(phi)', 'Line integral int_C F.dr = phi(B) - phi(A) is path-independent on simply connected domains.', 'Assuming a field is conservative without checking dQ/dx = dP/dy (and 3D curl components).'),
  new Array('[MATH 230] Vector Calc', 'Greens Theorem (2D)', 'oint_C (P dx + Q dy) = iint_D (dQ/dx - dP/dy) dA', 'Converts counterclockwise closed-loop circulation in xy-plane into a double integral.', 'Forgetting to negate the result if boundary curve C is traversed clockwise.'),
  new Array('[MATH 230] Vector Calc', 'Stokes Theorem (3D)', 'oint_C F . dr = iint_S (curl F . n) dS', 'Relates circulation around boundary curve C to curl flux across open surface S.', 'Mismatching right-hand-rule boundary orientation with chosen surface normal n.'),
  new Array('[MATH 230] Vector Calc', 'Divergence Theorem', 'iint_S (F . n) dS = iiint_E (div F) dV', 'Converts outward flux across a CLOSED 3D surface into volume integral of div(F).', 'Applying Divergence Theorem to an open surface without closing missing caps.')
);
window.ATLAS_TUPLE_BANKS.E007 = new Array(
  new Array('[Logic] Propositions', 'Implication Truth Table', 'P -> Q is equivalent to (~P OR Q); false ONLY when P=T, Q=F', 'A conditional statement only breaks when a true hypothesis produces a false conclusion.', 'Assuming P -> Q is false when hypothesis P is false (vacuously true).'),
  new Array('[Logic] Propositions', 'Contrapositive Equivalence', 'P -> Q  <=>  ~Q -> ~P  (Contrapositive)', 'Swapping and negating both sides always preserves the exact truth value of P -> Q.', 'Confusing the valid contrapositive with the invalid converse (Q -> P) or inverse (~P -> ~Q).'),
  new Array('[Logic] Propositions', 'De Morgan Laws', '~(P AND Q) <=> ~P OR ~Q   |   ~(P OR Q) <=> ~P AND ~Q', 'Distributing negation flips AND into OR and flips OR into AND.', 'Forgetting to flip AND/OR when negating compound statements or quantifiers.'),
  new Array('[Logic] Quantifiers', 'Negating Quantifiers', '~(forall x, P(x)) <=> exists x, ~P(x)', 'Negating "for all" becomes "there exists at least one counterexample."', 'Writing "for all x, ~P(x)" when negating a universal claim.'),
  new Array('[Counting] Combinatorics', 'Multiplication Principle', 'Total outcomes = n1 * n2 * ... * nk', 'Independent sequential choices multiply together.', 'Adding choices instead of multiplying when stages happen in sequence.'),
  new Array('[Counting] Combinatorics', 'Permutations (Order Matters)', 'P(n, r) = n! / (n - r)!', 'Counts ordered arrangements of r items selected from n distinct items.', 'Using permutations when selection order does not matter.'),
  new Array('[Counting] Combinatorics', 'Combinations (Order Ignored)', 'C(n, r) = n! / (r! * (n - r)!)', 'Divides permutations by r! to eliminate duplicate orderings.', 'Forgetting the r! in the denominator.'),
  new Array('[Counting] Combinatorics', 'Inclusion-Exclusion Principle', '|A U B| = |A| + |B| - |A n B|', 'Subtracts the intersection so overlapping elements are counted once.', 'Double-counting items that belong to both sets A and B.'),
  new Array('[Probability] Axioms', 'Complement & Union Rules', 'P(~A) = 1 - P(A)  |  P(A U B) = P(A) + P(B) - P(A n B)', 'Total probability across the entire sample space equals 1.', 'Adding P(A) + P(B) without subtracting P(A n B) when events are not mutually exclusive.'),
  new Array('[Probability] Axioms', 'Conditional Probability', 'P(A | B) = P(A n B) / P(B)  (provided P(B) > 0)', 'Restricts the sample space to outcomes where event B occurred.', 'Swapping P(A | B) with P(B | A).'),
  new Array('[Probability] Axioms', 'Independence Test', 'A and B are independent iff P(A n B) = P(A) * P(B)', 'Knowledge of B does not change the probability of A: P(A | B) = P(A).', 'Confusing mutually exclusive events (P(A n B)=0) with independent events.'),
  new Array('[Probability] Axioms', 'Bayes Theorem', 'P(A | B) = [P(B | A) * P(A)] / P(B)', 'Inverts conditional probability using prior probability P(A) and total evidence P(B).', 'Base-rate fallacy: ignoring low prior prevalence P(A) when interpreting positive tests.'),
  new Array('[Statistics] Distributions', 'Expected Value (Mean)', 'mu = E[X] = sum(x_i * P(X = x_i))', 'Probability-weighted long-run average of a random variable.', 'Taking a simple unweighted average when outcome probabilities differ.'),
  new Array('[Statistics] Distributions', 'Variance & Standard Deviation', 'Var(X) = sigma^2 = E[X^2] - (E[X])^2  |  sigma = sqrt(Var(X))', 'Measures expected squared deviation from the mean.', 'Computing E[X]^2 instead of E[X^2] - (E[X])^2.'),
  new Array('[Statistics] Distributions', 'Linear Scaling of Mean & Var', 'E[aX + b] = a*E[X] + b  |  Var(aX + b) = a^2 * Var(X)', 'Adding constant b shifts the mean but leaves spread/variance unchanged.', 'Adding b to variance or multiplying variance by a instead of a^2.'),
  new Array('[Statistics] Distributions', 'Binomial Distribution', 'P(X = k) = C(n,k) * p^k * (1-p)^(n-k),  mu = np,  sigma = sqrt(np(1-p))', 'Models exact count of k successes in n independent Bernoulli trials.', 'Applying Binomial formula when trials are sampled without replacement from a small pool.'),
  new Array('[Statistics] Distributions', 'Normal Z-Score & Empirical Rule', 'Z = (X - mu) / sigma  (68% within 1s, 95% within 2s, 99.7% within 3s)', 'Standardizes any normal distribution to mean 0 and standard deviation 1.', 'Reversing numerator to (mu - X) / sigma, flipping the sign of Z.'),
  new Array('[Statistics] Distributions', 'Central Limit Theorem (CLT)', 'Sample mean X_bar ~ N(mu, sigma^2 / n) for large n (>= 30)', 'Sample averages become approximately normal regardless of underlying population shape.', 'Forgetting to divide standard deviation by sqrt(n) when computing standard error.')
);
window.ATLAS_TUPLE_BANKS.E001 = new Array(
  new Array('[EMCH 212] Planar Kinematics', 'Relative Velocity on Rigid Link', 'v_B = v_A + omega x r_{B/A}  (|v_{B/A}| = omega * r_{B/A} perp AB)', 'Any planar motion decomposes into translation of pivot A plus pure rotation about A.', 'Drawing relative velocity parallel to link AB instead of perpendicular.'),
  new Array('[EMCH 212] Planar Kinematics', 'Relative Acceleration Components', 'a_B = a_A + alpha x r_{B/A} - omega^2 * r_{B/A}', 'Tangential term (alpha * r) changes speed; normal term (omega^2 * r) points from B toward A.', 'Omitting the centripetal -omega^2 * r term when angular acceleration alpha = 0.'),
  new Array('[EMCH 212] Planar Kinematics', 'Coriolis Acceleration', 'a_Cor = 2 * omega x v_rel  (magnitude 2 * omega * v_rel)', 'Arises whenever a slider moves at velocity v_rel along a link rotating at omega.', 'Forgetting the factor of 2 or rotating v_rel opposite to omega sense.'),
  new Array('[EMCH 212] Planar Kinetics', 'Planar Newton-Euler Equations', 'sum(F) = m * a_G   |   sum(M_G) = I_G * alpha', 'Translational acceleration tracks center of mass G; net moment about G drives alpha.', 'Summing moments about an accelerating point without including m*a_G offset terms.'),
  new Array('[ME 360] Linkages', 'Kutzbach Planar Mobility (DOF)', 'M = 3(L - 1) - 2*J1 - J2', 'L = links (including ground), J1 = full pin/slider joints, J2 = cam half-joints.', 'Forgetting to count the stationary ground frame as 1 link in L.'),
  new Array('[ME 360] Linkages', 'Grashof Crank-Rocker Criterion', 's + l <= p + q  (s = shortest link, l = longest link)', 'Guarantees at least one link can complete a full 360-degree revolution.', 'Applying s + l <= p + q without checking which link is fixed as ground.'),
  new Array('[ME 360] Linkages', 'Grashof Inversions', 's = crank -> Crank-Rocker | s = ground -> Double-Crank | s = coupler -> Double-Rocker', 'Fixing different links of the same Grashof chain produces distinct motion regimes.', 'Assuming any Grashof linkage has a continuously rotating input crank.'),
  new Array('[ME 360] Linkages', 'Toggle Positions & Transmission Angle', 'Optimal transmission angle mu = 90 deg (acceptable: 40 to 140 deg)', 'Toggle occurs when crank and coupler become collinear, locking output rocker.', 'Designing mechanisms with transmission angles near 0 or 180 deg causing jamming.'),
  new Array('[ME 360] Instant Centers', 'Total Instant Centers Count', 'N_IC = n(n - 1) / 2  for an n-link mechanism', 'Every pair of rigid links shares one instantaneous point of identical velocity.', 'Using n + 1 instead of n - 1 in n(n - 1)/2.'),
  new Array('[ME 360] Instant Centers', 'Kennedy Theorem of Three Centers', 'Three bodies in planar motion have 3 ICs lying on one straight line', 'Used to locate unknown instant centers (like I_13) by intersecting two lines.', 'Intersecting lines from wrong triads that do not share the target IC indices.'),
  new Array('[ME 360] Vector Loops', 'Four-Bar Vector Loop Closure', 'R2 + R3 - R4 - R1 = 0  (Complex: r2*e^(j*th2) + r3*e^(j*th3) - r4*e^(j*th4) - r1 = 0)', 'Differentiating loop equations with respect to time yields analytical omega3 and omega4.', 'Mixing degrees and radians inside trigonometric loop equations.'),
  new Array('[ME 360] Gear Trains', 'Fundamental Law of Gearing', 'omega1 / omega2 = - N2 / N1 = - d2 / d1  (external spur gears)', 'Involute tooth profiles maintain constant angular velocity ratio along pressure line.', 'Forgetting minus sign for external mesh (direction reverses) vs. plus for internal ring.'),
  new Array('[ME 360] Gear Trains', 'Planetary (Epicyclic) Gear Ratio', 'e = (omega_last - omega_arm) / (omega_first - omega_arm)', 'Analyzes gear speeds relative to rotating carrier arm; fixed member has omega = 0.', 'Setting planet speed equal to carrier arm speed instead of solving relative ratio.'),
  new Array('[ME 360] Cams', 'Cam-Follower SVAJ Continuity', 'Keep Position (S), Velocity (V), and Acceleration (A) continuous (finite Jerk)', 'Discontinuous acceleration causes infinite jerk and severe cam wear at high RPM.', 'Using parabolic motion at high speeds instead of cycloidal or 3-4-5 polynomial.'),
  new Array('[ME 360] Balancing', 'Static vs. Dynamic Balancing', 'Static: sum(m_i * r_i) = 0  |  Dynamic: sum(m_i * r_i) = 0 AND sum(m_i * z_i * r_i) = 0', 'Dynamic balance requires at least two correction planes to cancel rocking couples.', 'Balancing center of mass in one plane and assuming rocking vibration disappears.'),
  new Array('[ME 360] Flywheels', 'Flywheel Energy & Fluctuation', 'Delta_KE = I * omega_avg^2 * C_s,   C_s = (omega_max - omega_min) / omega_avg', 'Flywheel stores excess torque energy during power strokes and releases it during load.', 'Using RPM directly in I * omega^2 * C_s instead of converting to rad/s.')
);
window.ATLAS_TUPLE_BANKS.E002 = new Array(
  new Array('[PHYS 212] Electrostatics', 'Coulomb Law & Electric Field', 'F = q*E,  |E| = k_e * |q| / r^2  (k_e = 8.99e9 N*m^2/C^2)', 'Electric field points radially outward from +q and inward toward -q.', 'Dropping the sign of negative charge q when finding force direction F = q*E.'),
  new Array('[PHYS 212] Electrostatics', 'Gauss Law for Electric Flux', 'oint(E . dA) = Q_enc / eps_0  (eps_0 = 8.85e-12 C^2/N*m^2)', 'Net electric flux through any closed surface depends strictly on enclosed charge.', 'Using total system charge instead of only the charge inside the Gaussian surface.'),
  new Array('[PHYS 212] Electrostatics', 'Conductor Electrostatic Equilibrium', 'E = 0 inside solid metal; all net charge resides on outer surface', 'Free electrons rearrange instantaneously until internal electric field vanishes.', 'Assuming a hollow cavity inside a conductor has nonzero E when no charge is inside.'),
  new Array('[PHYS 212] Potential & Cap', 'Electric Potential & Work', 'Delta_V = -int(E . ds)  |  Delta_U = q * Delta_V', 'Positive charges naturally accelerate from high potential V to low potential V.', 'Confusing scalar electric potential V (Volts) with vector electric field E (N/C).'),
  new Array('[PHYS 212] Potential & Cap', 'Capacitance & Dielectrics', 'C = Q / V = (kappa * eps_0 * A) / d  |  U_C = 0.5 * C * V^2', 'Inserting dielectric constant kappa multiplies capacitance by kappa.', 'Forgetting whether battery stays connected (V fixed) or disconnected (Q fixed).'),
  new Array('[PHYS 212] Magnetism', 'Lorentz Magnetic Force', 'F_B = q*(v x B)  |  F_wire = I*(L x B)', 'Magnetic force is always perpendicular to velocity, so B does zero work on a charge.', 'Using sin(theta) = 1 when velocity v is parallel to magnetic field B (F = 0).'),
  new Array('[PHYS 212] Magnetism', 'Ampere Law & Solenoids', 'oint(B . ds) = mu_0 * I_enc  |  B_solenoid = mu_0 * n * I', 'n = N / L is turns per unit length; field inside a long solenoid is uniform.', 'Using total turns N instead of turns per meter n = N / L in B = mu_0 * n * I.'),
  new Array('[PHYS 212] Induction', 'Faraday & Lenz Law of Induction', 'EMF = -N * (dPhi_B / dt),   Phi_B = int(B . dA)', 'Induced current always creates a magnetic field opposing the change in flux.', 'Thinking a huge static magnetic field induces voltage (flux must change in time).'),
  new Array('[EE 211] DC Networks', 'Passive Sign Convention & Kirchhoff', 'P = V*I (+ absorbs, - supplies) | KCL: sum(I_in)=0 | KVL: sum(V_loop)=0', 'Current enters the + terminal of passive elements (resistors absorb power).', 'Missing a minus sign when walking from + to - across a voltage drop in KVL.'),
  new Array('[EE 211] DC Networks', 'Voltage & Current Dividers', 'V_x = V_s * (R_x / R_eq) [series]  |  I_1 = I_s * (R_2 / (R_1 + R_2)) [parallel]', 'Series voltage splits proportionally to R; parallel current splits inversely to R.', 'Putting R_1 in the numerator of the parallel current divider for branch 1.'),
  new Array('[EE 211] DC Networks', 'Thevenin & Norton Equivalents', 'V_th = V_oc,  R_th = V_oc / I_sc,  P_max = V_th^2 / (4 * R_th) at R_L = R_th', 'Any linear two-terminal network reduces to V_th in series with R_th.', 'Turning off dependent sources when computing R_th (only zero independent sources).'),
  new Array('[EE 211] Op-Amps', 'Ideal Op-Amp Golden Rules', 'v_+ = v_- (virtual short)  AND  i_+ = i_- = 0 (infinite input impedance)', 'Valid whenever negative feedback connects output back to the inverting (-) terminal.', 'Applying v_+ = v_- to an open-loop comparator with no negative feedback.'),
  new Array('[EE 211] Op-Amps', 'Inverting & Non-Inverting Gain', 'Inverting: v_out/v_in = -R_f/R_in  |  Non-Inverting: v_out/v_in = 1 + R_f/R_1', 'Inverting amp flips signal polarity; non-inverting preserves phase with gain >= 1.', 'Forgetting the "1 +" in the non-inverting amplifier gain formula.'),
  new Array('[EE 211] Transients', 'First-Order RC & RL Response', 'x(t) = x(inf) + [x(0+) - x(inf)]*e^(-t/tau),  tau_RC = R*C,  tau_RL = L/R', 'Capacitor v_C and inductor i_L cannot jump instantaneously at switching t = 0.', 'Using tau = R*L instead of L/R for an inductive RL circuit.'),
  new Array('[EE 211] Transients', 'DC Steady-State Cap & Inductor', 'At DC steady state (t -> inf): Capacitor = OPEN circuit, Inductor = SHORT circuit', 'Because i_C = C*(dv/dt) = 0 and v_L = L*(di/dt) = 0 when DC values settle.', 'Swapping open and short behavior between capacitors and inductors.'),
  new Array('[EE 211] AC Phasors', 'Complex Impedance Z', 'Z_R = R,   Z_L = j*omega*L,   Z_C = 1 / (j*omega*C) = -j / (omega*C)', 'Converts differential equations into algebraic Ohm Law V = I*Z at frequency omega.', 'Using frequency f (Hz) instead of angular frequency omega = 2*pi*f (rad/s).'),
  new Array('[EE 211] AC Phasors', 'RLC Resonance Frequency', 'omega_0 = 1 / sqrt(L * C)  (inductive and capacitive reactances cancel)', 'At resonance, Z = R (purely resistive) and current amplitude peaks.', 'Forgetting the square root in omega_0 = 1 / sqrt(LC).'),
  new Array('[EE 211] AC Power', 'Real Power & Power Factor', 'P = V_rms * I_rms * cos(theta_v - theta_i),   pf = cos(theta_v - theta_i)', 'Inductive loads have lagging power factor; capacitive loads have leading pf.', 'Using peak voltage V_m instead of V_rms = V_m / sqrt(2) without the 0.5 factor.')
);

window.ATLAS_TUPLE_BANKS.E003 = new Array(
  new Array('[ME 300] Properties', 'Two-Phase Vapor Dome Quality', 'x = m_vapor / m_total  =>  y = y_f + x * y_fg  (0 <= x <= 1)', 'Linearly interpolates specific volume v, enthalpy h, and entropy s inside the dome.', 'Using ideal gas law Pv = RT for wet steam inside the two-phase dome.'),
  new Array('[ME 300] First Law', 'Closed System First Law & Boundary Work', 'Q - W = Delta_U + Delta_KE + Delta_PE  |  W_b = int(P dV)', 'Polytropic Pv^n = C gives W_b = (P2*V2 - P1*V1)/(1 - n) for n != 1.', 'Using (P2*V2 - P1*V1)/(1 - n) when n = 1 (isothermal requires P1*V1*ln(V2/V1)).'),
  new Array('[ME 300] First Law', 'Steady-Flow Energy Equation (SFEE)', 'q - w = (h2 - h1) + (V2^2 - V1^2)/2 + g*(z2 - z1)', 'Enthalpy h = u + Pv bundles internal energy with boundary flow work.', 'Forgetting to divide V^2 / 2 by 1000 when h is in kJ/kg and V is in m/s.'),
  new Array('[ME 300] First Law', 'Incompressible Pump Work', 'w_pump,in = v_f * (P2 - P1) / eta_pump  (1 kPa * 1 m^3 = 1 kJ)', 'Liquid specific volume v_f stays nearly constant across high-pressure pumps.', 'Multiplying P in MPa instead of kPa when v_f is in m^3/kg (off by 1000x).'),
  new Array('[ME 300] Second Law', 'Carnot Efficiency & COP Limits', 'eta_Carnot = 1 - T_L / T_H  |  COP_R = T_L / (T_H - T_L)  |  COP_HP = T_H / (T_H - T_L)', 'Sets the absolute thermodynamic ceiling for any cycle between T_H and T_L.', 'Plugging temperatures in Celsius instead of absolute Kelvin (K = C + 273.15).'),
  new Array('[ME 300] Second Law', 'Isentropic Turbine & Compressor Eff', 'eta_T = (h1 - h2a) / (h1 - h2s)   |   eta_C = (h2s - h1) / (h2a - h1)', 'Real turbines produce less work (h2a > h2s); real compressors consume more work.', 'Inverting the ratio for compressors (eta_C must always be <= 1).'),
  new Array('[ME 300] Power Cycles', 'Rankine, Brayton & Otto Efficiencies', 'eta_Brayton = 1 - r_p^((1-k)/k)   |   eta_Otto = 1 - r^(1-k)', 'Brayton depends on pressure ratio r_p; Otto depends on compression ratio r.', 'Swapping pressure ratio r_p with volumetric compression ratio r.'),
  new Array('[ME 320] Hydrostatics', 'Hydrostatic Pressure & Buoyancy', 'P = P_0 + rho * g * h   |   F_buoy = rho_fluid * g * V_displaced', 'Pressure depends only on vertical depth h and fluid density, not container shape.', 'Using slant length along an inclined wall instead of vertical depth h.'),
  new Array('[ME 320] Fluid Dynamics', 'Mass Continuity & Bernoulli Equation', 'rho1*A1*V1 = rho2*A2*V2  |  P/(rho*g) + V^2/(2g) + z = constant', 'Valid along a streamline for steady, incompressible, frictionless flow.', 'Applying Bernoulli across a pump, turbine, or long pipe with friction losses.'),
  new Array('[ME 320] Momentum', 'Control-Volume Linear Momentum', 'sum(F_ext) = m_dot * (V_out - V_in)  (vector equation per axis)', 'Computes reaction forces on pipe bends, nozzles, and turbine blades.', 'Forgetting to include gauge pressure force P*A at open flow cross-sections.'),
  new Array('[ME 320] Pipe Flow', 'Reynolds Number & Laminar/Turbulent', 'Re = (rho * V * D) / mu = V * D / nu  (Laminar < 2300, Turbulent > 4000)', 'Ratio of fluid inertial forces to viscous shear forces inside a pipe.', 'Using pipe radius R instead of inner diameter D in Re.'),
  new Array('[ME 320] Pipe Flow', 'Darcy-Weisbach Head Loss', 'h_L = f * (L / D) * (V^2 / 2g),   f_laminar = 64 / Re', 'Converts wall friction into equivalent elevation head loss h_L.', 'Using f = 64 / Re for turbulent flow (turbulent f requires Moody Chart / Colebrook).'),
  new Array('[ME 410] Conduction', 'Fourier Law & Thermal Resistance', 'Q_dot = (T1 - T2) / R_th,   R_plane = L / (k*A),   R_cyl = ln(r2/r1) / (2*pi*k*L)', 'Series walls add resistances directly; parallel paths add reciprocals 1/R_i.', 'Using plane resistance L/(kA) for thick-walled cylindrical pipes.'),
  new Array('[ME 410] Conduction', 'Biot Number & Lumped Capacitance', 'Bi = (h * L_c) / k < 0.1  (L_c = V / A_s)  =>  uniform internal temperature', 'When Bi < 0.1, internal conduction is much faster than surface convection.', 'Using total thickness L instead of characteristic length L_c = V / A_s.'),
  new Array('[ME 410] Convection', 'Newton Law of Cooling & Nusselt', 'Q_dot = h * A * (T_s - T_inf),   Nu = (h * L_c) / k_fluid', 'Nusselt number Nu is dimensionless convection coefficient using fluid k.', 'Using solid wall conductivity k_solid instead of k_fluid inside Nu.'),
  new Array('[ME 410] Radiation', 'Stefan-Boltzmann Radiation Law', 'Q_dot_rad = eps * sigma * A * (T_s^4 - T_surr^4)  (sigma = 5.67e-8 W/m^2*K^4)', 'Thermal radiation scales with the fourth power of absolute surface temperature.', 'Subtracting (T_s - T_surr)^4 instead of (T_s^4 - T_surr^4) or using Celsius.')
);

window.ATLAS_TUPLE_BANKS.E005 = new Array(
  new Array('[EDSGN 100] Fits', 'Allowance & Clearance vs. Interference', 'Allowance = MMC_hole - MMC_shaft  (+ = Clearance, - = Interference)', 'Tightest possible assembly condition between mating cylindrical parts.', 'Confusing MMC of a hole (smallest ID) with MMC of a shaft (largest OD).'),
  new Array('[ME 340] GD&T Form', 'Form Tolerances (No Datums)', 'Flatness, Straightness, Circularity, Cylindricity NEVER use datums', 'Control intrinsic shape of an individual feature relative to itself.', 'Attaching Datum A/B/C boxes to a Flatness or Circularity feature control frame.'),
  new Array('[ME 340] GD&T Datum', '3-2-1 Datum Reference Frame', 'Primary A (3 pts) + Secondary B (2 pts) + Tertiary C (1 pt) = 6 DOF locked', 'Establishes a repeatable physical coordinate origin for inspection.', 'Putting tertiary datum first or ignoring datum precedence order.'),
  new Array('[ME 340] GD&T Location', 'True Position & Bonus Tolerance', 'Bonus = |Actual Size - MMC Size|  (added to stated diameter tolerance)', 'When a hole is drilled larger than MMC, extra positional shift is permitted.', 'Adding bonus tolerance when RFS (Regardless of Feature Size) is specified.'),
  new Array('[Schematics] Electrical', 'Capacitor vs. Battery vs. Diode', 'Equal plates = Capacitor | Unequal plates = DC Cell | Triangle->Bar = Diode', 'Current flows in the direction of the diode arrow and blocks in reverse.', 'Reversing diode polarity or confusing fuse wave with resistor zigzag.'),
  new Array('[Schematics] P&ID', 'P&ID Valve & Instrument Tags', 'PT = Pressure Transmitter | FT = Flow Transmitter | FV = Flow Valve', 'First letter = measured variable (P, T, F, L); second letter = device function.', 'Confusing local gauge indicator (PI) with remote transmitter (PT).')
);

window.ATLAS_TUPLE_BANKS.E006 = new Array(
  new Array('[FE Statics] Beams', 'Beam Bending & Torsional Shear', 'sigma = M * y / I   |   tau = T * r / J   |   delta = P * L / (A * E)', 'Maximum normal bending stress occurs at outer fiber y_max farthest from neutral axis.', 'Using polar moment J for bending or area moment I for circular shaft torsion.'),
  new Array('[FE Dynamics] Kinematics', 'Constant Acceleration & Rotation', 'v^2 = v0^2 + 2*a*(s - s0)   |   omega = 2*pi*RPM / 60   |   KE_rot = 0.5*I*omega^2', 'Translational and rotational kinematics share identical algebraic structure.', 'Plugging RPM directly into v = omega*r without multiplying by 2*pi/60.'),
  new Array('[FE Thermo] Ideal Gas', 'Ideal Gas Law & Isentropic Exponent', 'P * v = R * T  (R = R_u / M),   T2 / T1 = (P2 / P1)^((k - 1)/k)', 'Specific gas constant R depends on molar mass M of the gas.', 'Using universal R_u = 8.314 without dividing by molar mass M (28.97 for air).'),
  new Array('[FE Econ] Time Value', 'Present & Future Worth Factors', 'F = P*(1 + i)^n   |   P = A * [((1 + i)^n - 1) / (i*(1 + i)^n)]', 'Converts cash flows across compounding periods n at interest rate i.', 'Using nominal annual rate instead of effective rate per compounding period.')
);
window.ATLAS_TUPLE_BANKS.C001 = new Array(
  new Array('[MATLAB] Indexing', '1-Based Matrix Indexing & Slicing', 'A(row, col) starts at 1  |  A(:, 2) = all rows of col 2  |  A(end, :) = last row', 'MATLAB treats every variable as a 2D matrix; parentheses () index elements.', 'Typing A(0) or using square brackets A[1,2] (causes immediate syntax error).'),
  new Array('[MATLAB] Operators', 'Element-Wise vs. Matrix Math', 'Matrix: A * B, A ^ 2   |   Element-wise: A .* B, A ./ B, A .^ 2', 'Leading dot (.) applies operation entry-by-entry across arrays of same size.', 'Writing t^2 on a time vector t instead of t.^2.'),
  new Array('[MATLAB] Solvers', 'Backslash Linear System Solver', 'x = A \\ b  solves A*x = b via Gaussian elimination / QR', 'Automatically selects optimal numerical factorization based on matrix structure.', 'Writing b / A or inv(A)*b (slower and less numerically accurate than A \\ b).'),
  new Array('[MATLAB] Control', 'Vectorization vs. For-Loops', 'y = sum((1:100).^2) replaces slow scalar loops with C-level vector math', 'Preallocate arrays with zeros(1, N) if a loop is unavoidable.', 'Growing an array inside a loop (x(end+1) = val), causing repeated memory copies.'),
  new Array('[MATLAB] Functions', 'Anonymous Handles & ode45', 'f = @(t,y) -2*y;  [t, y] = ode45(f, [t0, tf], y0);', 'Integrates first-order ODE systems dy/dt = f(t,y) with adaptive Runge-Kutta.', 'Passing a second-order ODE directly without splitting into [x; v] state vector.')
);

window.ATLAS_TUPLE_BANKS.C002 = new Array(
  new Array('[Python] Sequences', '0-Based Indexing & Exclusive Slicing', 'a[0] = first, a[-1] = last  |  a[start:stop] includes start, excludes stop', 'Negative indices count backward from the end of any list, tuple, or string.', 'Expecting range(0, 5) or a[0:5] to include index 5.'),
  new Array('[Python] Operators', 'Power (**), Floor Div (//) & Modulo (%)', 'x**2 = exponent  |  7 // 2 = 3 (floor)  |  7 % 2 = 1 (remainder)', 'Double asterisk ** raises to a power; % checks divisibility (n % 2 == 0).', 'Using ^ for exponents in Python (^ is bitwise XOR, so 2^3 gives 1, not 8!).'),
  new Array('[Python] Structures', 'Lists vs. Tuples vs. Dictionaries', 'list = [1,2] (mutable) | tuple = (1,2) (immutable) | dict = {"k": v} (O(1) lookup)', 'Use dicts for fast key-value tables and sets for O(1) membership checks.', 'Using a mutable list as a dictionary key (raises TypeError: unhashable type).'),
  new Array('[Python] Functions', 'Functions, Scope & Classes (__init__)', 'def calc(x, k=10): return k*x  |  class Body: def __init__(self, m): self.m = m', 'Default arguments provide fallback parameters; self binds attributes to instance.', 'Forgetting return statement (function silently returns None).'),
  new Array('[Python] NumPy', 'NumPy Arrays, @ Multiply & linalg.solve', 'import numpy as np; C = A @ B; x = np.linalg.solve(A, b)', 'NumPy arrays execute vectorized C loops; @ performs true matrix multiplication.', 'Using * on 2D NumPy arrays expecting matrix product (* is element-wise; use @).')
);

window.ATLAS_TUPLE_BANKS.C003 = new Array(
  new Array('Types & Compilation', 'Static Types & Integer Division', 'double r = 1.0 / 2.0;  (1 / 2 truncates to int 0)', 'C++ compiles directly to machine code; every variable declares its exact byte type upfront.', 'Dividing two integers (1 / 2) and assigning to double, yielding 0.0.'),
  new Array('References', 'Pass-by-Value vs. Reference (&)', 'void scale(double& x, double k) { x *= k; }  |  const T& readOnly', 'References bind directly to caller memory without copying large objects.', 'Passing large vectors by value in loops or forgetting const on read-only inputs.'),
  new Array('Pointers & Memory', 'Addresses (&), Dereference (*) & nullptr', 'double* p = &x;  *p = 10.0;  (always initialize pointers to nullptr)', 'Pointers store RAM addresses; *p reads or mutates the value stored at that address.', 'Dereferencing an uninitialized or nullptr pointer (immediate segmentation fault).'),
  new Array('STL Containers', 'std::vector & Safe Bounds Checking', 'std::vector<double> v = {1.0, 2.0};  v.push_back(3.0);  v.at(i)', 'Contiguous dynamic array with automatic heap cleanup and O(1) push_back.', 'Using v[i] out of bounds without .at(i) bounds checking.')
);

window.ATLAS_TUPLE_BANKS.L001 = new Array(
  new Array('Core Verbs', 'Ser vs. Estar (To Be)', 'SER: soy, eres, es, somos, son (traits/origin) | ESTAR: estoy, estás, está (state/location)', 'Ser defines permanent identity and time; Estar defines temporary states and physical location.', 'Using ser for physical location (always use estar for location).'),
  new Array('Past Tenses', 'Preterite vs. Imperfect', 'Preterite: completed snapshot (-é/-í) | Imperfect: ongoing background (-aba/-ía)', 'Preterite advances plot actions; Imperfect describes habits, age, weather, and setting.', 'Omitting accent marks on preterite endings (hablo = I speak vs. habló = spoke).'),
  new Array('Pronouns', 'Direct & Indirect Object Pronouns', 'Direct: lo/la/los/las | Indirect: me/te/le/nos/les (le -> se before lo/la)', 'Object pronouns sit before conjugated verbs or attach to the end of infinitives.', 'Saying "le lo" instead of mutating indirect le/les into "se" ("se lo doy").')
);

window.ATLAS_TUPLE_BANKS.L002 = new Array(
  new Array('Core Verbs', 'Être & Avoir Foundations', 'ÊTRE: suis, es, est, sommes, êtes, sont | AVOIR: ai, as, a, avons, avez, ont', 'Essential helper verbs for compound tenses; French uses avoir for age, hunger, and thirst.', 'Saying "Je suis 20 ans" instead of "J\'ai 20 ans" for age.'),
  new Array('Past & Negation', 'Passé Composé & Ne...Pas Sandwich', 'Subject + [avoir/être] + Past Participle (-é/-i/-u) | ne + verb + pas', 'Motion/state verbs (aller, venir, arriver, partir) take être and agree with subject gender.', 'Forgetting past participle gender/number agreement on être verbs (elle est allée).')
);

window.ATLAS_TUPLE_BANKS.L003 = new Array(
  new Array('Script Taxonomy', 'Alphabets, Abjads, Abugidas & Syllabaries', 'Alphabet (C+V) | Abjad (C only) | Abugida (C^v diacritics) | Syllabary (CV)', 'Classifies world scripts by whether vowels have equal letters, diacritics, or syllabic glyphs.', 'Calling Chinese characters pure pictographs (85%+ are phono-semantic compounds).'),
  new Array('Featural & RTL', 'Korean Hangul Blocks & RTL Numbers', 'Hangul stacks phonemic jamo into syllable blocks | RTL text keeps LTR digits', 'Hangul consonant shapes mirror vocal tract articulation; Arabic letters have 4 positional forms.', 'Reversing multi-digit numbers when reading Right-to-Left Arabic or Hebrew text.')
);

window.ATLAS_TUPLE_BANKS.L004 = new Array(
  new Array('Coordinates', 'Latitude, Longitude & Time Zones', '1 deg Lat ≈ 111.1 km | 15 deg Lon = 1 hr Time Zone | Deserts at ±30 deg', 'Hadley atmospheric circulation creates equatorial rainforests and subtropical desert belts.', 'Assuming longitude spacing stays 111 km near the poles (scales by cos(lat)).'),
  new Array('Chokepoints', 'Strategic Maritime Straits & Capitals', 'Hormuz (oil) | Malacca (Asia trade) | Suez & Bab el-Mandeb | Panama Canal', 'Narrow sea corridors carry over 80% of global energy and container shipping.', 'Confusing largest cities with capitals (Canberra, Brasília, Ankara, Ottawa).')
);
window.ATLAS_TUPLE_BANKS.H001 = new Array(
  new Array('Opening Principles', 'Center Control, Development & Castling', 'Control e4/d4/e5/d5 | Knights before Bishops | Castle before move 10', 'Rapid minor-piece development and early king safety beat early flank pawn hunting.', 'Moving the same piece twice in the opening or leaving f2/f7 exposed.'),
  new Array('Tactics', 'Forcing Moves: Forks, Pins & Skewers', 'Calculation Order (CCT): 1. Checks -> 2. Captures -> 3. Direct Threats', 'Forks attack two targets at once; absolute pins freeze pieces shielding the King.', 'Moving a piece pinned to your own King (illegal) or missing discovered checks.'),
  new Array('Endgames', 'King Opposition & Stalemate Prevention', 'Direct Opposition: Kings face off with 1 square between (opponent must yield)', 'In pawn endgames, the King becomes an active 4-point attacking piece.', 'Accidentally removing all legal moves without giving check when ahead (stalemate draw).')
);

window.ATLAS_TUPLE_BANKS.H002 = new Array(
  new Array('Scales & Intervals', 'Major/Minor Step Formulas & Semitones', 'Major: W-W-H-W-W-W-H | Natural Minor: W-H-W-W-H-W-W | m3=3, M3=4, P5=7, m7=10, M7=11', 'Every 7-note diatonic scale uses each letter name A through G exactly once.', 'Mixing sharp and flat spellings inside a single diatonic scale.'),
  new Array('Jazz Harmony', '7th/9th Voicings & ii-V-I Turnarounds', 'maj7=[1,3,5,7] | m7=[1,b3,5,b7] | dom7=[1,3,5,b7] | ii7 -> V7 -> Imaj7', 'Dominant V7 tritone (3rd and b7) creates harmonic tension resolving into Imaj7.', 'Playing B-natural in a C7 chord (C7 means C Dominant 7 with Bb; Cmaj7 uses B).')
);

// Auto-hydrate all 16 modules into rich unit-grouped atlasUnits on page load
window.addEventListener('DOMContentLoaded', function () {
  const banks = window.ATLAS_TUPLE_BANKS || {};
  const allMods = new Array().concat(window.ENG_MODULES || new Array(), window.CODE_LANG_MODULES || new Array(), window.HOBBY_MODULES || new Array());

  allMods.forEach(function (mod) {
    const rows = banks[mod.id];
    if (!rows || !rows.length) return;

    const unitMap = {};
    const orderedUnits = new Array();

    rows.forEach(function (r, idx) {
      const uName = r[0];
      if (!unitMap[uName]) {
        unitMap[uName] = {
          unitTitle: uName,
          step: 'UNIT 0' + (orderedUnits.length + 1) + ' // ' + uName.toUpperCase(),
          items: new Array()
        };
        orderedUnits.push(unitMap[uName]);
      }
      unitMap[uName].items.push({
        id: mod.id + '_atlas_' + idx,
        concept: r[1],
        formula: r[2],
        intuition: r[3],
        example: '',
        traps: r[4]
      });
    });

    mod.atlasUnits = orderedUnits;
  });
});
