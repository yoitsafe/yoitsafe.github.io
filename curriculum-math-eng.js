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

window.FULL_TEXTBOOK_CURRICULUM.E001 = {
  title: 'Machine Dynamics & Mechanisms (EMCH 212 → ME 360)',
  desc: 'Picks up directly from EMCH 212 rigid-body kinematics into ME 360 planar linkage synthesis, vector loops, instant centers, planetary gears, dynamic balancing & flywheels.',
  learnLessons: new Array(
    {
      step: '[EMCH 212 BRIDGE] LECTURE 01 // PLANAR RIGID-BODY KINEMATICS HANDOFF',
      title: 'Relative Velocity & Acceleration Equations From EMCH 212',
      intuition: 'EMCH 212 ends with general planar motion: any rigid link simultaneously translates and rotates. To find the velocity or acceleration of point B on a link when you know point A, pin point A mentally and let B swing in a circle of radius r_{B/A} around A. Tangential velocity is perpendicular to the link; normal acceleration points radially inward toward the pivot.',
      equations: '$$\\mathbf{v}_B = \\mathbf{v}_A + \\boldsymbol{\\omega} \\times \\mathbf{r}_{B/A} \\quad (|\\mathbf{v}_{B/A}| = \\omega r_{B/A} \\perp AB)$$ \n $$\\mathbf{a}_B = \\mathbf{a}_A + \\boldsymbol{\\alpha} \\times \\mathbf{r}_{B/A} - \\omega^2 \\mathbf{r}_{B/A}$$',
      example: 'Crank AB (length $r = 0.2\\text{ m}$) rotates CCW at $\\omega = 10\\text{ rad/s}$ with angular deceleration $\\alpha = -20\\text{ rad/s}^2$ at $\\theta = 0^\\circ$ (horizontal right). Find $\\mathbf{v}_B$ and $\\mathbf{a}_B$.\nStep 1: $\\mathbf{r}_{B/A} = 0.2\\hat{\\mathbf{i}}\\text{ m}$, $\\boldsymbol{\\omega} = 10\\hat{\\mathbf{k}}\\text{ rad/s}$, $\\boldsymbol{\\alpha} = -20\\hat{\\mathbf{k}}\\text{ rad/s}^2$.\nStep 2: $\\mathbf{v}_B = (10\\hat{\\mathbf{k}}) \\times (0.2\\hat{\\mathbf{i}}) = +2.0\\hat{\\mathbf{j}}\\text{ m/s}$ (straight up).\nStep 3: $\\mathbf{a}_B = (-20\\hat{\\mathbf{k}}) \\times (0.2\\hat{\\mathbf{i}}) - (10)^2(0.2\\hat{\\mathbf{i}}) = -20.0\\hat{\\mathbf{i}} - 4.0\\hat{\\mathbf{j}}\\text{ m/s}^2$.',
      traps: '• Sign Trap: In 2D planar problems, $-\\omega^2 \\mathbf{r}_{B/A}$ ALWAYS points from B back toward A regardless of whether $\\omega$ is CW or CCW.'
    },
    {
      step: '[ME 360] LECTURE 02 // TOPOLOGY, KUTZBACH DOF & GRASHOF MOBILITY',
      title: 'Degrees of Freedom & Full-Rotation Crank Criteria',
      intuition: 'Every unconstrained rigid body in a 2D plane has 3 Degrees of Freedom ($x, y, \\theta$). Adding a full pin or slider joint removes 2 DOF; adding a rolling-sliding cam half-joint removes 1 DOF. Once a four-bar linkage ($M=1$) is built, Grashof criterion tells us whether the input crank can spin a full $360^\\circ$ without binding.',
      equations: '$$M = 3(L - 1) - 2J_1 - J_2 \\quad (\\text{Kutzbach Criterion})$$ \n $$\\text{Grashof Condition: } s + l \\le p + q \\quad (s = \\text{shortest},\\; l = \\text{longest})$$',
      example: 'A planar mechanism has $L = 6$ links, $J_1 = 7$ pin joints, and $J_2 = 1$ cam half-joint. Find $M$.\nStep 1: Unconstrained DOF of 5 moving links: $3(6 - 1) = 15$.\nStep 2: Subtract full-joint constraints: $2(7) = 14$. Subtract half-joint: $1(1) = 1$.\nStep 3: $M = 15 - 14 - 1 = 0\\text{ DOF}$ (locked statically determinate truss, not a movable mechanism!).',
      traps: '• Ground Counting Trap: Always include the stationary ground frame in $L$ (ground counts as 1 link!).\n• Coincident Pin Trap: Three links pinned together at one joint count as $J_1 = 2$ joints, not 1.'
    },
    {
      step: '[ME 360] LECTURE 03 // ANALYTICAL VECTOR-LOOP & INSTANT CENTERS',
      title: 'Freudenstein Loop Closure & Kennedy Theorem of Three Centers',
      intuition: 'Instead of drawing graphical velocity polygons by hand, ME 360 represents each link as a complex vector $R_k e^{j\\theta_k}$. Because a four-bar forms a closed polygon, the vectors sum to zero. Differentiating with respect to time immediately yields angular velocities $\\omega_3, \\omega_4$. Alternatively, Kennedy Theorem finds instantaneous zero-velocity pivots in seconds.',
      equations: '$$\\mathbf{R}_2 + \\mathbf{R}_3 - \\mathbf{R}_4 - \\mathbf{R}_1 = \\mathbf{0} \\implies \\begin{cases} r_2\\cos\\theta_2 + r_3\\cos\\theta_3 - r_4\\cos\\theta_4 - r_1 = 0 \\\\ r_2\\sin\\theta_2 + r_3\\sin\\theta_3 - r_4\\sin\\theta_4 = 0 \\end{cases}$$ \n $$\\text{Total Instant Centers: } N = \\frac{n(n - 1)}{2} \\quad (\\text{3 collinear ICs per triad})$$',
      example: 'How many total instantaneous centers exist in a 6-link mechanism, and how is $I_{13}$ located on a four-bar?\nStep 1: $N = 6(6 - 1)/2 = 15$ instant centers.\nStep 2: On a four-bar (links 1=ground, 2=crank, 3=coupler, 4=rocker), permanent pins give $I_{12}, I_{23}, I_{34}, I_{14}$.\nStep 3: By Kennedy Theorem, $I_{13}$ lies at the intersection of line $(I_{12}I_{23})$ and line $(I_{14}I_{34})$.',
      traps: '• Sliding Contact Trap: For a slider moving on a flat ground plane, the instant center $I_{14}$ sits at infinity perpendicular to the sliding track.'
    },
    {
      step: '[ME 360] LECTURE 04 // SPUR, HELICAL & PLANETARY GEAR TRAINS',
      title: 'Involute Gear Geometry, Train Value & Epicyclic Carriers',
      intuition: 'Gears transmit power at constant angular velocity ratio via involute tooth profiles. In an ordinary gear train with fixed shafts, speed ratio depends strictly on tooth counts. In a planetary (epicyclic) gear train, the planet carrier arm rotates too—so we analyze relative velocities in the carrier reference frame.',
      equations: '$$\\text{Pitch Diameter: } d = m N = \\frac{N}{P_d}, \\qquad \\text{Center Distance: } C = \\frac{d_1 + d_2}{2}$$ \n $$\\text{Planetary Train Formula: } e = \\frac{\\omega_{\\text{last}} - \\omega_{\\text{arm}}}{\\omega_{\\text{first}} - \\omega_{\\text{arm}}} = (-1)^k \\frac{\\prod N_{\\text{driver}}}{\\prod N_{\\text{driven}}}$$',
      example: 'A planetary gearset has a fixed ring gear ($N_R = 80$ teeth, $\\omega_R = 0$) and a sun gear ($N_S = 20$ teeth) driven at $\\omega_S = +1000\\text{ RPM}$ CCW. Find the carrier arm speed $\\omega_{\\text{arm}}$.\nStep 1: Planet meshes externally with sun ($-$) and internally with ring ($+$): $e = (-20/N_P)(+N_P/80) = -20/80 = -0.25$.\nStep 2: Apply planetary equation: $-0.25 = \\frac{\\omega_R - \\omega_{\\text{arm}}}{\\omega_S - \\omega_{\\text{arm}}} = \\frac{0 - \\omega_{\\text{arm}}}{1000 - \\omega_{\\text{arm}}}$.\nStep 3: $-250 + 0.25\\omega_{\\text{arm}} = -\\omega_{\\text{arm}} \\implies 1.25\\omega_{\\text{arm}} = 250 \\implies \\omega_{\\text{arm}} = +200\\text{ RPM CCW}$.',
      traps: '• Internal Gear Sign Trap: An internal ring gear rotates in the SAME direction as the planet meshing inside it ($+$ sign), whereas two external gears reverse direction ($-$ sign).'
    },
    {
      step: '[ME 360] LECTURE 05 // DYNAMIC FORCE ANALYSIS, BALANCING & FLYWHEELS',
      title: 'D Alembert Inertia Forces, Static/Dynamic Balancing & Flywheel Sizing',
      intuition: 'At high operating speeds, link accelerations create massive shaking forces ($\\mathbf{F} = m\\mathbf{a}_G$) and shaking moments ($\\mathbf{T} = I_G\\boldsymbol{\\alpha}$). Single-plane static balancing aligns the center of mass with the spin axis ($\\sum m_i \\mathbf{r}_i = \\mathbf{0}$), while two-plane dynamic balancing also cancels rocking couples ($\\sum m_i z_i \\mathbf{r}_i = \\mathbf{0}$). Flywheels smooth speed fluctuations by absorbing excess torque energy.',
      equations: '$$\\text{Dynamic Balance: } \\sum m_i \\mathbf{r}_i = \\mathbf{0} \\quad \\text{AND} \\quad \\sum m_i z_i \\mathbf{r}_i = \\mathbf{0}$$ \n $$\\text{Flywheel Energy Fluctuation: } \\Delta KE = \\int_{\\theta_1}^{\\theta_2} (T_{\\text{load}} - T_{\\text{avg}})\\,d\\theta = I \\omega_{\\text{avg}}^2 C_s, \\quad C_s = \\frac{\\omega_{\\max} - \\omega_{\\min}}{\\omega_{\\text{avg}}}$$',
      example: 'An engine fluctuates by $\\Delta KE = 400\\text{ J}$ per cycle at average speed $\\omega_{\\text{avg}} = 50\\text{ rad/s}$. Size a flywheel to keep coefficient of fluctuation $C_s \\le 0.02$.\nStep 1: Rearrange flywheel equation for required mass moment of inertia: $I = \\frac{\\Delta KE}{\\omega_{\\text{avg}}^2 C_s}$.\nStep 2: Substitute values: $I = \\frac{400}{(50)^2 (0.02)} = \\frac{400}{2500 \\times 0.02} = \\frac{400}{50} = 8.0\\text{ kg}\\cdot\\text{m}^2$.',
      traps: '• Two-Plane Balancing Trap: A rotor can have its center of mass directly on the spin axis (statically balanced) and STILL shake violently due to an unbalanced axial moment couple—always check $\\sum m_i z_i \\mathbf{r}_i = \\mathbf{0}$.'
    }
  ),
  explore: new Array(
    '$$\\mathbf{v}_B = \\mathbf{v}_A + \\boldsymbol{\\omega}\\times\\mathbf{r}_{B/A}, \\quad \\mathbf{a}_B = \\mathbf{a}_A + \\boldsymbol{\\alpha}\\times\\mathbf{r}_{B/A} - \\omega^2\\mathbf{r}_{B/A}$$',
    '$$M = 3(L - 1) - 2J_1 - J_2 \\quad | \\quad \\text{Grashof: } s + l \\le p + q \\quad | \\quad N_{IC} = \\frac{n(n-1)}{2}$$',
    '$$\\text{Planetary Gears: } e = \\frac{\\omega_{\\text{last}} - \\omega_{\\text{arm}}}{\\omega_{\\text{first}} - \\omega_{\\text{arm}}} \\quad | \\quad \\Delta KE = I\\omega_{\\text{avg}}^2 C_s$$'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.E002 = {
  title: 'E&M (PHYS 212) & Circuits (EE 211) — 30-Week Sequence',
  desc: 'Full prerequisite progression: Weeks 1–15 PHYS 212 (Electrostatics, Gauss, Potential, Magnetism, Faraday) into Weeks 16–30 EE 211 (KCL/KVL, Thevenin, Op-Amps, Transients, AC Phasors).',
  learnLessons: new Array(
    {
      step: '[PHYS 212 // WKS 1–4] LECTURE 01 // COULOMB LAW, ELECTRIC FIELDS & GAUSS LAW',
      title: '[PHYS 212] Charge, Vector Fields & Enclosed Flux Symmetry',
      intuition: 'Every electric charge creates an invisible force field $\\mathbf{E}$ pointing away from positive charges and toward negative charges. While Coulomb Law sums point-charge vectors, Gauss Law uses symmetry: the total electric flux piercing any closed Gaussian surface depends ONLY on the net charge trapped inside.',
      equations: '$$\\mathbf{F}_e = q\\mathbf{E}, \\quad |\\mathbf{E}| = \\frac{k_e |q|}{r^2} \\quad (k_e = \\frac{1}{4\\pi\\varepsilon_0} = 8.99\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2)$$ \n $$\\text{Gauss Law: } \\Phi_E = \\oint \\mathbf{E}\\cdot d\\mathbf{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}$$',
      example: 'Find the electric field at radius $r = 0.05\\text{ m}$ outside a long straight wire with linear charge density $\\lambda = 4.0\\times 10^{-6}\\text{ C/m}$.\nStep 1: Wrap wire in a coaxial cylinder of radius $r$ and length $L$. Enclosed charge $Q_{\\text{enc}} = \\lambda L$.\nStep 2: By symmetry, $\\mathbf{E}$ is radial through curved wall area $A = 2\\pi r L$: $E(2\\pi r L) = \\frac{\\lambda L}{\\varepsilon_0}$.\nStep 3: Cancel $L$: $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2 k_e \\lambda}{r} = \\frac{2(8.99\\times 10^9)(4.0\\times 10^{-6})}{0.05} = 1.44\\times 10^6\\text{ N/C}$.',
      traps: '• Conductor Interior Trap: In electrostatic equilibrium, $\\mathbf{E} = \\mathbf{0}$ everywhere inside solid conducting metal—all excess charge sits strictly on the outer surface.'
    },
    {
      step: '[PHYS 212 // WKS 5–8] LECTURE 02 // ELECTRIC POTENTIAL, CAPACITANCE & DIELECTRICS',
      title: '[PHYS 212] Voltage as Potential Energy per Charge & Stored Energy',
      intuition: 'Electric potential $V$ (Volts = Joules/Coulomb) is the scalar landscape height of an electric field: positive charges naturally roll downhill from high $V$ to low $V$. A capacitor stores separated $+Q$ and $-Q$ on two plates; inserting an insulating dielectric constant $\\kappa$ reduces internal field and multiplies capacitance by $\\kappa$.',
      equations: '$$\\Delta V = -\\int_A^B \\mathbf{E}\\cdot d\\mathbf{s}, \\qquad C = \\frac{Q}{V} = \\frac{\\kappa \\varepsilon_0 A}{d}, \\qquad U_C = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$$',
      example: 'A parallel-plate capacitor ($A = 0.02\\text{ m}^2$, gap $d = 1.0\\text{ mm}$) is filled with dielectric $\\kappa = 4.0$ and charged to $V = 12\\text{ V}$. Find $C$ and stored energy $U_C$.\nStep 1: $C = \\frac{(4.0)(8.85\\times 10^{-12})(0.02)}{0.001} = 7.08\\times 10^{-10}\\text{ F} = 708\\text{ pF}$.\nStep 2: $U_C = \\frac{1}{2}CV^2 = 0.5(708\\times 10^{-12})(12)^2 = 5.10\\times 10^{-8}\\text{ J}$.',
      traps: '• Battery Connected vs. Disconnected Trap: Inserting a dielectric with the battery CONNECTED keeps $V$ constant and increases $Q$; inserting it DISCONNECTED keeps $Q$ constant and drops $V$ to $V/\\kappa$.'
    },
    {
      step: '[PHYS 212 // WKS 9–15] LECTURE 03 // MAGNETIC FIELDS, AMPERE LAW & FARADAY INDUCTION',
      title: '[PHYS 212] Lorentz Force, Solenoids & Induced EMF ($\\mathcal{E} = -d\\Phi_B/dt$)',
      intuition: 'Moving charges create magnetic fields $\\mathbf{B}$, and $\\mathbf{B}$ exerts a sideways force perpendicular to both velocity and field. Even deeper, Faraday discovered that a CHANGING magnetic flux $\\Phi_B$ induces a voltage (EMF) that opposes the change (Lenz Law)—the physical principle behind every generator and transformer.',
      equations: '$$\\mathbf{F}_B = q(\\mathbf{v}\\times\\mathbf{B}), \\quad \\mathbf{F}_{\\text{wire}} = I(\\mathbf{L}\\times\\mathbf{B}), \\quad B_{\\text{solenoid}} = \\mu_0 n I$$ \n $$\\text{Faraday & Lenz Law: } \\mathcal{E} = -N\\frac{d\\Phi_B}{dt}, \\qquad \\Phi_B = \\int \\mathbf{B}\\cdot d\\mathbf{A}$$',
      example: 'A 50-turn coil ($A = 0.01\\text{ m}^2$) sits perpendicular to a magnetic field that drops linearly from $0.8\\text{ T}$ to $0.2\\text{ T}$ in $\\Delta t = 0.03\\text{ s}$. Find induced EMF magnitude $|\\mathcal{E}|$.\nStep 1: $\\Delta B = 0.2 - 0.8 = -0.6\\text{ T}$.\nStep 2: $|\\mathcal{E}| = N A \\left|\\frac{\\Delta B}{\\Delta t}\\right| = (50)(0.01)\\left(\\frac{0.6}{0.03}\\right) = (0.5)(20) = 10.0\\text{ V}$.',
      traps: '• Static Field Trap: A huge constant magnetic field induces ZERO voltage—flux $\\Phi_B = BA\\cos\\theta$ must actively CHANGE in time (via $B$, $A$, or angle $\\theta$).'
    },
    {
      step: '[EE 211 // WKS 16–20] LECTURE 04 // KCL, KVL, NODAL/MESH & THEVENIN EQUIVALENTS',
      title: '[EE 211] Systematic Circuit Reduction & Maximum Power Transfer',
      intuition: 'Now that PHYS 212 established voltage, current, and fields, EE 211 turns circuits into linear algebra. Nodal analysis writes KCL at every non-reference node; Mesh analysis writes KVL around independent loops. Any messy linear network collapses into a single Thevenin voltage source $V_{\\text{th}}$ in series with resistance $R_{\\text{th}}$.',
      equations: '$$\\text{KCL: } \\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\quad \\text{KVL: } \\sum V_{\\text{loop}} = 0, \\quad R_{\\text{th}} = \\frac{V_{\\text{oc}}}{I_{\\text{sc}}}, \\quad P_{\\max} = \\frac{V_{\\text{th}}^2}{4R_{\\text{th}}} \\text{ (at } R_L = R_{\\text{th}}\\text{)}$$',
      example: 'A $20\\text{ V}$ source feeds a $6\\,\\Omega$ series resistor and a $3\\,\\Omega$ shunt resistor to ground. Find $V_{\\text{th}}, R_{\\text{th}}$, and max load power $P_{\\max}$.\nStep 1: Open-circuit voltage divider: $V_{\\text{th}} = 20 \\times \\frac{3}{6 + 3} = 6.67\\text{ V}$.\nStep 2: Zero the $20\\text{ V}$ source (short to ground): $R_{\\text{th}} = 6\\,\\Omega \\parallel 3\\,\\Omega = \\frac{6 \\times 3}{6 + 3} = 2.0\\,\\Omega$.\nStep 3: Max power into matched load $R_L = 2.0\\,\\Omega$: $P_{\\max} = \\frac{(6.67)^2}{4(2.0)} = 5.56\\text{ W}$.',
      traps: '• Dependent Source Trap: When finding $R_{\\text{th}}$, zero independent sources (short $V$, open $I$), but NEVER turn off dependent sources—use a $1\\text{ V}$ test source instead.'
    },
    {
      step: '[EE 211 // WKS 21–25] LECTURE 05 // IDEAL OP-AMPS & FIRST-ORDER RC/RL TRANSIENTS',
      title: '[EE 211] Golden Op-Amp Rules & Exponential Step Response',
      intuition: 'With negative feedback, an ideal op-amp adjusts its output so its two inputs sit at the exact same voltage ($v_+ = v_-$) while drawing zero input current ($i_+ = i_- = 0$). For RC and RL circuits, capacitor voltage and inductor current cannot jump instantaneously—they glide exponentially between initial value $x(0^+)$ and final value $x(\\infty)$.',
      equations: '$$\\text{Inverting Gain: } \\frac{v_{\\text{out}}}{v_{\\text{in}}} = -\\frac{R_f}{R_{\\text{in}}}, \\qquad \\text{Non-Inverting Gain: } \\frac{v_{\\text{out}}}{v_{\\text{in}}} = 1 + \\frac{R_f}{R_1}$$ \n $$x(t) = x(\\infty) + [x(0^+) - x(\\infty)]e^{-t/\\tau}, \\qquad \\tau_{RC} = R_{\\text{th}}C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}}$$',
      example: 'An inverting op-amp has $R_{\\text{in}} = 2\\text{ k}\\Omega$, $R_f = 10\\text{ k}\\Omega$, and $v_{\\text{in}} = +0.5\\text{ V}$. Find $v_{\\text{out}}$.\nStep 1: Since $v_+$ is grounded ($0\\text{ V}$), virtual short forces $v_- = 0\\text{ V}$.\nStep 2: KCL at inverting node: $\\frac{0.5 - 0}{2\\text{ k}\\Omega} + \\frac{v_{\\text{out}} - 0}{10\\text{ k}\\Omega} = 0 \\implies v_{\\text{out}} = -\\left(\\frac{10}{2}\\right)(0.5) = -2.5\\text{ V}$.',
      traps: '• Steady-State DC Trap: At $t = \\infty$ under DC excitation, capacitors act as OPEN circuits ($i_C = 0$) and inductors act as SHORT circuits ($v_L = 0$).'
    },
    {
      step: '[EE 211 // WKS 26–30] LECTURE 06 // AC PHASORS, IMPEDANCE & COMPLEX POWER',
      title: '[EE 211] Sinusoidal Steady State, Impedance $Z$ & Power Factor',
      intuition: 'Instead of solving messy trig differential equations for AC circuits, phasors map sinusoids $V_m\\cos(\\omega t + \\phi)$ into complex numbers $V_m\\angle\\phi$. Resistors, inductors, and capacitors all obey Ohm Law $V = IZ$ using complex impedance $Z$, while power factor $\\cos(\\theta_v - \\theta_i)$ measures how much apparent power actually does real work.',
      equations: '$$Z_R = R, \\quad Z_L = j\\omega L, \\quad Z_C = \\frac{1}{j\\omega C} = -j\\frac{1}{\\omega C}, \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}$$ \n $$S = P + jQ = V_{\\text{rms}}I_{\\text{rms}}^*, \\quad P = V_{\\text{rms}}I_{\\text{rms}}\\cos(\\theta_v - \\theta_i), \\quad \\text{pf} = \\cos(\\theta_v - \\theta_i)$$',
      example: 'A series circuit has $R = 30\\,\\Omega$ and inductive reactance $X_L = 40\\,\\Omega$ driven at $V_{\\text{rms}} = 120\\text{ V}$. Find $|Z|$, $I_{\\text{rms}}$, and real power $P$.\nStep 1: Total impedance $Z = 30 + j40\\,\\Omega \\implies |Z| = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$.\nStep 2: $I_{\\text{rms}} = \\frac{120}{50} = 2.4\\text{ A}$.\nStep 3: Power factor $\\text{pf} = \\frac{R}{|Z|} = \\frac{30}{50} = 0.60\\text{ lagging} \\implies P = (120)(2.4)(0.60) = 172.8\\text{ W}$.',
      traps: '• RMS vs. Peak Trap: Always use RMS values ($V_{\\text{rms}} = V_{\\text{peak}}/\\sqrt{2}$) in $P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\theta$, or multiply peak values by $\\frac{1}{2}$.'
    }
  ),
  explore: new Array(
    '$$\\text{[PHYS 212] } \\oint\\mathbf{E}\\cdot d\\mathbf{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} \\quad | \\quad C = \\frac{\\kappa\\varepsilon_0 A}{d} \\quad | \\quad \\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$$',
    '$$\\text{[EE 211] } R_{\\text{th}} = \\frac{V_{\\text{oc}}}{I_{\\text{sc}}}, \\; P_{\\max} = \\frac{V_{\\text{th}}^2}{4R_{\\text{th}}} \\quad | \\quad x(t) = x(\\infty) + [x(0^+) - x(\\infty)]e^{-t/\\tau}$$',
    '$$\\text{[EE 211] } Z_L = j\\omega L, \\; Z_C = \\frac{1}{j\\omega C} \\quad | \\quad P = V_{\\text{rms}}I_{\\text{rms}}\\cos(\\theta_v - \\theta_i)$$'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.E003 = {
  title: 'Thermo (ME 300) → Fluids (ME 320) → Heat Transfer (ME 410)',
  desc: 'Full 30-week prerequisite chain: Weeks 1–12 ME 300 Thermodynamics, Weeks 13–22 ME 320 Fluid Mechanics, and Weeks 23–30 ME 410 Heat Transfer.',
  learnLessons: new Array(
    {
      step: '[ME 300 // WKS 1–6] LECTURE 01 // PURE SUBSTANCES, STEAM TABLES & CLOSED FIRST LAW',
      title: '[ME 300] Vapor Dome Quality ($x$) & Moving Boundary Work',
      intuition: 'At any pressure $P$, water boils at fixed temperature $T_{\\text{sat}}(P)$. Inside the two-phase dome, quality $x = m_g/m_{\\text{total}} \\in [0,1]$ linearly blends liquid ($f$) and vapor ($g$) properties. For a closed piston-cylinder, heat added minus boundary work performed equals internal energy change.',
      equations: '$$y = y_f + x(y_g - y_f) = y_f + x\\,y_{fg}, \\qquad Q - W = \\Delta U + \\Delta KE + \\Delta PE$$ \n $$W_b = \\int_1^2 P\\,dV = \\begin{cases} \\frac{P_2 V_2 - P_1 V_1}{1 - n} & (n \\neq 1) \\\\ P_1 V_1 \\ln(V_2/V_1) & (n = 1) \\end{cases}$$',
      example: 'Steam at $200\\text{ kPa}$ ($h_f = 504.7\\text{ kJ/kg}$, $h_{fg} = 2201.6\\text{ kJ/kg}$) has quality $x = 0.75$. Find specific enthalpy $h$.\nStep 1: Apply two-phase linear interpolation: $h = h_f + x\\,h_{fg}$.\nStep 2: $h = 504.7 + 0.75(2201.6) = 504.7 + 1651.2 = 2155.9\\text{ kJ/kg}$.',
      traps: '• Ideal Gas Trap: NEVER use $Pv = RT$ for steam inside or near the vapor dome—always use saturated or superheated steam tables.'
    },
    {
      step: '[ME 300 // WKS 7–12] LECTURE 02 // STEADY-FLOW DEVICES, ENTROPY & POWER CYCLES',
      title: '[ME 300] Turbines, Pumps, Isentropic Efficiency & Rankine/Brayton Cycles',
      intuition: 'Open steady-flow devices carry flow work $Pv$ bundled inside enthalpy $h = u + Pv$. Real turbines and compressors suffer friction losses measured by isentropic efficiency $\\eta_T$ and $\\eta_C$, while thermal cycles are bounded by the Carnot limit $\\eta_{\\text{Carnot}} = 1 - T_L/T_H$.',
      equations: '$$q - w = (h_2 - h_1) + \\frac{V_2^2 - V_1^2}{2} + g(z_2 - z_1), \\qquad w_{\\text{pump,in}} = v_f(P_2 - P_1)$$ \n $$\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}, \\qquad \\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}, \\qquad \\eta_{\\text{Carnot}} = 1 - \\frac{T_L}{T_H}$$',
      example: 'A steam turbine expands steam from $h_1 = 3200\\text{ kJ/kg}$ to ideal $h_{2s} = 2400\\text{ kJ/kg}$ with isentropic efficiency $\\eta_T = 85\\%$. Find actual work $w_{ta}$ and actual exit enthalpy $h_{2a}$.\nStep 1: Ideal work $w_{ts} = 3200 - 2400 = 800\\text{ kJ/kg}$.\nStep 2: Actual work $w_{ta} = \\eta_T w_{ts} = 0.85(800) = 680\\text{ kJ/kg} \\implies h_{2a} = 3200 - 680 = 2520\\text{ kJ/kg}$.',
      traps: '• Temperature Unit Trap: Always convert Celsius to Kelvin ($K = {}^\\circ\\text{C} + 273.15$) before computing Carnot efficiency or ideal-gas ratios.'
    },
    {
      step: '[ME 320 // WKS 13–17] LECTURE 03 // FLUID STATICS, BERNOULLI & CV MOMENTUM',
      title: '[ME 320] Hydrostatic Pressure, Streamline Energy & Jet Forces',
      intuition: 'Now that ME 300 established energy and properties, ME 320 analyzes fluids at rest and in motion. Pressure in a static fluid increases linearly with depth ($\\Delta P = \\rho g h$). Along a frictionless, incompressible streamline, Bernoulli Equation balances pressure head, velocity head, and elevation head.',
      equations: '$$P_2 - P_1 = \\rho g h, \\qquad \\frac{P_1}{\\rho g} + \\frac{V_1^2}{2g} + z_1 = \\frac{P_2}{\\rho g} + \\frac{V_2^2}{2g} + z_2$$ \n $$\\text{Continuity: } A_1 V_1 = A_2 V_2, \\qquad \\text{CV Momentum: } \\sum \\mathbf{F} = \\dot{m}(\\mathbf{V}_{\\text{out}} - \\mathbf{V}_{\\text{in}})$$',
      example: 'Water ($\\rho = 1000\\text{ kg/m}^3$) flows horizontally from pipe diameter $D_1 = 10\\text{ cm}$ at $V_1 = 2\\text{ m/s}$, $P_1 = 150\\text{ kPa}$ into $D_2 = 5\\text{ cm}$. Find $V_2$ and $P_2$.\nStep 1: Continuity: $V_2 = V_1(D_1/D_2)^2 = 2(10/5)^2 = 8\\text{ m/s}$.\nStep 2: Bernoulli ($z_1 = z_2$): $P_2 = P_1 + \\frac{1}{2}\\rho(V_1^2 - V_2^2) = 150000 + 500(4 - 64) = 120000\\text{ Pa} = 120\\text{ kPa}$.',
      traps: '• Bernoulli Restrictions: Never apply Bernoulli across a pump, turbine, shock wave, or long viscous pipe with heavy friction without adding head-loss terms.'
    },
    {
      step: '[ME 320 // WKS 18–22] LECTURE 04 // VISCOUS PIPE FLOW, REYNOLDS NUMBER & HEAD LOSS',
      title: '[ME 320] Laminar vs. Turbulent Flow & Darcy-Weisbach Head Loss',
      intuition: 'Viscosity creates wall shear stress that drains mechanical energy as head loss $h_L$. The dimensionless Reynolds number $Re$ compares inertial forces to viscous forces: below $2300$ flow is smooth laminar ($f = 64/Re$); above $4000$ flow is chaotic turbulent and friction factor $f$ depends on relative roughness $\\epsilon/D$ via the Moody Chart.',
      equations: '$$Re = \\frac{\\rho V D}{\\mu} = \\frac{V D}{\\nu}, \\qquad h_L = f \\frac{L}{D} \\frac{V^2}{2g}, \\qquad \\Delta P_{\\text{loss}} = \\rho g h_L$$',
      example: 'Oil ($\\nu = 1.0\\times 10^{-4}\\text{ m}^2/\\text{s}$) flows at $V = 2.0\\text{ m/s}$ through a $D = 0.05\\text{ m}$ pipe of length $L = 20\\text{ m}$. Find $Re$, friction factor $f$, and head loss $h_L$.\nStep 1: $Re = \\frac{VD}{\\nu} = \\frac{(2.0)(0.05)}{1.0\\times 10^{-4}} = 1000 < 2300 \\implies \\text{Laminar flow}$.\nStep 2: Laminar friction factor $f = \\frac{64}{Re} = \\frac{64}{1000} = 0.064$.\nStep 3: $h_L = (0.064)\\left(\\frac{20}{0.05}\\right)\\frac{(2.0)^2}{2(9.81)} = (0.064)(400)(0.2039) = 5.22\\text{ m}$.',
      traps: '• Diameter Sensitivity Trap: For fixed volumetric flow rate $Q$, head loss scales inversely with $D^5$ ($h_L \\propto 1/D^5$)—halving pipe diameter increases pressure drop by $32\\times$!'
    },
    {
      step: '[ME 410 // WKS 23–30] LECTURE 05 // CONDUCTION, CONVECTION & RADIATION HEAT TRANSFER',
      title: '[ME 410] Thermal Resistance Networks, Newton Cooling & Stefan-Boltzmann',
      intuition: 'Building directly on ME 300 Thermo and ME 320 boundary-layer flow, ME 410 predicts how fast heat moves: Conduction diffuses heat through solids (Fourier Law); Convection sweeps heat via moving fluid (Newton Cooling); Radiation emits electromagnetic waves across vacuum ($T^4$ law).',
      equations: '$$\\dot{Q}_{\\text{cond}} = \\frac{T_1 - T_2}{R_{\\text{th}}}, \\quad R_{\\text{wall}} = \\frac{L}{kA}, \\quad R_{\\text{conv}} = \\frac{1}{hA}, \\quad \\dot{Q}_{\\text{rad}} = \\varepsilon \\sigma A (T_s^4 - T_{\\text{surr}}^4)$$',
      example: 'A $0.1\\text{ m}$ thick wall ($k = 1.0\\text{ W/m}\\cdot\\text{K}$, $A = 5\\text{ m}^2$) has inner convection $h_1 = 10\\text{ W/m}^2\\cdot\\text{K}$ ($T_{\\infty 1} = 25^\\circ\\text{C}$) and outer convection $h_2 = 25\\text{ W/m}^2\\cdot\\text{K}$ ($T_{\\infty 2} = 5^\\circ\\text{C}$). Find heat transfer rate $\\dot{Q}$.\nStep 1: Sum series thermal resistances: $R_{\\text{tot}} = \\frac{1}{h_1 A} + \\frac{L}{kA} + \\frac{1}{h_2 A} = \\frac{1}{50} + \\frac{0.1}{5} + \\frac{1}{125} = 0.02 + 0.02 + 0.008 = 0.048\\text{ K/W}$.\nStep 2: $\\dot{Q} = \\frac{25 - 5}{0.048} = 416.7\\text{ W}$.',
      traps: '• Radiation Kelvin Trap: Conduction and convection use $\\Delta T$ (so ${}^\\circ\\text{C}$ or $\\text{K}$ give identical differences), but radiation ($T_s^4 - T_{\\text{surr}}^4$) MUST use absolute Kelvin!'
    }
  ),
  explore: new Array(
    '$$\\text{[ME 300] } y = y_f + x\\,y_{fg} \\quad | \\quad q - w = \\Delta h + \\frac{\\Delta V^2}{2} + g\\Delta z \\quad | \\quad \\eta_{\\text{Carnot}} = 1 - \\frac{T_L}{T_H}$$',
    '$$\\text{[ME 320] } \\frac{P_1}{\\rho g} + \\frac{V_1^2}{2g} + z_1 = \\frac{P_2}{\\rho g} + \\frac{V_2^2}{2g} + z_2 \\quad | \\quad Re = \\frac{\\rho V D}{\\mu}, \\; h_L = f\\frac{L}{D}\\frac{V^2}{2g}$$',
    '$$\\text{[ME 410] } \\dot{Q} = \\frac{\\Delta T}{R_{\\text{tot}}}, \\; R_{\\text{cond}} = \\frac{L}{kA}, \\; R_{\\text{conv}} = \\frac{1}{hA} \\quad | \\quad \\dot{Q}_{\\text{rad}} = \\varepsilon\\sigma A(T_s^4 - T_{\\text{surr}}^4)$$'
  )
};
window.FULL_TEXTBOOK_CURRICULUM.E005 = {
  title: 'Schematics & ASME Y14.5 GD&T (EDSGN 100 / ME 340)',
  desc: 'Engineering blueprint reading from zero: orthographic projections, ASME Y14.5 GD&T feature control frames, datum reference frames, and electrical/P&ID schematic symbols.',
  learnLessons: new Array(
    {
      step: '[EDSGN 100] LECTURE 01 // ORTHOGRAPHIC VIEWS, LINE PRECEDENCE & FITS',
      title: 'Reading 2D Engineering Drawings, Tolerances & Shaft-Hole Fits',
      intuition: 'An engineering drawing communicates 3D geometry unambiguously through aligned orthographic projections (Front, Top, Right Side). Solid visible lines take precedence over dashed hidden lines, which take precedence over centerlines. Tolerance limits define allowable manufacturing variation so interchangeable parts assemble without hand-fitting.',
      equations: '$$\\text{Tolerance} = \\text{Upper Limit} - \\text{Lower Limit} \\quad | \\quad \\text{Allowance} = \\text{MMC}_{\\text{hole}} - \\text{MMC}_{\\text{shaft}}$$ \n $$\\text{Clearance Fit: } D_{\\text{hole,min}} > D_{\\text{shaft,max}} \\quad | \\quad \\text{Interference Fit: } D_{\\text{shaft,min}} > D_{\\text{hole,max}}$$',
      example: 'A hole is specified as $25.00^{+0.05}_{0.00}\\text{ mm}$ and a mating shaft as $24.96^{+0.00}_{-0.04}\\text{ mm}$. Find the fit type and minimum clearance.\nStep 1: Hole range: $25.00\\text{ mm}$ (MMC) to $25.05\\text{ mm}$ (LMC).\nStep 2: Shaft range: $24.92\\text{ mm}$ (LMC) to $24.96\\text{ mm}$ (MMC).\nStep 3: Tightest condition (Allowance): $25.00 - 24.96 = +0.04\\text{ mm} > 0 \\implies \\text{Clearance Fit}$.',
      traps: '• MMC Trap: Maximum Material Condition (MMC) means the SMALLEST hole (most metal remaining) and the LARGEST shaft!'
    },
    {
      step: '[ME 340] LECTURE 02 // ASME Y14.5 GD&T FEATURE CONTROL FRAMES & DATUMS',
      title: 'Form, Orientation, Location & Datum Reference Frames (3-2-1 Rule)',
      intuition: 'Plus-minus coordinate tolerances create square tolerance zones that reject good parts near corners. Geometric Dimensioning & Tolerancing (GD&T) uses cylindrical tolerance zones and a 3-2-1 Datum Reference Frame (Primary A = 3 points, Secondary B = 2 points, Tertiary C = 1 point) to lock all 6 degrees of freedom.',
      equations: '$$\\text{Feature Control Frame: } [\\text{Symbol} \\mid \\varnothing\\text{Tolerance (M)} \\mid \\text{Primary A} \\mid \\text{Secondary B} \\mid \\text{Tertiary C}]$$ \n $$\\text{Bonus Tolerance (at MMC)} = |\\text{Actual Feature Size} - \\text{MMC Size}|$$',
      example: 'A hole at MMC ($\\varnothing 10.00\\text{ mm}$) has a True Position callout $[\\oplus \\mid \\varnothing 0.10\\text{ (M)} \\mid A \\mid B \\mid C]$. If the finished hole measures $\\varnothing 10.08\\text{ mm}$, what is the total allowable position tolerance?\nStep 1: Compute bonus tolerance: $10.08 - 10.00 = 0.08\\text{ mm}$.\nStep 2: Add to stated tolerance: $0.10 + 0.08 = \\varnothing 0.18\\text{ mm}$.',
      traps: '• Form vs. Orientation Trap: Form tolerances (Flatness, Straightness, Circularity, Cylindricity) NEVER reference a datum—only Orientation, Location, and Runout use datums.'
    },
    {
      step: '[ME 340] LECTURE 03 // ELECTRICAL, HYDRAULIC & P&ID SCHEMATIC DECODING',
      title: 'Standard Circuit, Valve & Instrumentation Symbols',
      intuition: 'Schematics map functional connections rather than physical scale. In electrical diagrams, equal parallel plates indicate a capacitor while unequal plates indicate a DC cell. In Piping & Instrumentation Diagrams (P&ID), a bowtie indicates a two-way gate valve and a circle with two letters (e.g., PT, FT, TT) identifies a field sensor/transmitter.',
      equations: '$$\\text{P&ID Instrument Tags: } \\text{First Letter (Measured Variable: P, T, F, L)} + \\text{Second Letter (T=Transmitter, I=Indicator, V=Valve)}$$',
      example: 'Decode a P&ID loop showing a line labeled "FT-101" wired with a dashed signal line to "FC-101" and actuating "FV-101".\nStep 1: FT-101 = Flow Transmitter (measures volumetric/mass flow rate).\nStep 2: Dashed line = electrical/digital control signal.\nStep 3: FC-101 = Flow Controller, which modulates FV-101 = Flow Control Valve.',
      traps: '• Diode Polarity Trap: Current flows IN THE DIRECTION the diode triangle points (Anode to Cathode bar) and is blocked in reverse.'
    }
  ),
  explore: new Array(
    '$$\\text{MMC Hole} = \\text{Smallest Diameter} \\quad | \\quad \\text{MMC Shaft} = \\text{Largest Diameter} \\quad | \\quad \\text{Bonus} = |D_{\\text{act}} - D_{\\text{MMC}}|$$',
    '$$\\text{GD&T Form (No Datums): Flatness, Straightness, Circularity, Cylindricity}$$',
    '$$\\text{GD&T Orientation/Location (Requires Datums): Perpendicularity } (\\perp),\\; \\text{Parallelism } (\\parallel),\\; \\text{True Position } (\\oplus)$$'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.E006 = {
  title: 'NCEES FE Mechanical Exam Diagnostic & Strategy',
  desc: 'Full cross-discipline FE Mechanical readiness: exam pacing, NCEES Reference Handbook navigation, dimensional consistency checks, and high-yield problem solving.',
  learnLessons: new Array(
    {
      step: '[NCEES FE] LECTURE 01 // EXAM STRUCTURE, PACING & HANDBOOK STRATEGY',
      title: 'Mastering the 110-Question Computer-Based FE Exam',
      intuition: 'The NCEES FE Mechanical exam gives you 5 hours and 20 minutes for 110 questions (~2.9 minutes per question) alongside a searchable PDF of the NCEES Reference Handbook. Never memorize obscure constants—learn exact handbook keywords and use two-pass triage (solve fast conceptual/1-step questions first, flag multi-step derivations for pass two).',
      equations: '$$\\text{Pacing Budget} = \\frac{320\\text{ min}}{110\\text{ questions}} \\approx 2.91\\text{ min/question} \\quad (\\text{Target: } \\ge 70\\% \\text{ raw accuracy})$$',
      example: 'During Pass 1, you encounter a multi-loop Rankine cycle with pump and turbine efficiencies that will take 5 minutes. What is the optimal action?\nStep 1: Flag the question immediately so you protect time for three 60-second statics/economics questions.\nStep 2: Complete all direct 1-to-2 step questions in the first 90 minutes, then return to flagged multi-step problems.',
      traps: '• Distractor Trap: Every wrong multiple-choice option on the FE is engineered from a common mistake (forgetting $g = 9.81$, using Celsius instead of Kelvin, or forgetting a factor of $2$).'
    },
    {
      step: '[NCEES FE] LECTURE 02 // DIMENSIONAL ANALYSIS & UNIT SANITY CHECKS',
      title: 'Catching Unit Conversion Errors Before Computing',
      intuition: 'Over 30% of missed FE questions come from unit mismatches rather than wrong physics. Before pressing equals on your calculator, verify that every term reduces to base SI units ($\\text{kg}, \\text{m}, \\text{s}, \\text{K}, \\text{N}, \\text{Pa}, \\text{J}, \\text{W}$) or consistent US Customary units ($\\text{lbm}, \\text{ft}, \\text{s}, {}^\\circ\\text{R}, \\text{lbf}$).',
      equations: '$$1\\text{ Pa} = 1\\,\\frac{\\text{N}}{\\text{m}^2}, \\quad 1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}, \\quad 1\\text{ W} = 1\\,\\frac{\\text{J}}{\\text{s}}, \\quad \\omega\\,[\\text{rad/s}] = \\frac{2\\pi N\\,[\\text{RPM}]}{60}$$',
      example: 'Verify units for steady-flow shaft power $\\dot{W} = \\dot{m}(h_1 - h_2)$ when $\\dot{m} = 2.5\\text{ kg/s}$ and $\\Delta h = 400\\text{ kJ/kg}$.\nStep 1: Multiply units: $\\left(\\frac{\\text{kg}}{\\text{s}}\\right)\\left(\\frac{\\text{kJ}}{\\text{kg}}\\right) = \\frac{\\text{kJ}}{\\text{s}} = \\text{kW}$.\nStep 2: Result is $2.5 \\times 400 = 1000\\text{ kW} = 1.0\\text{ MW}$ (not $1000\\text{ W}$).',
      traps: '• US Customary $g_c$ Trap: In US units, $1\\text{ lbf} = 32.174\\text{ lbm}\\cdot\\text{ft/s}^2$—never forget $g_c = 32.174$ when converting mass in $\\text{lbm}$ to weight or kinetic energy in $\\text{ft}\\cdot\\text{lbf}$!'
    }
  ),
  explore: new Array(
    '$$1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ} \\quad | \\quad 1\\text{ MPa} = 10^6\\text{ Pa} = 1\\,\\frac{\\text{N}}{\\text{mm}^2} \\quad | \\quad \\omega = \\frac{2\\pi\\,\\text{RPM}}{60}$$',
    '$$T\\,[\\text{K}] = T\\,[{}^\\circ\\text{C}] + 273.15 \\quad | \\quad T\\,[{}^\\circ\\text{R}] = T\\,[{}^\\circ\\text{F}] + 459.67 \\quad | \\quad g_c = 32.174\\,\\frac{\\text{lbm}\\cdot\\text{ft}}{\\text{lbf}\\cdot\\text{s}^2}$$'
  )
};

// Safe, single-pass DOMContentLoaded loader — merges Track 01 textbook chapters cleanly
window.addEventListener('DOMContentLoaded', function () {
  if (!window.ENG_MODULES) return;
  const cur = window.FULL_TEXTBOOK_CURRICULUM;

  window.ENG_MODULES.forEach(function (mod) {
    if (cur[mod.id]) {
      if (cur[mod.id].title) mod.title = cur[mod.id].title;
      if (cur[mod.id].desc) mod.desc = cur[mod.id].desc;
      if (cur[mod.id].learnLessons) mod.learnLessons = cur[mod.id].learnLessons;
      if (cur[mod.id].explore) mod.explore = cur[mod.id].explore;
      if (cur[mod.id].scenarios) mod.scenarios = cur[mod.id].scenarios;
    }
  });

  // Register E007 (Discrete Math, Logic & Probability) if not already present
  if (cur.E007 && !window.ENG_MODULES.some(function (m) { return m.id === 'E007'; })) {
    window.ENG_MODULES.push(cur.E007);
  }

  if (typeof renderLabGrid === 'function') renderLabGrid('all');
});
