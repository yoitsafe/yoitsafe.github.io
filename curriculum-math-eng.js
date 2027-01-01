/* ==========================================================================
   ENGINEER 0001 // PENN STATE FULL TEXTBOOK CURRICULUM (ZERO-TO-MASTERY)
   Crash-free DOMContentLoaded loader — zero MutationObservers, zero loops
   ========================================================================== */
window.FULL_TEXTBOOK_CURRICULUM = window.FULL_TEXTBOOK_CURRICULUM || {};

window.FULL_TEXTBOOK_CURRICULUM.E004 = {
  title: 'Linear Algebra (MATH 220) & Calc 3 (MATH 230)',
  desc: 'Penn State MATH 220 (Matrices, Gaussian Elimination, Eigenvalues) and MATH 230 (Calc 1–3 Bridge, Gradients, Multiple Integrals, Vector Theorems) built from zero for Data Annotation.',
  learnLessons: new Array(
    {
      step: '[MATH 220] LECTURE 01 // LINEAR SYSTEMS & GAUSSIAN ELIMINATION',
      title: '[MATH 220] Augmented Matrices, RREF & Solution Types',
      intuition: 'A system of linear equations asks where lines, planes, or hyperplanes intersect. Instead of juggling variables, we pack coefficients into an augmented matrix [A | b] and use three legal row operations (swap rows, scale a row by a nonzero constant, add a multiple of one row to another) to reach Reduced Row Echelon Form (RREF). Every pivot column corresponds to a basic variable; any non-pivot variable column is a free variable.',
      equations: '$$\\text{RREF Rules: Leading entry in each nonzero row is } 1\\text{, each pivot is the only nonzero entry in its column.}$$ \n $$\\text{0 pivots in } b \\text{ column: } \\begin{cases} \\text{Row } [0\\;0\\;\\dots\\;0 \\mid c\\neq 0] \\implies \\text{Inconsistent (0 solutions)} \\\\ \\text{Free variables} = n - \\text{Rank}(A) > 0 \\implies \\infty \\text{ solutions} \\\\ \\text{Rank}(A) = n \\implies \\text{Unique solution} \\end{cases}$$',
      example: 'Solve: $x + 2y + z = 5$ and $2x + 5y + 3z = 13$.\nStep 1: Write augmented matrix $\\begin{bmatrix} 1 & 2 & 1 & 5 \\\\ 2 & 5 & 3 & 13 \\end{bmatrix}$.\nStep 2: Eliminate below pivot 1 ($R_2 \\leftarrow R_2 - 2R_1$): $\\begin{bmatrix} 1 & 2 & 1 & 5 \\\\ 0 & 1 & 1 & 3 \\end{bmatrix}$.\nStep 3: Eliminate above pivot 2 ($R_1 \\leftarrow R_1 - 2R_2$): $\\begin{bmatrix} 1 & 0 & -1 & -1 \\\\ 0 & 1 & 1 & 3 \\end{bmatrix}$.\nStep 4: Columns 1 & 2 have pivots ($x, y$ basic); Column 3 has no pivot ($z = t$ free). Solution: $x = -1 + t,\\; y = 3 - t,\\; z = t$.',
      traps: '• Data Annotation Trap: Multiplying a row by $0$ is illegal (destroys information).\n• Sign Trap: Forgetting to apply row operations to the right-hand augmented constant column $b$.\n• Rank Trap: Confusing number of nonzero rows in unreduced echelon form with RREF pivots.'
    },
    {
      step: '[MATH 220] LECTURE 02 // MATRIX ALGEBRA, INVERSES & DETERMINANTS',
      title: '[MATH 220] Matrix Multiplication, $A^{-1}$ & Geometric Scaling',
      intuition: 'Matrix multiplication $AB$ applies transformation $B$ first, then $A$—so order matters ($AB \\neq BA$ in general). A square matrix $A$ is invertible if and only if $\\det(A) \\neq 0$, meaning it never squashes 2D area or 3D volume down to zero. The determinant $\\det(A)$ measures exact signed volume scaling.',
      equations: '$$(AB)_{ij} = \\sum_{k} A_{ik} B_{kj} \\quad | \\quad (AB)^{-1} = B^{-1}A^{-1} \\quad | \\quad (AB)^T = B^T A^T$$ \n $$A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\implies \\det(A) = ad - bc, \\quad A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$$',
      example: 'Find $A^{-1}$ for $A = \\begin{bmatrix} 4 & 7 \\\\ 2 & 6 \\end{bmatrix}$ and solve $A\\mathbf{x} = \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}$.\nStep 1: Compute $\\det(A) = (4)(6) - (7)(2) = 24 - 14 = 10 \\neq 0$ (invertible).\nStep 2: Swap diagonal entries ($4 \\leftrightarrow 6$) and negate off-diagonals ($-7, -2$): $A^{-1} = \\frac{1}{10}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$.\nStep 3: Multiply $\\mathbf{x} = A^{-1}\\mathbf{b} = \\frac{1}{10}\\begin{bmatrix} 6(1) - 7(3) \\\\ -2(1) + 4(3) \\end{bmatrix} = \\frac{1}{10}\\begin{bmatrix} -15 \\\\ 10 \\end{bmatrix} = \\begin{bmatrix} -1.5 \\\\ 1.0 \\end{bmatrix}$.',
      traps: '• Reversal Trap: $(AB)^{-1} = B^{-1}A^{-1}$, NOT $A^{-1}B^{-1}$ (socks-and-shoes rule).\n• Determinant Scaling Trap: For an $n \\times n$ matrix, $\\det(cA) = c^n \\det(A)$, NOT $c\\det(A)$.'
    },
    {
      step: '[MATH 220] LECTURE 03 // SUBSPACES, BASIS & RANK-NULLITY THEOREM',
      title: '[MATH 220] Column Space, Null Space & Dimension Counting',
      intuition: 'For any $m \\times n$ matrix $A$, the Column Space $\\text{Col}(A)$ is the span of its columns (all reachable outputs $A\\mathbf{x}$), while the Null Space $\\text{Nul}(A)$ is the set of all input vectors $\\mathbf{x}$ crushed to $\\mathbf{0}$ ($A\\mathbf{x} = \\mathbf{0}$). The Rank-Nullity Theorem guarantees that input dimensions are conserved: every input dimension either survives into the output (Rank) or collapses into the null space (Nullity).',
      equations: '$$\\text{Rank}(A) = \\dim(\\text{Col } A) = \\text{number of pivot columns}$$ \n $$\\text{Nullity}(A) = \\dim(\\text{Nul } A) = \\text{number of free variable columns}$$ \n $$\\text{Rank}(A) + \\text{Nullity}(A) = n \\quad (\\text{total columns of } A)$$',
      example: 'Let $A$ be a $3 \\times 5$ matrix with RREF having 3 pivot columns.\nStep 1: $\\text{Rank}(A) = 3$ (pivot columns).\nStep 2: By Rank-Nullity, $\\text{Nullity}(A) = n - \\text{Rank}(A) = 5 - 3 = 2$.\nStep 3: Basis for $\\text{Col}(A)$ consists of the 3 pivot columns from the ORIGINAL matrix $A$ (not the RREF matrix!). Basis for $\\text{Nul}(A)$ consists of the 2 parametric vectors from solving $A\\mathbf{x} = \\mathbf{0}$.',
      traps: '• #1 Linear Algebra Exam Trap: Never pull basis vectors for $\\text{Col}(A)$ from the RREF matrix—row operations change the column space! Always take the corresponding pivot columns from the ORIGINAL matrix $A$.'
    },
    {
      step: '[MATH 220] LECTURE 04 // EIGENVALUES, EIGENVECTORS & DIAGONALIZATION',
      title: '[MATH 220] Characteristic Polynomial $\\det(A - \\lambda I) = 0$ & Spectral Form',
      intuition: 'When matrix $A$ acts on space, almost every vector gets knocked off its original line. Eigenvectors $\\mathbf{v} \\neq \\mathbf{0}$ are the special invariant axes that only stretch or flip by factor $\\lambda$: $A\\mathbf{v} = \\lambda\\mathbf{v}$. Rewriting $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ shows we need a nontrivial null space, which forces $\\det(A - \\lambda I) = 0$.',
      equations: '$$A\\mathbf{v} = \\lambda\\mathbf{v} \\iff \\det(A - \\lambda I) = 0$$ \n $$\\text{Trace}(A) = \\sum_{i=1}^n a_{ii} = \\sum_{i=1}^n \\lambda_i, \\qquad \\det(A) = \\prod_{i=1}^n \\lambda_i$$ \n $$\\text{Diagonalization: } A = P D P^{-1} \\quad (P = [\\mathbf{v}_1\\;\\dots\\;\\mathbf{v}_n],\\; D = \\text{diag}(\\lambda_1,\\dots,\\lambda_n))$$',
      example: 'Find eigenvalues and eigenvectors of $A = \\begin{bmatrix} 3 & 1 \\\\ 2 & 2 \\end{bmatrix}$.\nStep 1: $\\det(A - \\lambda I) = (3 - \\lambda)(2 - \\lambda) - (1)(2) = \\lambda^2 - 5\\lambda + 4 = (\\lambda - 4)(\\lambda - 1) = 0 \\implies \\lambda_1 = 4, \\lambda_2 = 1$. (Check: $4+1 = 5 = \\text{tr}(A)$ and $4\\cdot 1 = 4 = \\det(A)$).\nStep 2: For $\\lambda_1 = 4$: $(A - 4I)\\mathbf{v} = \\begin{bmatrix} -1 & 1 \\\\ 2 & -2 \\end{bmatrix}\\begin{bmatrix} v_1 \\\\ v_2 \\end{bmatrix} = \\mathbf{0} \\implies v_1 = v_2 \\implies \\mathbf{v}_1 = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$.\nStep 3: For $\\lambda_2 = 1$: $(A - I)\\mathbf{v} = \\begin{bmatrix} 2 & 1 \\\\ 2 & 1 \\end{bmatrix}\\begin{bmatrix} v_1 \\\\ v_2 \\end{bmatrix} = \\mathbf{0} \\implies 2v_1 + v_2 = 0 \\implies \\mathbf{v}_2 = \\begin{bmatrix} 1 \\\\ -2 \\end{bmatrix}$.',
      traps: '• Zero Vector Trap: $\\mathbf{v} = \\mathbf{0}$ is NEVER an eigenvector (though $\\lambda = 0$ CAN be an eigenvalue when $A$ is singular).\n• Diagonalizability Trap: Having repeated eigenvalues does not automatically fail diagonalization—it fails only if geometric multiplicity ($\\dim \\text{Nul}(A - \\lambda I)$) is less than algebraic multiplicity.'
    },
    {
      step: '[MATH 230] LECTURE 05 // CALC 1 & 2 REFRESH BRIDGE TO 3D VECTORS',
      title: '[MATH 230] Chain Rule, Integration by Parts, Dot & Cross Products',
      intuition: 'Before tackling multivariable calculus, lock in single-variable differentiation/integration and 3D vector geometry. The dot product $\\mathbf{a} \\cdot \\mathbf{b}$ measures parallel projection (returns a scalar; $0$ means perpendicular). The cross product $\\mathbf{a} \\times \\mathbf{b}$ produces a vector perpendicular to both inputs whose length equals the parallelogram area.',
      equations: '$$\\frac{d}{dx}[f(g(x))] = f\'(g(x))g\'(x) \\quad | \\quad \\int u\\,dv = uv - \\int v\\,du$$ \n $$\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 = \\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\cos\\theta$$ \n $$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}, \\qquad \\text{Plane: } n_1(x-x_0) + n_2(y-y_0) + n_3(z-z_0) = 0$$',
      example: 'Find the equation of the plane passing through $P(1,0,2)$, $Q(2,1,0)$, and $R(0,3,1)$.\nStep 1: Build two in-plane vectors from $P$: $\\mathbf{u} = \\overrightarrow{PQ} = \\langle 1, 1, -2 \\rangle$ and $\\mathbf{v} = \\overrightarrow{PR} = \\langle -1, 3, -1 \\rangle$.\nStep 2: Take cross product for normal vector $\\mathbf{n} = \\mathbf{u} \\times \\mathbf{v} = \\langle (1)(-1) - (-2)(3),\\; -[(1)(-1) - (-2)(-1)],\\; (1)(3) - (1)(-1) \\rangle = \\langle 5, 3, 4 \\rangle$.\nStep 3: Plug $P(1,0,2)$ into plane formula: $5(x - 1) + 3(y - 0) + 4(z - 2) = 0 \\implies 5x + 3y + 4z = 13$.',
      traps: '• Cross-Product Sign Trap: The middle $\\hat{\\mathbf{j}}$ cofactor ALWAYS carries a minus sign: $-(a_1b_3 - a_3b_1)$.\n• Derivative Trap: Forgetting the inner derivative when differentiating $\\ln(g(x)) \\to g\'(x)/g(x)$ or $e^{g(x)} \\to g\'(x)e^{g(x)}$.'
    },
    {
      step: '[MATH 230] LECTURE 06 // PARTIAL DERIVATIVES, GRADIENTS & LAGRANGE MULTIPLIERS',
      title: '[MATH 230] Multivariable Chain Rule, Steepest Ascent & Constrained Extrema',
      intuition: 'A partial derivative $\\partial f / \\partial x$ slices a 3D surface along the $x$-axis while freezing $y$ and $z$ as constants. Bundling all partials into the gradient vector $\\nabla f = \\langle f_x, f_y, f_z \\rangle$ gives the exact direction of steepest climb. To maximize or minimize $f(x,y,z)$ subject to constraint $g(x,y,z) = c$, the level surfaces must kiss tangentially, meaning their normal vectors are parallel: $\\nabla f = \\lambda \\nabla g$.',
      equations: '$$\\nabla f = \\left\\langle \\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}, \\frac{\\partial f}{\\partial z} \\right\\rangle, \\qquad D_{\\hat{\\mathbf{u}}}f = \\nabla f \\cdot \\hat{\\mathbf{u}} \\quad (\\|\\hat{\\mathbf{u}}\\| = 1)$$ \n $$\\text{Lagrange Multipliers: } \\nabla f(x,y,z) = \\lambda \\nabla g(x,y,z) \\quad \\text{and} \\quad g(x,y,z) = c$$',
      example: 'Find the directional derivative of $f(x,y) = x^2 y + e^y$ at $(2, 0)$ in the direction of $\\mathbf{v} = \\langle 3, 4 \\rangle$.\nStep 1: Compute gradient: $\\nabla f = \\langle 2xy,\\; x^2 + e^y \\rangle$. At $(2,0)$, $\\nabla f(2,0) = \\langle 0,\\; 4 + 1 \\rangle = \\langle 0, 5 \\rangle$.\nStep 2: Normalize $\\mathbf{v}$ into a unit vector: $\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = 5 \\implies \\hat{\\mathbf{u}} = \\langle 3/5, 4/5 \\rangle$.\nStep 3: Dot product: $D_{\\hat{\\mathbf{u}}}f = \\langle 0, 5 \\rangle \\cdot \\langle 3/5, 4/5 \\rangle = 0 + 4 = 4$.',
      traps: '• #1 Calc 3 Mistake: Taking $\\nabla f \\cdot \\mathbf{v}$ without dividing $\\mathbf{v}$ by $\\|\\mathbf{v}\\|$ first! Directional derivatives require a UNIT vector $\\hat{\\mathbf{u}}$.'
    },
    {
      step: '[MATH 230] LECTURE 07 // MULTIPLE INTEGRALS & CURVILINEAR JACOBIANS',
      title: '[MATH 230] Polar, Cylindrical & Spherical Volume Integration',
      intuition: 'Double and triple integrals sum tiny area or volume bricks across a region. When integrating over circles, cylinders, or spheres, Cartesian bounds get messy with square roots. Switching to cylindrical $(r, \\theta, z)$ or spherical $(\\rho, \\phi, \\theta)$ coordinates turns curved regions into clean constant-bound boxes—as long as you include the Jacobian stretching factor.',
      equations: '$$\\text{Polar / Cylindrical: } x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; dA = r\\,dr\\,d\\theta,\\; dV = r\\,dr\\,d\\theta\\,dz$$ \n $$\\text{Spherical: } x = \\rho\\sin\\phi\\cos\\theta,\\; y = \\rho\\sin\\phi\\sin\\theta,\\; z = \\rho\\cos\\phi,\\; dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$$',
      example: 'Compute the volume of a sphere of radius $R$ using spherical coordinates.\nStep 1: Set bounds: $0 \\le \\rho \\le R$, $0 \\le \\phi \\le \\pi$ (north pole to south pole), $0 \\le \\theta \\le 2\\pi$.\nStep 2: Write triple integral with Jacobian: $V = \\int_0^{2\\pi} \\int_0^{\\pi} \\int_0^R \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$.\nStep 3: Separate independent bounds: $\\left(\\int_0^{2\\pi} d\\theta\\right) \\left(\\int_0^{\\pi} \\sin\\phi\\,d\\phi\\right) \\left(\\int_0^R \\rho^2\\,d\\rho\\right) = (2\\pi)(2)\\left(\\frac{R^3}{3}\\right) = \\frac{4}{3}\\pi R^3$.',
      traps: '• Polar Angle Trap: In spherical coordinates, polar angle $\\phi$ runs from $0$ (top $+z$) to $\\pi$ (bottom $-z$), NOT $2\\pi$! Running $\\phi$ to $2\\pi$ gives zero because $\\int_0^{2\\pi} \\sin\\phi\\,d\\phi = 0$.\n• Forgotten Jacobian Trap: Dropping $r$ or $\\rho^2\\sin\\phi$ when changing variables.'
    },
    {
      step: '[MATH 230] LECTURE 08 // LINE INTEGRALS, GREEN\'S, STOKES\' & DIVERGENCE THEOREMS',
      title: '[MATH 230] Conservative Fields, Curl Circulation & Surface Flux',
      intuition: 'The Fundamental Theorem of Calculus says $\\int_a^b f\'(x)\\,dx = f(b) - f(a)$. Vector calculus generalizes this boundary idea to higher dimensions: the Fundamental Theorem of Line Integrals evaluates potential $\\phi$ at endpoints; Green\'s and Stokes\' Theorems equate boundary circulation to interior curl; and the Divergence Theorem equates closed-surface outward flux to interior volume divergence.',
      equations: '$$\\text{Conservative Field: } \\nabla \\times \\mathbf{F} = \\mathbf{0} \\implies \\mathbf{F} = \\nabla\\phi, \\quad \\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\phi(B) - \\phi(A)$$ \n $$\\text{Stokes\' Theorem: } \\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F})\\cdot \\mathbf{n}\\,dS$$ \n $$\\text{Divergence Theorem: } \\iint_{\\partial E} \\mathbf{F}\\cdot \\mathbf{n}\\,dS = \\iiint_E (\\nabla \\cdot \\mathbf{F})\\,dV$$',
      example: 'Find the outward flux of $\\mathbf{F} = \\langle x^3 + y^2,\\; y^3 - z^2,\\; z^3 + x^2 \\rangle$ across the unit sphere $x^2 + y^2 + z^2 = 1$.\nStep 1: Direct surface integration is brutal, so apply the Divergence Theorem.\nStep 2: Compute $\\nabla \\cdot \\mathbf{F} = \\frac{\\partial}{\\partial x}(x^3+y^2) + \\frac{\\partial}{\\partial y}(y^3-z^2) + \\frac{\\partial}{\\partial z}(z^3+x^2) = 3x^2 + 3y^2 + 3z^2 = 3\\rho^2$.\nStep 3: Integrate over unit ball in spherical coords: $\\iiint_E 3\\rho^2\\,dV = \\int_0^{2\\pi}\\int_0^{\\pi}\\int_0^1 (3\\rho^2)(\\rho^2\\sin\\phi)\\,d\\rho\\,d\\phi\\,d\\theta = (2\\pi)(2)\\left[\\frac{3\\rho^5}{5}\\right]_0^1 = \\frac{12\\pi}{5}$.',
      traps: '• Open Surface Trap: The Divergence Theorem ONLY works on CLOSED surfaces enclosing a 3D volume (if a top or bottom cap is missing, you must add the cap and subtract its flux afterward).'
    }
  ),
  explore: new Array(
    '$$\\text{[MATH 220] } \\text{Rank}(A) + \\text{Nullity}(A) = n \\quad | \\quad \\det(A - \\lambda I) = 0 \\quad | \\quad \\text{tr}(A) = \\sum \\lambda_i, \\; \\det(A) = \\prod \\lambda_i$$',
    '$$\\text{[MATH 230] } D_{\\hat{\\mathbf{u}}}f = \\nabla f \\cdot \\hat{\\mathbf{u}} \\quad | \\quad \\text{Lagrange: } \\nabla f = \\lambda \\nabla g, \\; g(x,y,z) = c$$',
    '$$\\text{[MATH 230] } dV_{\\text{cyl}} = r\\,dr\\,d\\theta\\,dz \\quad | \\quad dV_{\\text{sph}} = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$$',
    '$$\\text{[MATH 230] } \\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\mathbf{n}\\,dS \\quad | \\quad \\iint_{\\partial E} \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV$$'
  ),
  scenarios: new Array(
    {
      prompt: 'DATA ANNOTATION // SPOT THE FLAW [MATH 220]: An AI response solves for a basis of Col(A) by row-reducing A to RREF R, identifying pivot columns 1 and 3, and outputting columns 1 and 3 of R as the basis for Col(A). What is the error?',
      opts: new Array(
        'Row operations alter the column space; basis vectors must be taken from columns 1 and 3 of the ORIGINAL matrix A, not R.',
        'Pivot columns give a basis for Nul(A), not Col(A).',
        'There is no error; RREF preserves both row space and column space identically.'
      ),
      ans: 0,
      exp: 'Elementary row operations preserve the Row Space and Null Space, NOT the Column Space. Always extract pivot columns from the original matrix A.'
    },
    {
      prompt: 'DATA ANNOTATION // SPOT THE FLAW [MATH 230]: To find the directional derivative of f(x,y) = 3x^2 - y at (1,2) in the direction v = <3, 4>, a model computes grad(f)(1,2) = <6, -1> and outputs <6, -1> · <3, 4> = 14. Identify the exact mistake:',
      opts: new Array(
        'The direction vector v = <3, 4> has magnitude 5 and was not normalized to unit vector u = <3/5, 4/5> (true answer is 14/5 = 2.8).',
        'The partial derivative df/dx at (1,2) should be 3 instead of 6.',
        'Directional derivatives use the cross product instead of the dot product.'
      ),
      ans: 0,
      exp: 'Directional derivative requires unit direction u = v / ||v|| = <3/5, 4/5>, giving D_u f = 14 / 5 = 2.8.'
    },
    {
      prompt: '[MATH 220] RANK-NULLITY: Let A be a 4 x 7 matrix whose null space has dimension 3. What is the dimension of the column space of A?',
      opts: new Array('Rank(A) = 4', 'Rank(A) = 3', 'Rank(A) = 1'),
      ans: 0,
      exp: 'By Rank-Nullity, Rank(A) + Nullity(A) = n -> Rank(A) + 3 = 7 -> Rank(A) = 4.'
    },
    {
      prompt: '[MATH 230] SPHERICAL JACOBIAN: Evaluate the triple integral of f(rho, phi, theta) = 1 over the upper hemisphere x^2 + y^2 + z^2 <= 4, z >= 0:',
      opts: new Array('16*pi / 3', '32*pi / 3', '8*pi / 3'),
      ans: 0,
      exp: 'Upper hemisphere has 0 <= rho <= 2, 0 <= phi <= pi/2, 0 <= theta <= 2*pi: (2*pi) * [-cos(phi)]_0^(pi/2) * [rho^3/3]_0^2 = (2*pi)(1)(8/3) = 16*pi / 3.'
    }
  )
};
window.FULL_TEXTBOOK_CURRICULUM.E007 = {
  id: 'E007',
  track: 'eng',
  domain: 'Math & 3D Vectors',
  title: 'Discrete Math, Logic & Probability (From Zero)',
  desc: 'Propositional logic, truth tables, sets, combinatorics, Bayes Theorem, and statistical distributions built from scratch for Data Annotation.',
  simConfig: { type: 'fe_summary', controls: new Array() },
  learnLessons: new Array(
    {
      step: '[DISCRETE] LECTURE 01 // PROPOSITIONAL LOGIC & TRUTH TABLES',
      title: 'Implications, Contrapositives & De Morgan Laws',
      intuition: 'A proposition is a statement that is strictly True (T) or False (F). Conditional implication "If P, then Q" ($P \\to Q$) is ONLY false when a true hypothesis ($P=T$) leads to a false conclusion ($Q=F$). Its contrapositive ($\\neg Q \\to \\neg P$) is ALWAYS logically equivalent to the original statement, whereas the converse ($Q \\to P$) is NOT.',
      equations: '$$P \\to Q \\equiv \\neg P \\lor Q \\equiv \\neg Q \\to \\neg P \\quad (\\text{Contrapositive})$$ \n $$\\neg(P \\land Q) \\equiv \\neg P \\lor \\neg Q, \\qquad \\neg(P \\lor Q) \\equiv \\neg P \\land \\neg Q \\quad (\\text{De Morgan})$$',
      example: 'Verify whether "If $x > 4$, then $x^2 > 16$" has the same truth value as its converse.\nStep 1: Original ($P \\to Q$): If $x > 4$, then $x^2 > 16$ (Always True).\nStep 2: Converse ($Q \\to P$): "If $x^2 > 16$, then $x > 4$." Test $x = -5$: $(-5)^2 = 25 > 16$ ($Q=T$), but $-5 \\not> 4$ ($P=F$). Converse is FALSE.\nStep 3: Contrapositive ($\\neg Q \\to \\neg P$): "If $x^2 \\le 16$, then $x \\le 4$" (Always True).',
      traps: '• #1 Data Annotation Logic Flaw: AI models frequently confuse the converse ($Q \\to P$) or inverse ($\\neg P \\to \\neg Q$) with the valid contrapositive ($\\neg Q \\to \\neg P$).'
    },
    {
      step: '[DISCRETE] LECTURE 02 // COUNTING, PERMUTATIONS & COMBINATIONS',
      title: 'When Order Matters vs. When Order Does Not Matter',
      intuition: 'To count outcomes without listing them all, ask one question: does rearranging the chosen items create a different outcome? If order matters (passwords, rankings), use Permutations $P(n,r)$. If order does not matter (committees, card hands), divide out the $r!$ duplicate arrangements to get Combinations $\\binom{n}{r}$.',
      equations: '$$P(n, r) = \\frac{n!}{(n - r)!} \\quad (\\text{Order matters}), \\qquad \\binom{n}{r} = \\frac{n!}{r!(n - r)!} \\quad (\\text{Order ignored})$$ \n $$\\text{Inclusion-Exclusion: } |A \\cup B| = |A| + |B| - |A \\cap B|$$',
      example: 'From 10 engineers, how many ways can we choose a 3-person review committee vs. President, VP, and Treasurer?\nStep 1: Committee (order ignored): $\\binom{10}{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = \\frac{720}{6} = 120$ ways.\nStep 2: Officer roles (order matters): $P(10, 3) = 10 \\times 9 \\times 8 = 720$ ways.',
      traps: '• Double-Counting Trap: When counting elements in $A$ or $B$, always subtract the overlap $|A \\cap B|$ so shared elements are not counted twice.'
    },
    {
      step: '[PROBABILITY] LECTURE 03 // CONDITIONAL PROBABILITY & BAYES THEOREM',
      title: 'Updating Probabilities With New Evidence (From Zero)',
      intuition: 'Probability measures likelihood between $0$ and $1$. Conditional probability $P(A \\mid B)$ shrinks the sample space to only cases where $B$ already happened. Bayes Theorem flips conditional direction—letting you compute the probability of a hidden cause given an observed test result.',
      equations: '$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$ \n $$\\text{Bayes Theorem: } P(A \\mid B) = \\frac{P(B \\mid A)P(A)}{P(B \\mid A)P(A) + P(B \\mid \\neg A)P(\\neg A)}$$',
      example: 'A sensor defect occurs in $1\\%$ of parts ($P(D)=0.01$). A test catches $95\\%$ of defects ($P(+\\mid D)=0.95$) but has a $5\\%$ false-positive rate on good parts ($P(+\\mid \\neg D)=0.05$). If a part tests positive, what is $P(D \\mid +)$?\nStep 1: True positives: $0.95 \\times 0.01 = 0.0095$.\nStep 2: False positives: $0.05 \\times 0.99 = 0.0495$.\nStep 3: $P(D \\mid +) = \\frac{0.0095}{0.0095 + 0.0495} = \\frac{0.0095}{0.0590} \\approx 16.1\\%$.',
      traps: '• Base-Rate Fallacy: Confusing $P(+ \\mid D) = 95\\%$ with $P(D \\mid +) = 16.1\\%$. When a condition is rare, false positives outnumber true positives.'
    },
    {
      step: '[STATISTICS] LECTURE 04 // EXPECTED VALUE, VARIANCE & DISTRIBUTIONS',
      title: 'Mean, Spread, Binomial Trials & Normal Z-Scores (From Zero)',
      intuition: 'Expected value $E[X]$ is the long-run weighted average of a random variable. Variance $\\text{Var}(X)$ measures average squared spread around the mean, and standard deviation $\\sigma = \\sqrt{\\text{Var}(X)}$ puts spread back in original units. For Normal bell curves, the $Z$-score counts how many standard deviations a value sits from the mean.',
      equations: '$$\\mu = E[X] = \\sum x_i P(X = x_i), \\qquad \\sigma^2 = \\text{Var}(X) = E[X^2] - (E[X])^2$$ \n $$\\text{Binomial: } P(X = k) = \\binom{n}{k}p^k(1-p)^{n-k}, \\; \\mu = np, \\; \\sigma = \\sqrt{np(1-p)}$$ \n $$\\text{Normal Z-Score: } Z = \\frac{X - \\mu}{\\sigma} \\quad (68\\% \\text{ within } \\pm 1\\sigma,\\; 95\\% \\text{ within } \\pm 2\\sigma)$$',
      example: 'A fair die pays $\\$6$ if you roll a $6$, and $\\$0$ otherwise. Find $E[X]$ and $\\text{Var}(X)$.\nStep 1: $E[X] = 6(1/6) + 0(5/6) = \\$1.00$.\nStep 2: $E[X^2] = 6^2(1/6) + 0^2(5/6) = 36/6 = 6$.\nStep 3: $\\text{Var}(X) = E[X^2] - (E[X])^2 = 6 - 1^2 = 5 \\implies \\sigma = \\sqrt{5} \\approx \\$2.24$.',
      traps: '• Variance Trap: $\\text{Var}(aX + b) = a^2\\text{Var}(X)$—adding constant $b$ shifts the mean but NEVER changes variance, and scaling by $a$ multiplies variance by $a^2$.'
    }
  ),
  explore: new Array(
    '$$\\text{Logic: } P \\to Q \\equiv \\neg Q \\to \\neg P \\quad | \\quad \\neg(P \\land Q) \\equiv \\neg P \\lor \\neg Q$$',
    '$$\\text{Counting: } P(n,r) = \\frac{n!}{(n-r)!} \\quad | \\quad \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$',
    '$$\\text{Bayes: } P(A\\mid B) = \\frac{P(B\\mid A)P(A)}{P(B)} \\quad | \\quad \\text{Var}(X) = E[X^2] - (E[X])^2$$'
  ),
  scenarios: new Array(
    {
      prompt: 'DATA ANNOTATION // LOGIC FLAW: An AI claims: "Statement: All squares are rectangles. Therefore, the inverse (If a shape is not a square, it is not a rectangle) is logically equivalent." Why is this wrong?',
      opts: new Array(
        'The inverse is equivalent to the converse, NOT the original statement; only the contrapositive (not a rectangle -> not a square) is equivalent.',
        'The contrapositive is false for geometric shapes.',
        'There is no flaw; inverse and original always share truth values.'
      ),
      ans: 0,
      exp: 'P -> Q is equivalent ONLY to its contrapositive (~Q -> ~P). A non-square can still be a rectangle.'
    },
    {
      prompt: 'PROBABILITY // BAYES THEOREM: 2% of emails are spam. A filter flags 90% of spam and falsely flags 10% of valid emails. If an email is flagged, what is P(Spam | Flagged)?',
      opts: new Array('15.5% (0.018 / 0.116)', '90.0%', '18.0%'),
      ans: 0,
      exp: 'P(Spam & Flag) = 0.02 * 0.90 = 0.018. P(Valid & Flag) = 0.98 * 0.10 = 0.098. Total = 0.116 -> 0.018 / 0.116 = 15.5%.'
    },
    {
      prompt: 'STATISTICS // VARIANCE: Random variable X has mean 10 and variance 4. What are the mean and variance of Y = 3X + 5?',
      opts: new Array('Mean = 35, Variance = 36', 'Mean = 35, Variance = 17', 'Mean = 30, Variance = 12'),
      ans: 0,
      exp: 'E[3X + 5] = 3(10) + 5 = 35. Var(3X + 5) = 3^2 * Var(X) = 9 * 4 = 36.'
    }
  )
};
