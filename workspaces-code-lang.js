/* ==========================================================================
   ENGINEER 0001 // TRACK 02 & 03 — CODE & LANGUAGES WORKSPACES
   ========================================================================== */

window.CODE_LANG_MODULES = new Array(
  {
    id: 'C001',
    track: 'code',
    domain: 'MATLAB / Python / C++',
    title: 'MATLAB Scientific Computing',
    desc: 'Interactive matrix vectorization, element-wise operators, and ODE45 state-space solvers.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // MATRIX VS. ELEMENT-WISE OPERATORS',
        title: 'Why the Dot (.*) Changes Everything in MATLAB',
        body: 'In MATLAB, every variable is a matrix by default. Using A * B performs linear algebra matrix multiplication (rows times columns). Adding a dot before the operator (A .* B, A ./ B, A .^ 2) multiplies corresponding entries one-by-one.'
      },
      {
        step: 'LESSON 02 // COLON INDEXING & SLICING',
        title: 'Extracting Rows and Columns Without Loops',
        body: 'MATLAB uses 1-based indexing (the first item is index 1, not 0). A colon (:) means "all elements along that dimension." So M(:, 3) grabs every row in column 3, while M(2, 1:4) grabs row 2, columns 1 through 4.'
      }
    ),
    explore: new Array(
      'Element-Wise Math: Use .* , ./ , and .^ for array operations; use * and ^ for true matrix algebra.',
      'ODE45 Solver: [t, y] = ode45(@(t,y) odefun(t,y), [t0 tf], y0) integrates first-order ODE systems.',
      'Vectorized Grids: [X, Y] = meshgrid(x, y) evaluates 2D scalar fields without nested for-loops.'
    ),
    simConfig: {
      type: 'code_trace',
      controls: new Array(
        { id: 'stepLine', label: 'Execution Line', min: 1, max: 4, val: 1, unit: 'of 4' }
      ),
      lines: new Array(
        'A = [2 4; 1 3];   % 2x2 Matrix initialized in workspace',
        'B = A .* A;       % Element-wise square -> [4 16; 1 9]',
        'C = A * A;        % Matrix product -> [8 20; 5 13]',
        'col2 = C(:, 2);   % Extract all rows of col 2 -> [20; 13]'
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // VECTORIZATION: Given row vector t = [0 1 2 3], which MATLAB expression computes y = t^2 + 2t for every time step without an error?',
        opts: new Array('y = t.^2 + 2.*t;', 'y = t^2 + 2*t;', 'y = t**2 + 2*t;'),
        ans: 0,
        exp: 't is a 1x4 vector, so t^2 throws a matrix-dimension error unless you use the element-wise .^ operator.'
      },
      {
        prompt: 'SCENARIO 02 // ODE45 STATE-SPACE: To solve y\'\' + 4y = 0 with ode45, you define state vector x = [y; y\']. What must odefun(t, x) return?',
        opts: new Array('[x(2); -4*x(1)]', '[x(1); -4*x(2)]', '-4*x(1) - x(2)'),
        ans: 0,
        exp: 'x1\' = x2 (velocity), and x2\' = y\'\' = -4*y = -4*x1, returned as a 2x1 column vector.'
      }
    )
  }
);
window.CODE_LANG_MODULES.push(
  {
    id: 'C002',
    track: 'code',
    domain: 'MATLAB / Python / C++',
    title: 'Python & NumPy Simulation',
    desc: 'Interactive 0-based slicing, NumPy broadcasting shapes, and SciPy numerical integration.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // 0-BASED SLICING & EXCLUSIVE STOP',
        title: 'How Python Indexes Arrays',
        body: 'Unlike MATLAB, Python starts counting at index 0. In slice a[start:stop], start is included and stop is excluded. So a[1:4] returns indices 1, 2, and 3—always (stop - start) total elements.'
      },
      {
        step: 'LESSON 02 // NUMPY BROADCASTING RULES',
        title: 'Operating on Arrays of Different Shapes',
        body: 'NumPy compares array shapes from right to left. Two dimensions are compatible if they are equal or one of them is 1. Adding a (3,) row vector to a (4, 3) matrix automatically broadcasts across all 4 rows.'
      }
    ),
    explore: new Array(
      'Slicing: arr[::-1] reverses array | arr[:, -1] selects the last column of a 2D array.',
      'Vectorized Math: np.linspace(0, 10, 500) creates 500 evenly spaced points; @ performs matrix multiplication.',
      'SciPy ODEs: scipy.integrate.solve_ivp(fun, [t0, tf], y0, method="RK45").'
    ),
    simConfig: {
      type: 'code_trace',
      controls: new Array(
        { id: 'stepLine', label: 'Execution Line', min: 1, max: 4, val: 1, unit: 'of 4' }
      ),
      lines: new Array(
        'x = np.array([10, 20, 30, 40, 50])  # Shape: (5,)',
        'sub = x[1:4]                        # -> [20, 30, 40]',
        'M = np.ones((2, 3))                 # 2x3 matrix of 1.0',
        'res = M + np.array([1, 2, 3])       # Broadcasts -> [[2,3,4],[2,3,4]]'
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // NUMPY BROADCASTING: Matrix A has shape (4, 1) and row vector b has shape (1, 3). What is the resulting shape of A + b?',
        opts: new Array('(4, 3)', '(4, 1)', 'ValueError: operands could not be broadcast'),
        ans: 0,
        exp: 'Trailing dimensions (1 and 3) stretch to 3, and leading dimensions (4 and 1) stretch to 4 -> shape (4, 3).'
      },
      {
        prompt: 'SCENARIO 02 // VIEW VS. COPY TRAP: In NumPy, b = a[0:2]; b[0] = 99. What happens to original array a?',
        opts: new Array('a[0] also changes to 99 (slices are memory views)', 'a stays unchanged (slices make deep copies)', 'Raises TypeError'),
        ans: 0,
        exp: 'NumPy basic slicing returns a view into the original buffer; use .copy() when you need independent memory.'
      }
    )
  },
  {
    id: 'C003',
    track: 'code',
    domain: 'MATLAB / Python / C++',
    title: 'C++ Systems & Memory',
    desc: 'Interactive pointer/address memory inspector, stack vs. heap allocation, and STL containers.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // VARIABLES, ADDRESSES (&) & POINTERS (*)',
        title: 'Understanding Memory Addresses From Zero',
        body: 'Every variable lives at a numbered byte address in RAM. The address-of operator (&x) retrieves that memory address. A pointer (int* p = &x) stores that address, and dereferencing (*p) reads or modifies the value sitting inside that memory cell.'
      },
      {
        step: 'LESSON 02 // STACK VS. HEAP & RAII',
        title: 'Preventing Memory Leaks in Embedded & Simulation Code',
        body: 'Local variables live on the fast Stack and clean up automatically when a function ends. Dynamic allocations (new) live on the Heap until manually freed (delete). Modern C++ uses std::vector and std::unique_ptr (RAII) so heap memory cleans itself up.'
      }
    ),
    explore: new Array(
      'Pointers vs References: int& ref = x must be initialized and cannot be reassigned; int* ptr = &x can be nullptr or reassigned.',
      'Pass by Const Reference: void compute(const std::vector<double>& v) avoids copying large arrays while preventing mutation.',
      'STL Containers: std::vector (contiguous array, O(1) index) | std::unordered_map (hash table, O(1) avg lookup).'
    ),
    simConfig: {
      type: 'code_trace',
      controls: new Array(
        { id: 'stepLine', label: 'Execution Line', min: 1, max: 4, val: 1, unit: 'of 4' }
      ),
      lines: new Array(
        'int val = 42;        // Stack addr 0x7ff0 stores 42',
        'int* ptr = &val;     // ptr stores address 0x7ff0',
        '*ptr = 100;          // Writes 100 into 0x7ff0 (val is now 100)',
        'int& ref = val;      // ref aliases 0x7ff0 directly'
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // POINTER DEREFERENCING: int a = 5, b = 12; int* p = &a; p = &b; *p += 8; What are the final values of a and b?',
        opts: new Array('a = 5, b = 20', 'a = 13, b = 12', 'a = 5, b = 12'),
        ans: 0,
        exp: 'p is reassigned to point to b (&b), so *p += 8 adds 8 to b (12 + 8 = 20), leaving a = 5.'
      },
      {
        prompt: 'SCENARIO 02 // CONST REFERENCE PERFORMANCE: You pass a 1,000,000-element std::vector<double> into a read-only physics solver function. Which signature is optimal?',
        opts: new Array('double solve(const std::vector<double>& grid)', 'double solve(std::vector<double> grid)', 'double solve(std::vector<double>* grid)'),
        ans: 0,
        exp: 'const std::vector<double>& passes by reference (zero memory copy) while guaranteeing read-only safety.'
      }
    )
  }
);
window.CODE_LANG_MODULES.push(
  {
    id: 'L001',
    track: 'lang',
    domain: 'Languages & Hobbies',
    title: 'Spanish Grammar & Conjugation',
    desc: 'Interactive verb stem inspector, ser vs. estar rules, and irregular preterite/subjunctive scenarios.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // SER VS. ESTAR (PERMANENCE VS. STATE)',
        title: 'The Two Ways to Say "To Be" in Spanish',
        body: 'Use SER for permanent identity, origin, time, and professions (Soy estudiante de ingenieria). Use ESTAR for physical location, emotions, and temporary conditions (El laboratorio esta en el segundo piso).'
      },
      {
        step: 'LESSON 02 // IRREGULAR PRETERITE STEMS',
        title: 'High-Frequency Past Tense Patterns',
        body: 'Several core verbs change their root in the preterite past tense and share the same unstressed endings (-e, -iste, -o, -imos, -ieron): tener -> tuv-, poder -> pud-, saber -> sup-, hacer -> hic-.'
      }
    ),
    explore: new Array(
      'Ser (DOCTOR): Description, Occupation, Characteristic, Time, Origin, Relationship.',
      'Estar (PLACE): Position, Location, Action (-ando/-iendo), Condition, Emotion.',
      'Subjunctive Trigger (WEIRDO): Wishes, Emotions, Impersonal expressions, Recommendations, Doubt -> quiero que estudies.'
    ),
    simConfig: {
      type: 'script_inspector',
      controls: new Array(
        { id: 'cardIdx', label: 'Inspect Pattern', min: 1, max: 4, val: 1, unit: 'of 4' }
      ),
      cards: new Array(
        { glyph: 'SER vs ESTAR', phonetic: 'Identity vs Location', note: 'Ella ES ingeniera (profession) | Ella ESTA en clase (location).' },
        { glyph: 'TENER -> TUV-', phonetic: 'tuve / tuviste / tuvo', note: 'Irregular preterite stem without accent marks on yo/el forms.' },
        { glyph: 'PODER -> PUD-', phonetic: 'pude / pudiste / pudo', note: 'Means "managed to / succeeded in" when used in the preterite.' },
        { glyph: 'POR vs PARA', phonetic: 'Cause vs Destination', note: 'POR = exchange, duration, cause | PARA = deadline, goal, recipient.' }
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // SUBJUNCTIVE MOOD: Complete the sentence: "El profesor recomienda que nosotros ___ (estudiar) los circuitos antes del examen."',
        opts: new Array('estudiemos', 'estudiamos', 'estudiaremos'),
        ans: 0,
        exp: 'Recomendar que triggers the present subjunctive: -ar verbs flip to -emos -> estudiemos.'
      },
      {
        prompt: 'SCENARIO 02 // POR VS. PARA: "Este proyecto es ___ la clase de dinamica, y trabajamos ___ cinco horas ayer."',
        opts: new Array('para / por', 'por / para', 'para / para'),
        ans: 0,
        exp: 'Destination/purpose takes PARA (para la clase), while duration of time takes POR (por cinco horas).'
      }
    )
  },
  {
    id: 'L002',
    track: 'lang',
    domain: 'Languages & Hobbies',
    title: 'French Grammar & Tenses',
    desc: 'Interactive passe compose auxiliary selector, partitive articles, and object pronouns.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // AVOIR VS. ETRE IN PASSE COMPOSE',
        title: 'Forming the Past Tense Correctly',
        body: 'Most French verbs form the passe compose with AVOIR + past participle (J\'ai etudie). However, 17 motion/state verbs (aller, venir, partir, arriver, rester, tomber) and all reflexive verbs use ETRE—and their past participle must agree in gender and number with the subject (Elle est allee).'
      },
      {
        step: 'LESSON 02 // PARTITIVE ARTICLES (DU, DE LA, DE L\', DES)',
        title: 'Expressing "Some" or Uncountable Quantities',
        body: 'Before uncountable nouns, use du (masculine: du cafe), de la (feminine: de la musique), de l\' (vowel/silent h: de l\'eau), or des (plural: des livres). In negative sentences (ne...pas), all partitives collapse to plain de / d\' (Je ne bois pas d\'eau).'
      }
    ),
    explore: new Array(
      'Etre Motion Verbs: aller, venir, entrer, sortir, monter, descendre, arriver, partir, naître, mourir, rester, tomber.',
      'Negative Partitive Rule: J\'ai du temps -> Je n\'ai pas de temps (du/de la/des become de after pas).',
      'Pronoun Y vs EN: Y replaces a + place (J\'y vais); EN replaces de + noun/quantity (J\'en veux).'
    ),
    simConfig: {
      type: 'script_inspector',
      controls: new Array(
        { id: 'cardIdx', label: 'Inspect Pattern', min: 1, max: 4, val: 1, unit: 'of 4' }
      ),
      cards: new Array(
        { glyph: 'ETRE + ACCORD', phonetic: 'Elle est partie', note: 'Etre verbs add -e for feminine and -s for plural subjects.' },
        { glyph: 'NE ... PAS DE', phonetic: 'Negative Partitive', note: 'Je bois du cafe -> Je ne bois pas de cafe.' },
        { glyph: 'PRONOUN Y', phonetic: 'Replaces a + location', note: 'Tu vas au laboratoire? Oui, j\'y vais.' },
        { glyph: 'PRONOUN EN', phonetic: 'Replaces de + quantity', note: 'Tu as des livres? Oui, j\'en ai trois.' }
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // PASSE COMPOSE AGREEMENT: Translate: "Marie and Claire arrived at the university at 8:00."',
        opts: new Array('Marie et Claire sont arrivees a l\'universite a 8h.', 'Marie et Claire ont arrive a l\'universite a 8h.', 'Marie et Claire sont arrive a l\'universite a 8h.'),
        ans: 0,
        exp: 'Arriver uses etre, and the feminine plural subject (Marie et Claire) requires -ees -> sont arrivees.'
      },
      {
        prompt: 'SCENARIO 02 // NEGATIVE PARTITIVE: Negate the sentence: "Nous avons des problemes."',
        opts: new Array('Nous n\'avons pas de problemes.', 'Nous n\'avons pas des problemes.', 'Nous ne avons pas les problemes.'),
        ans: 0,
        exp: 'After ne...pas, plural partitive des reduces to de -> pas de problemes.'
      }
    )
  },
  {
    id: 'L003',
    track: 'lang',
    domain: 'Languages & Hobbies',
    title: 'World Writing Systems',
    desc: 'Interactive phonetic glyph decoder across Cyrillic, Greek, Hangul, and Katakana scripts.',
    learnLessons: new Array(
      {
        step: 'LESSON 01 // CYRILLIC FALSE FRIENDS',
        title: 'Letters That Look Latin But Sound Different',
        body: 'Russian Cyrillic shares several shapes with the Latin alphabet that represent completely different sounds: В = V, Н = N, Р = R (rolled), С = S, У = U, and Х = Kh. Mastering these six letters unlocks instant phonetic reading.'
      },
      {
        step: 'LESSON 02 // HANGUL SYLLABIC BLOCKS',
        title: 'How Korean Stacks Consonants and Vowels',
        body: 'Hangul is a featural alphabet where consonants (ㄱ=g/k, ㄴ=n, ㄷ=d, ㄹ=r/l, ㅁ=m, ㅅ=s, ㅎ=h) and vowels (ㅏ=a, ㅓ=eo, ㅗ=o, ㅜ=u, ㅣ=i) group into square syllable blocks rather than linear strings.'
      }
    ),
    explore: new Array(
      'Cyrillic Core: Д = D | Ж = Zh | З = Z | И = I | Л = L | П = P | Ф = F | Ц = Ts | Ч = Ch | Ш = Sh.',
      'Greek Engineering Symbols: Δ (Delta = change) | Σ (Sigma = sum/stress) | Ω (Omega = Ohms/angular vel) | Φ (Phi = flux/angle).',
      'Katakana Loanwords: コンピュータ (ko-n-pyu-ta = computer) | エネルギー (e-ne-ru-gi = energy).'
    ),
    simConfig: {
      type: 'script_inspector',
      controls: new Array(
        { id: 'cardIdx', label: 'Inspect Glyph', min: 1, max: 4, val: 1, unit: 'of 4' }
      ),
      cards: new Array(
        { glyph: 'Р / Н / В / С', phonetic: 'R / N / V / S (Cyrillic)', note: 'Cyrillic false friends derived from Greek uncials.' },
        { glyph: '한 (ㅎ + ㅏ + ㄴ)', phonetic: 'H + A + N = "Han"', note: 'Hangul stacks initial consonant, vowel, and final batchim into one block.' },
        { glyph: 'Ω / Δ / Σ / Φ', phonetic: 'Omega / Delta / Sigma / Phi', note: 'Classical Greek uppercase letters used across physics and calculus.' },
        { glyph: 'システム', phonetic: 'Shi-su-te-mu (Katakana)', note: 'Japanese Katakana syllabary used for technical and foreign loanwords.' }
      )
    },
    scenarios: new Array(
      {
        prompt: 'SCENARIO 01 // CYRILLIC PHONETIC DECODE: Sound out the Russian word "РЕАКТОР" letter by letter:',
        opts: new Array('REAKTOR (Reactor)', 'PEAKTOP', 'BEAKTOR'),
        ans: 0,
        exp: 'Р=R, Е=E, А=A, К=K, Т=T, О=O, Р=R -> REAKTOR.'
      },
      {
        prompt: 'SCENARIO 02 // HANGUL BLOCK DECODE: Combine initial consonant ㅁ (m) + vertical vowel ㅏ (a) + final consonant ㄴ (n):',
        opts: new Array('만 (man)', '남 (nam)', '문 (mun)'),
        ans: 0,
        exp: 'Initial ㅁ (m) + medial ㅏ (a) + final ㄴ (n) stacks into 만 ("man").'
      }
    )
  }
);

