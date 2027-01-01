/* ==========================================================================
   ENGINEER 0001 // TRACK 02, 03 & 04 FULL TEXTBOOK CURRICULUM (FROM ZERO)
   Crash-free DOMContentLoaded loader — zero MutationObservers, zero loops
   ========================================================================== */
window.FULL_TEXTBOOK_CURRICULUM = window.FULL_TEXTBOOK_CURRICULUM || {};

window.FULL_TEXTBOOK_CURRICULUM.C001 = {
  title: 'MATLAB Scientific Computing (From Zero — CMPSC 200)',
  desc: 'Complete beginner-to-solver MATLAB course: 1-based matrix indexing, element-wise vs. matrix operators, vectorization, functions, and ode45 differential equation solvers.',
  learnLessons: new Array(
    {
      step: '[MATLAB // CMPSC 200] LECTURE 01 // VARIABLES, WORKSPACE & 1-BASED INDEXING',
      title: 'How MATLAB Stores Matrices & Vectors (Starting From Zero)',
      intuition: 'MATLAB stands for "Matrix Laboratory." Every number you create is stored as a 2D matrix (a single scalar is a 1x1 matrix). Unlike Python or C++ which start counting at 0, MATLAB starts counting rows and columns at 1. Adding a semicolon (;) at the end of a line suppresses printing to the command window.',
      equations: 'Row Vector: v = [10, 20, 30]   |   Column Vector: c = [10; 20; 30]\nIndexing: A(row, col)   |   Range: start:step:end   |   Size: [rows, cols] = size(A)',
      example: 'Given A = [4, 8, 12; 16, 20, 24], extract the bottom-right element and the entire second column.\nStep 1: A has 2 rows and 3 columns. Row 2, Col 3 is A(2, 3) -> returns 24.\nStep 2: Use the colon wildcard (:) to grab all rows of column 2: A(:, 2) -> returns [8; 20].\nStep 3: Create time vector from 0 to 1 in steps of 0.25: t = 0:0.25:1 -> [0, 0.25, 0.50, 0.75, 1.00].',
      traps: '• #1 Beginner Crash: Typing A(0) or A[1,2]—MATLAB is 1-indexed and ALWAYS uses parentheses () for indexing, never square brackets [].'
    },
    {
      step: '[MATLAB // CMPSC 200] LECTURE 02 // MATRIX VS. ELEMENT-WISE OPERATORS (.* ./ .^)',
      title: 'Why Adding a Dot (.) Prevents Dimension Mismatch Errors',
      intuition: 'By default, *, /, and ^ perform true linear-algebra matrix multiplication and matrix powers (which require inner dimensions to match). When you have a vector of 100 time points t and want to square every number individually, put a dot directly before the operator (.*, ./, .^) to tell MATLAB "apply this element-by-element."',
      equations: 'Matrix Multiply: C = A * B   |   Element-by-Element: C = A .* B,  y = t.^2 ./ (t + 1)\nLinear System Solver (Gaussian Elimination): x = A \\ b  (solves A*x = b)',
      example: 'Evaluate y = t^2 * sin(t) for t = [1, 2, 3] and solve 2x + y = 8, x + 3y = 9.\nStep 1: Use .^ and .* because t is a vector: y = (t.^2) .* sin(t).\nStep 2: Pack linear system into A = [2, 1; 1, 3] and b = [8; 9].\nStep 3: Use backslash operator: x = A \\ b -> returns [3; 2] (so x = 3, y = 2).',
      traps: '• Dimension Error Trap: Writing t^2 when t is a 1x100 vector throws "Incorrect dimensions for raising a matrix to a power"—always write t.^2.'
    },
    {
      step: '[MATLAB // CMPSC 200] LECTURE 03 // CONTROL FLOW, VECTORIZATION & FUNCTIONS',
      title: 'If/Else, For Loops & Writing Reusable .m Functions',
      intuition: 'Control flow lets code make decisions (if/elseif/else) and repeat steps (for/while), always closing blocks with the keyword end. However, because MATLAB is optimized for matrix math, replacing a slow for-loop with a single vectorized array operation runs 50x faster.',
      equations: 'function [out1, out2] = myFunc(in1, in2)\n    if in1 > 0, out1 = in1 * in2; else, out1 = 0; end\nend',
      example: 'Compute the sum of squares of integers 1 to 5 using both a loop and vectorization.\nStep 1 (Loop): total = 0; for k = 1:5, total = total + k^2; end -> total = 55.\nStep 2 (Vectorized): v = 1:5; total = sum(v.^2) -> total = 55 in one clean line.',
      traps: '• Function Filename Trap: A standalone MATLAB function file MUST be saved with the exact same name as the function header (e.g., function y = stressCalc(F, A) must be saved as stressCalc.m).'
    },
    {
      step: '[MATLAB // CMPSC 200] LECTURE 04 // NUMERICAL ODE SOLVERS (ode45) & PLOTTING',
      title: 'Solving Differential Equations Numerically With Anonymous Handles (@)',
      intuition: 'Real engineering ODEs often have no clean pen-and-paper solution. MATLAB solves first-order ODE systems dy/dt = f(t, y) using Runge-Kutta solver ode45. To pass an equation into ode45, create an anonymous function handle with @. Higher-order ODEs (like m*x\'\' + b*x\' + k*x = 0) are rewritten as a 2-element state vector y = [x; v].',
      equations: 'Anonymous Handle: f = @(t, y) -2*y + sin(t);\nSolver Call: [t, y] = ode45(f, [t0, tf], y0);\nPlot: plot(t, y, \'LineWidth\', 2); grid on; xlabel(\'Time (s)\'); ylabel(\'Response\');',
      example: 'Set up dy/dt = -0.5*y from t = 0 to 10 with initial condition y(0) = 100.\nStep 1: Define rate function: dydt = @(t, y) -0.5 * y;\nStep 2: Call solver: [t, y] = ode45(dydt, [0, 10], 100);\nStep 3: At t = 10, y(end) approaches 100 * exp(-5) = 0.6738.',
      traps: '• Second-Order ODE Trap: ode45 only accepts first-order derivatives—always split position x and velocity v into state column vector y = [y(1); y(2)] where dydt = [y(2); (-b*y(2) - k*y(1))/m].'
    }
  ),
  explore: new Array(
    'Indexing: A(r, c) (1-based)  |  Slicing: A(:, 2) = all rows of col 2  |  Transpose: A\'',
    'Element-wise: .*  ./  .^   |   Linear System A*x = b:  x = A \\ b   |   ODE: [t, y] = ode45(@(t,y) f(t,y), [t0 tf], y0)'
  )
};
window.FULL_TEXTBOOK_CURRICULUM.C002 = {
  title: 'Python for Engineers (From Zero — CMPSC 131/132)',
  desc: 'Complete from-zero Python course: variables, 0-based indexing, lists/dictionaries, functions, classes/OOP, and NumPy numerical arrays.',
  learnLessons: new Array(
    {
      step: '[PYTHON // CMPSC 131] LECTURE 01 // VARIABLES, TYPES & 0-BASED SLICING',
      title: 'How Python Stores Data, Indentation & Sequence Slicing (From Zero)',
      intuition: 'Python uses clean whitespace indentation (4 spaces) instead of curly braces to group code blocks, and starts counting all positions at index 0. Unlike MATLAB, Python lists can hold mixed data types and expand dynamically with .append(). Slicing [start:stop] includes start but ALWAYS stops one index before stop.',
      equations: 'Types: int (5), float (5.0), str ("PSU"), bool (True/False), list ([10, 20, 30])\nIndexing: items[0] = first, items[-1] = last   |   Slice: items[1:3] -> indices 1 and 2',
      example: 'Given temps = [295.0, 310.5, 325.0, 340.2], extract the first, last, and middle two readings.\nStep 1: First element (index 0): temps[0] -> 295.0.\nStep 2: Last element (negative index): temps[-1] -> 340.2.\nStep 3: Middle two elements (indices 1 and 2, stopping before 3): temps[1:3] -> [310.5, 325.0].',
      traps: '• Off-by-One Slice Trap: range(0, 5) and arr[0:5] yield indices 0, 1, 2, 3, 4—index 5 is NEVER included.'
    },
    {
      step: '[PYTHON // CMPSC 131] LECTURE 02 // CONDITIONALS, LOOPS & DICTIONARIES',
      title: 'If/Elif/Else, For Loops, List Comprehensions & Key-Value Lookups',
      intuition: 'Loops automate repetitive calculations over collections. A dictionary (dict) maps unique keys to values in O(1) constant lookup time—ideal for storing material properties or lookup tables. List comprehensions condense a loop + filter into a single readable expression.',
      equations: 'Dict: props = {"steel": 200e9, "aluminum": 69e9}  ->  props["steel"]\nList Comprehension: squares = [x**2 for x in range(6) if x % 2 == 0]',
      example: 'Compute kinetic energy KE = 0.5 * m * v^2 for velocities v = [2, 4, 6] with m = 3.0 kg.\nStep 1: Write list comprehension: ke_list = [0.5 * 3.0 * (v ** 2) for v in [2, 4, 6]].\nStep 2: Evaluates to [6.0, 24.0, 54.0] Joules.',
      traps: '• Exponent Operator Trap: Python uses ** for powers (x**2), NOT ^ (the caret ^ in Python is bitwise XOR!).'
    },
    {
      step: '[PYTHON // CMPSC 132] LECTURE 03 // FUNCTIONS, SCOPE & OBJECT-ORIENTED CLASSES',
      title: 'Writing Clean Functions & Modeling Physical Objects With Classes',
      intuition: 'Functions package reusable logic with explicit inputs (parameters) and outputs (return). Object-Oriented Programming (OOP) bundles data attributes and methods together into a blueprint called a class—for example, a Beam or RigidBody object that remembers its own mass, length, and velocity.',
      equations: 'class Spring:\n    def __init__(self, k):\n        self.k = k\n    def force(self, x):\n        return -self.k * x',
      example: 'Instantiate a spring with stiffness k = 500 N/m and compute restoring force at x = 0.04 m.\nStep 1: s1 = Spring(500) calls __init__ and stores self.k = 500.\nStep 2: s1.force(0.04) returns -500 * 0.04 = -20.0 N.',
      traps: '• Missing Return Trap: A function that prints a value without a return statement returns None—always use return when passing results to further math.'
    },
    {
      step: '[PYTHON // NUMPY] LECTURE 04 // NUMPY VECTORIZATION & LINEAR ALGEBRA',
      title: 'Fast Numerical Arrays, Matrix Multiplication (@) & np.linalg.solve',
      intuition: 'Standard Python lists are slow for millions of floating-point numbers because each item is a separate object in memory. NumPy (import numpy as np) stores contiguous C-level arrays where arithmetic applies element-wise automatically, and @ performs true matrix multiplication.',
      equations: 'import numpy as np\nt = np.linspace(0, 10, 101)   |   Matrix Multiply: C = A @ B   |   Solve Ax=b: x = np.linalg.solve(A, b)',
      example: 'Solve 3x + 2y = 12 and x + 4y = 14 using NumPy.\nStep 1: Define arrays: A = np.array([[3.0, 2.0], [1.0, 4.0]]) and b = np.array([12.0, 14.0]).\nStep 2: Call x = np.linalg.solve(A, b) -> returns array([2.0, 3.0]) (x = 2, y = 3).',
      traps: '• List vs. Array Multiply Trap: [1, 2, 3] * 2 duplicates the Python list to, whereas np.array([1, 2, 3]) * 2 multiplies values to array([2, 4, 6]).'
    }
  ),
  explore: new Array(
    '0-Based Indexing: a[0] (first), a[-1] (last), a[start:stop] (excludes stop)  |  Power: x**2 (never x^2)',
    'NumPy: np.linspace(0, 1, 50)  |  Matrix Product: A @ B  |  Linear Solver: np.linalg.solve(A, b)'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.C003 = {
  title: 'C++ Systems & Simulation (From Zero — CMPSC 121/122)',
  desc: 'Complete from-zero C++ course: static types, compilation, pointers & references, dynamic memory, classes, and STL vectors for real-time physics.',
  learnLessons: new Array(
    {
      step: '[C++ // CMPSC 121] LECTURE 01 // STATIC TYPES, COMPILATION & MAIN()',
      title: 'How C++ Compiles to Machine Code, Types & Integer Division (From Zero)',
      intuition: 'Unlike Python which interprets code line-by-line, C++ compiles your entire source file into raw CPU machine instructions before running—making it 50x–100x faster for physics engines and robotics. Every variable must declare its exact type upfront (int, double, bool, char) so the compiler knows how many bytes of RAM to reserve.',
      equations: '#include <iostream>\nint main() {\n    double mass = 2.5;   // 8-byte floating point\n    int count = 4;       // 4-byte integer\n    std::cout << mass * count << std::endl;\n    return 0;\n}',
      example: 'Compute 5 / 2 vs. 5.0 / 2 in C++.\nStep 1: Both 5 and 2 are int, so 5 / 2 truncates the decimal and evaluates to 2.\nStep 2: Making either operand a double (5.0 / 2 or static_cast<double>(5) / 2) evaluates to 2.5.',
      traps: '• #1 C++ Beginner Bug: Integer division! Writing double ratio = 1 / 2; stores 0.0 because 1 / 2 is evaluated as integer division BEFORE being assigned to double. Always write 1.0 / 2.0.'
    },
    {
      step: '[C++ // CMPSC 121] LECTURE 02 // FUNCTIONS, PASS-BY-VALUE VS. REFERENCES (&)',
      title: 'Avoiding Expensive Copies & Modifying Variables via References',
      intuition: 'By default, passing a variable into a C++ function copies its value (pass-by-value), so edits inside the function do not affect the original variable. Adding an ampersand (&) passes a direct alias (reference) to the original memory location—allowing fast zero-copy access and in-place updates.',
      equations: 'void scaleForce(double& f, double factor) { f *= factor; }   // Modifies caller variable\ndouble dotProd(const std::vector<double>& a, const std::vector<double>& b); // Zero-copy read-only',
      example: 'Trace double F = 10.0; scaleForce(F, 3.0);\nStep 1: Parameter f binds directly to F in memory (no copy made).\nStep 2: f *= 3.0 updates F in-place to 30.0.',
      traps: '• Unintended Mutation Trap: When passing large objects by reference for speed, always add const (const T& x) if the function should not modify the input.'
    },
    {
      step: '[C++ // CMPSC 122] LECTURE 03 // POINTERS (*), ADDRESSES (&) & MEMORY SAFETY',
      title: 'Understanding Memory Addresses, Dereferencing & Smart Pointers',
      intuition: 'Every variable lives at a numbered byte address in RAM. A pointer (double* ptr) is simply a variable whose value is the memory address of another variable (&x). Putting * in front of a pointer (*ptr) dereferences it to read or write the value at that address. Modern C++ uses std::unique_ptr to clean up heap memory automatically.',
      equations: 'double x = 9.81;\ndouble* ptr = &x;    // ptr holds memory address of x\n*ptr = 10.0;         // dereference ptr -> changes x to 10.0',
      example: 'Trace int a = 5; int* p = &a; *p = *p + 7;\nStep 1: p points to a (which holds 5).\nStep 2: *p reads 5, adds 7 -> 12, and writes 12 back into a. Now a == 12.',
      traps: '• Null/Dangling Pointer Crash: Never dereference an uninitialized or nullptr pointer—always initialize pointers to nullptr and check if (ptr != nullptr) first.'
    },
    {
      step: '[C++ // CMPSC 122] LECTURE 04 // STL CONTAINERS (std::vector) & PHYSICS LOOPS',
      title: 'Dynamic Arrays, Range-Based For Loops & Real-Time Euler Integration',
      intuition: 'Instead of raw fixed-size C arrays, modern C++ uses std::vector<T>—a contiguous, automatically resizing array with bounds checking (.at()) and fast push_back(). Combined with classes/structs, std::vector powers high-speed particle and rigid-body simulation loops.',
      equations: '#include <vector>\nstd::vector<double> pos = {0.0, 1.5, 3.0};\npos.push_back(4.5);\nfor (double& x : pos) { x += 0.1; }',
      example: 'Step a 1D particle (x = 0, v = 5 m/s, a = -2 m/s^2) forward by dt = 0.1 s.\nStep 1: Update velocity: v += a * dt -> v = 5.0 + (-2.0)(0.1) = 4.8 m/s.\nStep 2: Update position: x += v * dt -> x = 0.0 + (4.8)(0.1) = 0.48 m.',
      traps: '• Out-of-Bounds Trap: Using vec[i] with i >= vec.size() does NOT throw an error—it silently reads garbage memory! Use vec.at(i) during debugging for safe bounds checking.'
    }
  ),
  explore: new Array(
    'Types: int, double, bool, char, std::string  |  Avoid Integer Division: 1.0 / 2.0 (never 1 / 2)',
    'References & Pointers: &x = address of x  |  *ptr = value at address  |  const T& = zero-copy read-only',
    'STL Vector: std::vector<double> v;  v.push_back(x);  v.size();  for (const auto& item : v) { ... }'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.L001 = {
  title: 'Spanish Conversation & Grammar Lab (From Zero)',
  desc: 'Complete beginner-to-conversational Spanish: pronunciation, ser vs. estar, regular/irregular verb conjugations, object pronouns, and real-world dialogue.',
  learnLessons: new Array(
    {
      step: '[SPANISH] LECTURE 01 // PRONUNCIATION, GENDER & SER VS. ESTAR (FROM ZERO)',
      title: 'Five Pure Vowels, Noun Gender & The Two Verbs for "To Be"',
      intuition: 'Spanish is 100% phonetic: A (ah), E (eh), I (ee), O (oh), U (oo) never change sound. Nouns ending in -o are usually masculine (el libro) and -a are usually feminine (la mesa). Crucially, Spanish splits "to be" into SER (permanent traits, origin, profession, time) and ESTAR (temporary states, emotions, physical location).',
      equations: 'SER (Identity/Origin): soy, eres, es, somos, son\nESTAR (Location/State): estoy, estás, está, estamos, están',
      example: 'Translate: "I am an engineer from Virginia, and today I am tired in the lab."\nStep 1: Profession & origin use SER -> "Soy ingeniero de Virginia."\nStep 2: Temporary feeling & location use ESTAR -> "y hoy estoy cansado en el laboratorio."',
      traps: '• #1 Beginner Trap: Using SER for location ("Soy en la clase" is wrong)—physical location ALWAYS uses ESTAR ("Estoy en la clase"), even for permanent buildings!'
    },
    {
      step: '[SPANISH] LECTURE 02 // PRESENT, PRETERITE & IMPERFECT VERB SYSTEMS',
      title: 'Conjugating -AR, -ER, -IR Verbs & Narrating Past Events',
      intuition: 'To conjugate regular verbs, drop -ar/-er/-ir and attach endings matching the subject (yo, tú, él/ella, nosotros, ellos). For the past tense, Spanish uses Preterite for completed snapshot actions ("ayer estudié" = yesterday I studied) and Imperfect for ongoing background habits ("estudiaba cada noche" = I used to study every night).',
      equations: 'Present -AR: -o, -as, -a, -amos, -an   |   Present -ER/-IR: -o, -es, -e, -emos/-imos, -en\nPreterite -AR: -é, -aste, -ó, -amos, -aron   |   Preterite -ER/-IR: -í, -iste, -ió, -imos, -ieron',
      example: 'Conjugate hablar (to speak) and comer (to eat) in Present and Preterite for "yo" and "ellos".\nStep 1 (Present): yo hablo / ellos hablan; yo como / ellos comen.\nStep 2 (Preterite): yo hablé / ellos hablaron; yo comí / ellos comieron.',
      traps: '• Accent Mark Trap: "hablo" (no accent) means "I speak," while "habló" (accent on ó) means "he/she spoke"—accent marks change tense and meaning.'
    },
    {
      step: '[SPANISH] LECTURE 03 // DIRECT/INDIRECT OBJECT PRONOUNS & POLITE REQUESTS',
      title: 'Replacing Nouns With lo/la/le & Sounding Natural in Conversation',
      intuition: 'Instead of repeating nouns ("I buy the book -> I buy it"), Spanish places object pronouns directly BEFORE a conjugated verb (or attached to the end of an infinitive). Use "me gustaría..." (I would like) and "quisiera..." for polite restaurant and travel requests.',
      equations: 'Direct Object (it/them): me, te, lo/la, nos, los/las\nIndirect Object (to/for whom): me, te, le (se before lo/la), nos, les',
      example: 'Rewrite "Quiero comprar los boletos" (I want to buy the tickets) using a pronoun.\nStep 1: "los boletos" is masculine plural -> pronoun is "los".\nStep 2: Place before conjugated verb: "Los quiero comprar" (or attach to infinitive: "Quiero comprarlos").',
      traps: '• Double-L Prevention Trap: Never say "le lo doy"—when both indirect (le/les) and direct (lo/la/los/las) pronouns meet, "le/les" always mutates to "se" ("Se lo doy" = I give it to him/her).'
    }
  ),
  explore: new Array(
    'SER (DOCTOR: Description, Occupation, Characteristic, Time, Origin, Relationship) vs. ESTAR (PLACE: Position, Location, Action, Condition, Emotion)',
    'Polite Requests: Me gustaría... (I would like)  |  ¿Dónde queda...? (Where is... located?)  |  ¿Cuánto cuesta? (How much is it?)'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.L002 = {
  title: 'French Conversation & Grammar Lab (From Zero)',
  desc: 'Complete from-zero French course: silent endings & liaisons, articles/gender, être/avoir/aller/faire, passé composé vs. imparfait, and polite Parisian phrasing.',
  learnLessons: new Array(
    {
      step: '[FRENCH] LECTURE 01 // PHONETICS, LIAISONS & CORE VERBS (FROM ZERO)',
      title: 'Silent Final Consonants, Articles & Être / Avoir',
      intuition: 'In French, final consonants (s, t, d, x, z) are usually silent unless followed by a vowel word—where they link smoothly across words (liaison, e.g., "vous avez" sounds like "voo-zah-vay"). Master the two foundational verbs: être (to be) and avoir (to have), which also serve as helpers for past tenses.',
      equations: 'Articles: le / la / l\' / les (the)   |   un / une / des (a / some)\nÊTRE: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont\nAVOIR: j\'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont',
      example: 'Translate: "I am a student and I have two engineering books."\nStep 1: "Je suis étudiant" (être for profession/status).\nStep 2: "et j\'ai deux livres d\'ingénierie" (avoir for possession; note je + ai contracts to j\'ai).',
      traps: '• Age & Hunger Idiom Trap: French uses AVOIR (to have), not être, for age, hunger, and thirst: "J\'ai vingt ans" (I am 20 years old), "J\'ai faim" (I am hungry).'
    },
    {
      step: '[FRENCH] LECTURE 02 // PASSÉ COMPOSÉ VS. IMPARFAIT & POLITE PHRASING',
      title: 'Building Compound Past Tense & Navigating French Etiquette',
      intuition: 'French forms the conversational past (passé composé) with a helper verb (usually avoir, or être for motion verbs like aller/venir) plus a past participle (-é for -er verbs). Always greet shopkeepers or strangers with "Bonjour" before asking any question, and use "Je voudrais..." (I would like).',
      equations: 'Passé Composé: Subject + [avoir / être] + Past Participle (-er -> -é, -ir -> -i, -re -> -u)\nNegation Sandwich: ne + [conjugated verb] + pas  (e.g., Je ne sais pas = I do not know)',
      example: 'Translate: "Yesterday I worked at the library, and I would like a coffee, please."\nStep 1: Past action with travailler: "Hier, j\'ai travaillé à la bibliothèque."\nStep 2: Polite request: "et je voudrais un café, s\'il vous plaît."',
      traps: '• DR & MRS VANDERTRAMP Trap: Verbs of motion/state change (aller, venir, arriver, partir, naître, mourir) use ÊTRE instead of avoir in passé composé, and their past participle must agree in gender/number with the subject (elle est allée).'
    }
  ),
  explore: new Array(
    'ÊTRE: suis, es, est, sommes, êtes, sont  |  AVOIR: ai, as, a, avons, avez, ont  |  ALLER: vais, vas, va, allons, allez, vont',
    'Polite Essentials: Bonjour (Hello)  |  Je voudrais... (I would like)  |  Où se trouve...? (Where is...?)  |  Merci beaucoup (Thank you very much)'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.L003 = {
  title: 'World Writing Systems & Orthography (From Zero)',
  desc: 'Structural decoding of global scripts from scratch: alphabets, abjads (Arabic/Hebrew), abugidas (Devanagari), featural Hangul, and Chinese logographs.',
  learnLessons: new Array(
    {
      step: '[ORTHOGRAPHY] LECTURE 01 // TAXONOMY OF GLOBAL WRITING SYSTEMS',
      title: 'Alphabets, Abjads, Abugidas, Syllabaries & Logographs',
      intuition: 'Every human writing system maps spoken language onto visual symbols at a specific linguistic level: Alphabets write both consonants and vowels equally (Latin, Cyrillic, Greek); Abjads write consonants while omitting short vowels (Arabic, Hebrew); Abugidas attach vowel diacritics onto inherent-vowel consonant bases (Devanagari); Syllabaries give one symbol per syllable (Japanese Hiragana/Katakana).',
      equations: 'Phonemic Systems: Alphabet (C + V) | Abjad (C only) | Abugida (C^v) | Syllabary (CV)\nMorphemic Systems: Logographic / Morphosyllabic (1 character = 1 root meaning + syllable)',
      example: 'Classify Arabic, Korean Hangul, and Japanese Katakana by structural type.\nStep 1: Arabic writes consonant skeletons right-to-left with optional short-vowel harakat -> Abjad.\nStep 2: Japanese Katakana assigns one glyph to each CV mora (ka, ki, ku, ke, ko) -> Syllabary.\nStep 3: Korean Hangul stacks phonemic consonant/vowel jamo into square syllable blocks -> Featural Alphabet.',
      traps: '• Chinese "Pictograph" Myth: Over 85% of Chinese characters are phono-semantic compounds (one radical hints at meaning category, the other hints at pronunciation), NOT pure pictures.'
    },
    {
      step: '[ORTHOGRAPHY] LECTURE 02 // DECODING HANGUL BLOCKS & ARABIC POSITIONAL FORMS',
      title: 'How Featural Geometry & Cursive Letter Shapes Work',
      intuition: 'Korean Hangul consonants visually mimic the shape of the tongue and mouth when pronouncing each sound (e.g., ㄱ /g/ depicts the tongue root touching the soft palate), and letters group into Left-Right or Top-Bottom syllable blocks. Arabic letters connect cursively and take up to 4 contextual shapes (Isolated, Initial, Medial, Final).',
      equations: 'Hangul Syllable Block: Initial Consonant (C1) + Medial Vowel (V) + [Optional Final C2]\nArabic Positional Forms: Isolated (ا / ب) -> Initial (بـ) -> Medial (ـبـ) -> Final (ـب)',
      example: 'Deconstruct the Korean word "한글" (Hangul) into individual phonemes.\nStep 1: First block 한 = ㅎ (h) + ㅏ (a) + ㄴ (n) -> "han".\nStep 2: Second block 글 = ㄱ (g) + ㅡ (eu) + ㄹ (l) -> "geul". Combined -> "Hangeul".',
      traps: '• Directionality Trap: Arabic and Hebrew run Right-to-Left (RTL) for text, yet numbers inside RTL sentences are still written Left-to-Right (LTR) with most-significant digit on the left!'
    }
  ),
  explore: new Array(
    'Script Types: Alphabet (Latin/Cyrillic/Greek) | Featural Alphabet (Hangul) | Abjad (Arabic/Hebrew) | Abugida (Hindi Devanagari) | Syllabary (Kana)',
    'Reading Directions: LTR (Latin, Cyrillic, Hangul, Devanagari) | RTL (Arabic, Hebrew, Persian) | Top-to-Bottom Traditional (CJK)'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.L004 = {
  title: 'World Geography & Geopolitical Telemetry (From Zero)',
  desc: 'Global physical & political geography from scratch: coordinate systems, plate tectonics, climate zones, regional capitals, and strategic maritime chokepoints.',
  learnLessons: new Array(
    {
      step: '[GEOGRAPHY] LECTURE 01 // COORDINATES, CLIMATE BELTS & PLATE TECTONICS',
      title: 'Latitude/Longitude, Hadley Cells & Tectonic Boundaries',
      intuition: 'Latitude measures angular distance North/South of the Equator ($0^\\circ$ to $\\pm 90^\\circ$; $1^\\circ \\approx 111\\text{ km}$), while Longitude measures East/West of the Prime Meridian at Greenwich ($0^\\circ$ to $\\pm 180^\\circ$; every $15^\\circ$ equals 1 time zone). Solar heating drives atmospheric Hadley cells—creating lush rainforests at $0^\\circ$ and major world deserts (Sahara, Arabian, Atacama, Outback) around $\\pm 30^\\circ$ latitude.',
      equations: '$$1^\\circ\\text{ Latitude} \\approx 111.1\\text{ km} \\quad | \\quad 1\\text{ Time Zone} = \\frac{360^\\circ}{24\\text{ hr}} = 15^\\circ\\text{ Longitude}$$',
      example: 'Estimate the north-south distance between Washington, D.C. ($38.9^\\circ\\text{ N}$) and Quito, Ecuador ($0.2^\\circ\\text{ S}$).\nStep 1: Total angular span: $38.9^\\circ + 0.2^\\circ = 39.1^\\circ$.\nStep 2: Multiply by $111.1\\text{ km/deg}$: $39.1 \\times 111.1 \\approx 4,344\\text{ km}$.',
      traps: '• Meridian Convergence Trap: Parallels of latitude stay $111\\text{ km}$ apart everywhere, but meridians of longitude converge to $0\\text{ km}$ at the poles ($\\Delta x = 111.3\\cos(\\text{lat})\\,\\Delta\\text{lon}$).'
    },
    {
      step: '[GEOGRAPHY] LECTURE 02 // STRATEGIC MARITIME CHOKEPOINTS & GLOBAL CAPITALS',
      title: 'Strait of Hormuz, Malacca, Suez, Bab el-Mandeb & Panama',
      intuition: 'Over 80% of global trade moves by sea through narrow geographic bottlenecks called chokepoints. Controlling or disrupting a single strait impacts global energy prices and supply chains immediately. Use the interactive vector map above to inspect regional centroids, ISO codes, and world capitals.',
      equations: 'Key Chokepoints: Strait of Hormuz (Persian Gulf oil) | Strait of Malacca (Indian-Pacific trade)\nSuez Canal & Bab el-Mandeb (Red Sea-Mediterranean) | Panama Canal (Atlantic-Pacific)',
      example: 'Trace the shortest maritime shipping route from Tokyo, Japan to Rotterdam, Netherlands.\nStep 1: Exit East China Sea south through the Strait of Malacca (between Malaysia & Sumatra).\nStep 2: Cross Indian Ocean -> Bab el-Mandeb -> Red Sea -> Suez Canal -> Mediterranean -> Strait of Gibraltar -> North Sea.',
      traps: '• Capital City Traps: Many major countries have capitals that are NOT their largest city—Australia (Canberra, not Sydney), Brazil (Brasília, not São Paulo), Turkey (Ankara, not Istanbul), Canada (Ottawa, not Toronto).'
    }
  ),
  explore: new Array(
    '15° Longitude = 1 Hour Time Zone  |  1° Latitude ≈ 111.1 km  |  Subtropical Desert Belt ≈ 25°–30° N/S',
    'Often-Missed Capitals: Australia -> Canberra | Brazil -> Brasília | Turkey -> Ankara | Switzerland -> Bern | South Africa -> Pretoria/Cape Town'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.H001 = {
  title: 'Chess Strategy, Tactics & Endgames (From Zero)',
  desc: 'Complete from-zero chess curriculum: piece valuation, opening development, tactical motifs (pins, forks, skewers), positional pawn structures, and endgame technique.',
  learnLessons: new Array(
    {
      step: '[CHESS] LECTURE 01 // PIECE VALUES, OPENING PRINCIPLES & KING SAFETY (FROM ZERO)',
      title: 'Controlling the Center, Piece Activity & Early Castling',
      intuition: 'Every chess piece is valued relative to a Pawn (1): Knight = 3, Bishop = 3, Rook = 5, Queen = 9. In the opening (first 10 moves), never hunt random flank pawns—fight for the central squares (e4, d4, e5, d5), develop Knights before Bishops, castle early to tuck your King behind a pawn shield, and avoid moving the same piece twice without a tactical gain.',
      equations: 'Piece Material Scale: Pawn = 1 | Knight = 3 | Bishop = 3 (Bishop Pair ≈ +0.5) | Rook = 5 | Queen = 9',
      example: 'Evaluate why 1. e4 e5 2. Nf3 Nc6 3. Bb5 (Ruy Lopez) is stronger than 1. e4 e5 2. Qh5?!\nStep 1: 2. Qh5 brings the Queen out prematurely, letting Black develop with tempo via 2...Nc6 followed by 3...Nf6.\nStep 2: 2. Nf3 and 3. Bb5 develop minor pieces toward the center and prepare immediate kingside castling (O-O).',
      traps: '• Weak f2/f7 Trap: Before castling, f2 (White) and f7 (Black) are defended ONLY by the King—watch out for early Bc4 + Ng5 or Qf3 threats.'
    },
    {
      step: '[CHESS] LECTURE 02 // TACTICAL MOTIFS: FORKS, PINS, SKEWERS & DISCOVERED ATTACKS',
      title: 'Forcing Moves (Checks, Captures, Threats) & Tactical Pattern Recognition',
      intuition: 'Tactics win material through forcing sequences. A Fork attacks two enemy pieces simultaneously with one piece (Knights excel at royal forks). A Pin freezes a piece because moving it exposes a higher-value target behind it. A Skewer attacks a high-value piece first, winning the piece behind it once it moves.',
      equations: 'Calculation Checklist (CCT): 1. All Checks  ->  2. All Captures  ->  3. All Direct Threats',
      example: 'Identify the tactic when a White Knight on c7 simultaneously attacks Black King on e8 and Rook on a8.\nStep 1: The Knight gives check to the King on e8, forcing Black to respond immediately.\nStep 2: Once the King moves, White captures the Rook on a8 (+5 material gain) -> Royal Knight Fork.',
      traps: '• Absolute vs. Relative Pin Trap: A piece pinned to its own KING is in an absolute pin and CANNOT legally move; a piece pinned to a Queen can still move if it delivers checkmate!'
    },
    {
      step: '[CHESS] LECTURE 03 // ENDGAME FUNDAMENTALS: KING OPPOSITION & LUCENA BRIDGE',
      title: 'Activating Your King & Converting Passed Pawns',
      intuition: 'Once Queens leave the board, the King transforms from a fragile target into a powerful attacking piece worth ~4 points. In King-and-Pawn endgames, seizing "Opposition" (placing your King directly facing the enemy King with one square between them so the opponent must step aside) escorts your pawn to promotion.',
      equations: 'Rule of the Square: A lone King catches an enemy passed pawn if it can step inside the square formed between the pawn and its promotion rank.',
      example: 'White has King on e5 and Pawn on e4 vs. Black King on e7, with Black to move.\nStep 1: The Kings face each other on the e-file with 1 square (e6) between them -> White holds Direct Opposition.\nStep 2: Black is forced to step sideways (Kd7 or Kf7), allowing White King to advance to f6 or d6 and escort the pawn to e8.',
      traps: '• Stalemate Trap: When ahead by a Queen or Rook in the endgame, always make sure every move either gives check or leaves the enemy King at least one legal square—accidentally removing all legal moves without check draws the game!'
    }
  ),
  explore: new Array(
    'Material Scale: P=1, N=3, B=3, R=5, Q=9  |  CCT Calculation Order: Checks -> Captures -> Threats',
    'Openings: Ruy Lopez (1.e4 e5 2.Nf3 Nc6 3.Bb5) | Sicilian (1.e4 c5) | Queen\'s Gambit (1.d4 d5 2.c4)'
  )
};

window.FULL_TEXTBOOK_CURRICULUM.H002 = {
  title: 'Music Theory, Harmony & Jazz Voicings (From Zero)',
  desc: 'Complete from-zero music theory curriculum: intervals, major/minor scales, modes, triads, extended jazz 7th/9th chords, and functional ii-V-I progressions.',
  learnLessons: new Array(
    {
      step: '[MUSIC THEORY] LECTURE 01 // SEMITONES, SCALES & INTERVALS (FROM ZERO)',
      title: 'Building Major & Natural Minor Scales From Half-Steps',
      intuition: 'Western music divides an octave into 12 equal semitones (half-steps). Every Major scale follows the exact step formula Whole-Whole-Half-Whole-Whole-Whole-Half (W-W-H-W-W-W-H), while Natural Minor follows W-H-W-W-H-W-W. Intervals measure the exact distance between any two notes in half-steps.',
      equations: 'Major Scale: W - W - H - W - W - W - H   |   Natural Minor: W - H - W - W - H - W - W\nKey Intervals: m3 = 3 semitones | M3 = 4 | P5 = 7 | m7 = 10 | M7 = 11 | Octave = 12',
      example: 'Construct the D Major scale using W-W-H-W-W-W-H.\nStep 1: Start on D -> W to E -> W to F# -> H to G.\nStep 2: Continue -> W to A -> W to B -> W to C# -> H to D. Result: D - E - F# - G - A - B - C# - D.',
      traps: '• Enharmonic Spelling Trap: Every 7-note scale uses each letter A through G exactly once—spell D Major with F# and C#, never Gb and Db.'
    },
    {
      step: '[MUSIC THEORY] LECTURE 02 // EXTENDED JAZZ CHORDS & FUNCTIONAL ii-V-I HARMONY',
      title: 'Stacking 7ths, 9ths, Extensions & Jazz Turnarounds',
      intuition: 'While pop music relies on 3-note triads (1-3-5), jazz harmony stacks an additional third on top to form 4-note 7th chords (maj7, m7, dom7, m7b5) plus color extensions (9ths, 11ths, 13ths). The backbone of jazz progression is the ii7 -> V7 -> Imaj7 turnaround, where the dominant V7 chord creates tension (via its tritone between 3rd and b7) that resolves smoothly into Imaj7.',
      equations: 'maj7 = [1, 3, 5, 7]  |  m7 = [1, b3, 5, b7]  |  dom7 = [1, 3, 5, b7]  |  m7b5 = [1, b3, b5, b7]\nJazz ii-V-I in C Major: Dm9 (D-F-A-C-E)  ->  G13 / G7#9 (G-B-D-F-A#)  ->  Cmaj9 (C-E-G-B-D)',
      example: 'Build a ii-V-I progression in the key of F Major.\nStep 1: Find scale degrees 2, 5, and 1 of F Major (F-G-A-Bb-C-D-E): ii = G, V = C, I = F.\nStep 2: Apply jazz chord qualities: Gm7 (G-Bb-D-F) -> C7 (C-E-G-Bb) -> Fmaj7 (F-A-C-E).',
      traps: '• Dominant vs. Major 7th Trap: A "C7" chord symbol ALWAYS means C Dominant 7 (C-E-G-Bb with a flat 7th), whereas C Major 7 (C-E-G-B) is written Cmaj7 or CΔ7.'
    }
  ),
  explore: new Array(
    'Intervals (Semitones): m3=3, M3=4, P4=5, Tritone=6, P5=7, m7=10, M7=11, P8=12',
    'Jazz Turnaround: ii7 (m7) -> V7 (dom7 / 7#9) -> Imaj7 (maj7 / maj9)'
  )
};

// Safe, single-pass DOMContentLoaded loader — merges Track 02, 03 & 04 textbook chapters cleanly
window.addEventListener('DOMContentLoaded', function () {
  const cur = window.FULL_TEXTBOOK_CURRICULUM;
  const targets = new Array().concat(window.CODE_LANG_MODULES || new Array(), window.HOBBY_MODULES || new Array());

  targets.forEach(function (mod) {
    if (cur[mod.id]) {
      if (cur[mod.id].title) mod.title = cur[mod.id].title;
      if (cur[mod.id].desc) mod.desc = cur[mod.id].desc;
      if (cur[mod.id].learnLessons) mod.learnLessons = cur[mod.id].learnLessons;
      if (cur[mod.id].explore) mod.explore = cur[mod.id].explore;
      if (cur[mod.id].scenarios) mod.scenarios = cur[mod.id].scenarios;
    }
  });

  if (typeof renderLabGrid === 'function') renderLabGrid('all');
});

