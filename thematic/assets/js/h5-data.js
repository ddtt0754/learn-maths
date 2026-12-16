/* ============================================================
   专项突破练习 · 在线互动 H5 判分数据
   ------------------------------------------------------------
   每个页面通过 <html data-exam="..."> 对应到下方一份试卷数据。
   字段说明：
     kind    : 'choice' 选择题 | 'fill' 填空题 | 'solve' 解答题
     points  : 本题满分（全部题目满分之和 = 100）
     kp      : 知识点（用于整卷报告的知识点掌握分析）
     answer  : 选择题为字母；填空题/解答题为标准答案
     accept  : 可接受的等价写法（判分时会统一处理全角、空格、×、^、上标等）
     blanks  : 填空题按空顺序排列 [{ answer, accept?, placeholder? }]
     items   : 解答题按小问顺序排列
               { label, points, answer, accept?, hint?, solution }
               多空小问用 fields: [{ label, answer, accept?, placeholder?, suffix? }]
     explain : 选择题/填空题解析
     solution: 解答题各小问的详解
   ============================================================ */
window.H5_EXAM_DATA = {

  /* ==========================================================
     2. 整式的乘法（八上 · 第 16 章 · 20 题 · 100 分）
     ========================================================== */
  'junior-algebra-multiply': {
    name: '整式的乘法 经典/易错/高频卷',
    scope: '八年级上册 · 第 16 章',
    questions: {
      1: {
        kind: 'choice',
        points: 3,
        kp: '同底数幂的乘法',
        answer: 'A',
        explain: '(−a)² = a²，再同底数幂相乘，指数相加：a² · a³ = a⁵。注意 (−a)² 的负号被平方“消掉”了。'
      },
      2: {
        kind: 'choice',
        points: 3,
        kp: '幂的乘方与积的乘方',
        answer: 'B',
        explain: '积的乘方，每个因式分别乘方：(−2)³ = −8，(x²)³ = x⁶，所以结果是 −8x⁶y³。'
      },
      3: {
        kind: 'choice',
        points: 3,
        kp: '同底数幂的乘法',
        answer: 'A',
        explain: '逆用同底数幂的乘法：a^(2m+n) = a^(2m) · a^(n) = (a^(m))² · a^(n) = 2² × 3 = 12。'
      },
      4: {
        kind: 'choice',
        points: 3,
        kp: '单项式乘单项式',
        answer: 'A',
        explain: '先算积的乘方：(2a)² = 4a²；再乘单项式：4a² · (−3a²b) = −12a⁴b。'
      },
      5: {
        kind: 'choice',
        points: 3,
        kp: '单项式乘多项式',
        answer: 'B',
        explain: '−2x 乘多项式的每一项：−2x · x² = −2x³，−2x · (−3x) = +6x²，−2x · 1 = −2x，得 −2x³ + 6x² − 2x。'
      },
      6: {
        kind: 'choice',
        points: 3,
        kp: '多项式乘多项式',
        answer: 'A',
        explain: '(x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15。与 x² + mx + n 比较，得 m = −2，n = −15。'
      },
      7: {
        kind: 'choice',
        points: 3,
        kp: '多项式乘多项式',
        answer: 'A',
        explain: '展开式中 x² 项为 x² · (−2) + px · x = (−2 + p)x²。不含 x² 项，则 −2 + p = 0，所以 p = 2。'
      },
      8: {
        kind: 'choice',
        points: 3,
        kp: '幂的乘方与积的乘方',
        answer: 'A',
        explain: '逆用积的乘方：原式 = (−1/4 × 4)²⁰²⁵ × 4 = (−1)²⁰²⁵ × 4 = −4。'
      },
      9: {
        kind: 'choice',
        points: 3,
        kp: '单项式乘单项式',
        answer: 'B',
        explain: '左边 = a^(m+2)b^(n+1)，与右边比较得 m + 2 = 5，n + 1 = 4，所以 m = 3，n = 3，m + n = 6。'
      },
      10: {
        kind: 'choice',
        points: 3,
        kp: '多项式乘多项式',
        answer: 'A',
        explain: '展开式中 x² 项为 x² · a + 2x · x = (a + 2)x²。由 a + 2 = 5 得 a = 3。'
      },
      11: {
        kind: 'fill',
        points: 3,
        kp: '同底数幂的乘法',
        blanks: [
          {
            answer: 'x^7',
            accept: ['x7', 'x⁷'],
            placeholder: '结果'
          },
          {
            answer: '−a^7',
            accept: ['-a^7', '-a7', '−a⁷'],
            placeholder: '结果'
          }
        ],
        explain: '同底数幂相乘，底数不变、指数相加：x² · x⁵ = x⁷；(−a)³ = −a³，所以 (−a)³ · a⁴ = −a⁷。'
      },
      12: {
        kind: 'fill',
        points: 3,
        kp: '幂的乘方与积的乘方',
        blanks: [
          {
            answer: 'a^6',
            accept: ['a6', 'a⁶'],
            placeholder: '结果'
          },
          {
            answer: '4x^4y^2',
            accept: ['4x4y2', '4x⁴y²'],
            placeholder: '结果'
          }
        ],
        explain: '幂的乘方，底数不变、指数相乘：(a³)² = a⁶；积的乘方每个因式分别乘方：(−2)² = 4，(x²)² = x⁴，得 4x⁴y²。'
      },
      13: {
        kind: 'fill',
        points: 3,
        kp: '同底数幂的乘法',
        blanks: [
          { answer: '40', placeholder: '值' },
          { answer: '4', placeholder: 'm' }
        ],
        explain: '2^(x+3) = 2^(x) · 2³ = 5 × 8 = 40；a^(m) · a² = a^(m+2) = a⁶，所以 m + 2 = 6，m = 4。'
      },
      14: {
        kind: 'fill',
        points: 3,
        kp: '多项式乘多项式',
        blanks: [
          { answer: '4', placeholder: 'a' },
          { answer: '12', placeholder: 'b' }
        ],
        explain: '(x + a)(x + 3) = x² + (a + 3)x + 3a。对比系数得 a + 3 = 7，a = 4；b = 3a = 12。'
      },
      15: {
        kind: 'fill',
        points: 3,
        kp: '化简求值与综合应用',
        blanks: [
          {
            answer: '4x − 13',
            accept: ['4x-13', '-13+4x', '-13 + 4x'],
            placeholder: '结果'
          }
        ],
        explain: '前一部分用平方差：(x + 3)(x − 3) = x² − 9；后一部分用完全平方：(x − 2)² = x² − 4x + 4。相减时注意变号：x² − 9 − x² + 4x − 4 = 4x − 13。'
      },
      16: {
        kind: 'fill',
        points: 3,
        kp: '多项式乘多项式',
        blanks: [
          {
            answer: 'x^6 − 1',
            accept: ['x^6-1', 'x6-1', 'x⁶-1', '-1+x^6'],
            placeholder: '结果'
          }
        ],
        explain: '用 x 乘后面每一项得 x⁶ + x⁵ + x⁴ + x³ + x² + x，用 −1 乘得 −x⁵ − x⁴ − x³ − x² − x − 1，中间各项全部抵消，结果 = x⁶ − 1。'
      },
      17: {
        kind: 'solve',
        points: 12,
        kp: '单项式乘多项式',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '−6a^3 + 2a^2 − 4a',
            accept: ['-6a^3+2a^2-4a', '-6a3+2a2-4a'],
            solution: '−2a 分别乘各项：−2a · 3a² = −6a³，−2a · (−a) = 2a²，−2a · 2 = −4a，所以原式 = −6a³ + 2a² − 4a。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '−x^3 − 3x^2',
            accept: ['-x^3-3x^2', '-x3-3x2', '-3x^2-x^3'],
            solution: '2x(x² − 3x) = 2x³ − 6x²，−3x²(x − 1) = −3x³ + 3x²，合并得 −x³ − 3x²。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '3a',
            solution: '3a(a² − 2a + 1) = 3a³ − 6a² + 3a，a²(3a − 6) = 3a³ − 6a²，两式相减，三次项与二次项都抵消，得 3a。'
          }
        ]
      },
      18: {
        kind: 'solve',
        points: 12,
        kp: '多项式乘多项式',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: 'x^3 − x^2 − 5x + 2',
            accept: ['x^3-x^2-5x+2', 'x3-x2-5x+2'],
            solution: 'x · (x² − 3x + 1) = x³ − 3x² + x，2 · (x² − 3x + 1) = 2x² − 6x + 2，合并得 x³ − x² − 5x + 2。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '2a^2 + 5ab − 3b^2',
            accept: ['2a^2+5ab-3b^2', '2a2+5ab-3b2'],
            solution: '2a · a = 2a²，2a · 3b = 6ab，−b · a = −ab，−b · 3b = −3b²，合并得 2a² + 5ab − 3b²。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '2x^3 + x^2 − 5x + 2',
            accept: ['2x^3+x^2-5x+2', '2x3+x2-5x+2'],
            solution: '2x(x² + x − 2) = 2x³ + 2x² − 4x，−1 · (x² + x − 2) = −x² − x + 2，合并得 2x³ + x² − 5x + 2。'
          }
        ]
      },
      19: {
        kind: 'solve',
        points: 14,
        kp: '化简求值与综合应用',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              {
                label: '化简结果',
                answer: 'x^2 − 7x + 4',
                accept: ['x^2-7x+4', 'x2-7x+4', 'x²-7x+4'],
                placeholder: '结果'
              },
              { label: '当 x = −1 时的值', answer: '12', placeholder: '值' }
            ],
            solution: '原式 = 2(x² − 1) + (x² − 4x + 4) − (2x² + 3x − 2) = 2x² − 2 + x² − 4x + 4 − 2x² − 3x + 2 = x² − 7x + 4。当 x = −1 时，原式 = (−1)² − 7 × (−1) + 4 = 12。'
          },
          {
            label: '（2）',
            points: 6,
            answer: '14',
            solution: '(x + 2)(y + 2) = xy + 2x + 2y + 4 = xy + 2(x + y) + 4 = 2 + 2 × 4 + 4 = 14。'
          }
        ]
      },
      20: {
        kind: 'solve',
        points: 14,
        kp: '化简求值与综合应用',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              {
                label: '面积表达式（化简后）',
                answer: '3a^2 − ab − 2b^2',
                accept: ['3a^2-ab-2b^2', '3a2-ab-2b2', '3a²-ab-2b²'],
                suffix: 'm²',
                placeholder: '式子'
              },
              {
                label: '当 a = 4，b = 1 时的面积',
                answer: '42',
                suffix: 'm²',
                placeholder: '面积'
              }
            ],
            solution: '① 面积 = (3a + 2b)(a − b) = 3a² − 3ab + 2ab − 2b² = 3a² − ab − 2b²（m²）。② 当 a = 4，b = 1 时，面积 = 3 × 4² − 4 × 1 − 2 × 1² = 48 − 4 − 2 = 42（m²）。'
          },
          {
            label: '（2）',
            points: 6,
            answer: '2047',
            solution: '因为 (2 − 1)(1 + 2 + 2² + … + 2¹⁰) = 2¹¹ − 1，而 2 − 1 = 1，所以原式 = 2¹¹ − 1 = 2048 − 1 = 2047。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     3. 因式分解（八上 · 第 17 章 · 20 题 · 100 分）
     ========================================================== */
  'junior-factorization': {
    name: '因式分解 经典/易错/高频卷',
    scope: '八年级上册 · 第 17 章',
    questions: {
      1: {
        kind: 'choice',
        points: 3,
        kp: '因式分解的概念',
        answer: 'B',
        explain: '因式分解是把一个多项式化成几个整式的积的形式。A、D 是整式乘法，C 的右边不是积的形式，只有 B 正确。'
      },
      2: {
        kind: 'choice',
        points: 3,
        kp: '提公因式法',
        answer: 'A',
        explain: '公因式是 4ab，首项为负，先提出 −4ab：−4a²b ÷ (−4ab) = a，8ab² ÷ (−4ab) = −2b，所以原式 = −4ab(a − 2b)。'
      },
      3: {
        kind: 'choice',
        points: 3,
        kp: '公式法分解',
        answer: 'A',
        explain: '写成 16 − x² = 4² − x²，用平方差公式得 (4 − x)(4 + x)。注意 (x − 4)(x + 4) = x² − 16，与原式互为相反数。'
      },
      4: {
        kind: 'choice',
        points: 3,
        kp: '公式法分解',
        answer: 'A',
        explain: '先提公因式 −2 得 −2(a² − 2a + 1)，再用完全平方公式得 −2(a − 1)²。C 没有分解彻底。'
      },
      5: {
        kind: 'choice',
        points: 3,
        kp: '十字相乘法',
        answer: 'A',
        explain: '找两个数，积为 6、和为 5，这两个数是 2 和 3，所以 x² + 5x + 6 = (x + 2)(x + 3)。'
      },
      6: {
        kind: 'choice',
        points: 3,
        kp: '分组分解与添拆项',
        answer: 'A',
        explain: '分组提公因式：前两项 a(a − b)，后两项 (a − b)，原式 = a(a − b) + (a − b) = (a − b)(a + 1)。'
      },
      7: {
        kind: 'choice',
        points: 3,
        kp: '分组分解与添拆项',
        answer: 'A',
        explain: '后三项提出负号凑完全平方：x² − (y² + 2y + 1) = x² − (y + 1)²，再用平方差公式得 (x − y − 1)(x + y + 1)。'
      },
      8: {
        kind: 'choice',
        points: 3,
        kp: '十字相乘法',
        answer: 'A',
        explain: '(x + 3)(x + n) = x² + (n + 3)x + 3n。对比常数项：3n = −6，n = −2；所以 m = n + 3 = 1。'
      },
      9: {
        kind: 'choice',
        points: 3,
        kp: '公式法分解',
        answer: 'A',
        explain: '先用完全平方公式：原式 = (a² − b²)²，再用平方差公式并把平方分配到每个因式，得 (a − b)²(a + b)²。'
      },
      10: {
        kind: 'choice',
        points: 3,
        kp: '因式分解的应用',
        answer: 'A',
        explain: '先提公因式：x²y − xy² = xy(x − y) = 2 × 3 = 6。'
      },
      11: {
        kind: 'fill',
        points: 3,
        kp: '提公因式法',
        blanks: [
          {
            answer: '3x(x − 2)',
            accept: ['3x(x-2)'],
            placeholder: '结果'
          },
          {
            answer: '−2a(a − 2b)',
            accept: ['-2a(a-2b)'],
            placeholder: '结果'
          }
        ],
        explain: '3x² − 6x 的公因式是 3x，得 3x(x − 2)；−2a² + 4ab 的公因式是 −2a，得 −2a(a − 2b)。'
      },
      12: {
        kind: 'fill',
        points: 3,
        kp: '公式法分解',
        blanks: [
          {
            answer: '(a − 4)(a + 4)',
            accept: ['(a-4)(a+4)', '(a+4)(a-4)'],
            placeholder: '结果'
          },
          {
            answer: '(x + 3)^2',
            accept: ['(x+3)^2', '(x+3)2', '(x+3)²'],
            placeholder: '结果'
          }
        ],
        explain: 'a² − 16 = a² − 4² = (a − 4)(a + 4)；x² + 6x + 9 = (x + 3)²。'
      },
      13: {
        kind: 'fill',
        points: 3,
        kp: '十字相乘法',
        blanks: [
          {
            answer: '(x − 3)(x − 4)',
            accept: ['(x-3)(x-4)', '(x-4)(x-3)'],
            placeholder: '结果'
          },
          {
            answer: '(x + 4)(x − 2)',
            accept: ['(x+4)(x-2)', '(x-2)(x+4)'],
            placeholder: '结果'
          }
        ],
        explain: 'x² − 7x + 12：两数积为 12、和为 −7，取 −3 和 −4，得 (x − 3)(x − 4)；x² + 2x − 8：两数积为 −8、和为 2，取 4 和 −2，得 (x + 4)(x − 2)。'
      },
      14: {
        kind: 'fill',
        points: 3,
        kp: '分组分解与添拆项',
        blanks: [
          {
            answer: '(a + b)(a − b + 1)',
            accept: ['(a+b)(a-b+1)', '(a-b+1)(a+b)'],
            placeholder: '结果'
          },
          {
            answer: '(m + n)(m − n + 3)',
            accept: ['(m+n)(m-n+3)', '(m-n+3)(m+n)'],
            placeholder: '结果'
          }
        ],
        explain: 'a² − b² + a + b = (a + b)(a − b) + (a + b) = (a + b)(a − b + 1)；m² − n² + 3m + 3n = (m + n)(m − n) + 3(m + n) = (m + n)(m − n + 3)。'
      },
      15: {
        kind: 'fill',
        points: 3,
        kp: '因式分解的应用',
        blanks: [
          { answer: '12', placeholder: '值' },
          { answer: '10', placeholder: '值' }
        ],
        explain: 'x²y + xy² = xy(x + y) = 3 × 4 = 12；x² + y² = (x + y)² − 2xy = 16 − 6 = 10。'
      },
      16: {
        kind: 'fill',
        points: 3,
        kp: '分组分解与添拆项',
        blanks: [
          {
            answer: '(x^2 + 2x + 2)(x^2 − 2x + 2)',
            accept: [
              '(x^2+2x+2)(x^2-2x+2)',
              '(x^2-2x+2)(x^2+2x+2)',
              '(x2+2x+2)(x2-2x+2)'
            ],
            placeholder: '结果'
          }
        ],
        explain: '添项拆项：x⁴ + 4 = x⁴ + 4x² + 4 − 4x² = (x² + 2)² − (2x)² = (x² + 2x + 2)(x² − 2x + 2)。'
      },
      17: {
        kind: 'solve',
        points: 12,
        kp: '公式法分解',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '3(a − 2)(a + 2)',
            accept: ['3(a-2)(a+2)', '3(a+2)(a-2)'],
            solution: '先提公因式 3 得 3(a² − 4)，再用平方差公式得 3(a − 2)(a + 2)。'
          },
          {
            label: '（2）',
            points: 4,
            answer: 'xy(x − y)^2',
            accept: ['xy(x-y)^2', 'xy(x-y)2'],
            solution: '先提公因式 xy 得 xy(x² − 2xy + y²)，再用完全平方公式得 xy(x − y)²。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '(a + b − 2c)^2',
            accept: ['(a+b-2c)^2', '(a+b-2c)2'],
            solution: '把 (a + b) 看成整体：原式 = (a + b)² − 2 · (a + b) · 2c + (2c)² = (a + b − 2c)²。'
          }
        ]
      },
      18: {
        kind: 'solve',
        points: 12,
        kp: '十字相乘法',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '(x + 2)(x + 5)',
            accept: ['(x+2)(x+5)', '(x+5)(x+2)'],
            solution: '两数积为 10、和为 7，取 2 和 5，得 (x + 2)(x + 5)。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '(x − 6)(x + 1)',
            accept: ['(x-6)(x+1)', '(x+1)(x-6)'],
            solution: '两数积为 −6、和为 −5，取 −6 和 1，得 (x − 6)(x + 1)。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '2(x − 1)(x − 3)',
            accept: ['2(x-1)(x-3)', '2(x-3)(x-1)'],
            solution: '先提公因式 2 得 2(x² − 4x + 3)，再用十字相乘法得 2(x − 1)(x − 3)。'
          }
        ]
      },
      19: {
        kind: 'solve',
        points: 14,
        kp: '因式分解的应用',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              { label: '2025² − 2024 × 2026', answer: '1', placeholder: '结果' },
              { label: '34² + 34 × 32 + 16²', answer: '2500', placeholder: '结果' }
            ],
            solution: '2024 × 2026 = (2025 − 1)(2025 + 1) = 2025² − 1，所以原式 = 1；34² + 34 × 32 + 16² = 34² + 2 × 34 × 16 + 16² = (34 + 16)² = 50² = 2500。'
          },
          {
            label: '（2）',
            points: 6,
            answer: '8',
            solution: '原式 = ab(a² + ab + b²)。a² + b² = (a + b)² − 2ab = 9 − 2 = 7，所以 a² + ab + b² = 7 + 1 = 8，原式 = 1 × 8 = 8。'
          }
        ]
      },
      20: {
        kind: 'solve',
        points: 14,
        kp: '分组分解与添拆项',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              {
                label: 'x² − 4y² + 2x + 4y',
                answer: '(x + 2y)(x − 2y + 2)',
                accept: ['(x+2y)(x-2y+2)', '(x-2y+2)(x+2y)'],
                placeholder: '结果'
              },
              {
                label: '(x² + 1)² − 4x²',
                answer: '(x + 1)^2(x − 1)^2',
                accept: [
                  '(x+1)^2(x-1)^2',
                  '(x+1)2(x-1)2',
                  '(x-1)^2(x+1)^2',
                  '(x^2+2x+1)(x^2-2x+1)',
                  '(x^2-1)^2',
                  '(x2-1)2'
                ],
                placeholder: '结果'
              }
            ],
            solution: 'x² − 4y² + 2x + 4y = (x + 2y)(x − 2y) + 2(x + 2y) = (x + 2y)(x − 2y + 2)；(x² + 1)² − 4x² = (x² + 1 + 2x)(x² + 1 − 2x) = (x + 1)²(x − 1)²。'
          },
          {
            label: '（2）',
            points: 6,
            answer: '1',
            solution: '配方得 (x² − 4x + 4) + (y² + 6y + 9) = 0，即 (x − 2)² + (y + 3)² = 0。由非负数的和为 0 得 x = 2，y = −3，所以 x + y = −1，(x + y)²⁰²⁶ = (−1)²⁰²⁶ = 1。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     4. 分数的意义和性质 · 期末高频卷（五下 · 20 题 · 100 分）
     ========================================================== */
  'primary-fraction-meaning': {
    name: '分数的意义和性质 经典/易错/高频卷',
    scope: '五年级下册 · 第 4 单元',
    questions: {
      '1': {
        kind: 'choice', points: 3, kp: '分数的意义', answer: 'D',
        explain: '求每段是全长的几分之几，要把绳子全长看作单位“1”，平均分成 5 段，每段占 1÷5=1/5，与总长 3 米无关。“每段长 3/5 米”是具体长度，不要混淆。'
      },
      '2': {
        kind: 'choice', points: 3, kp: '分数的意义', answer: 'A',
        explain: '分数单位是 1/8，说明分母是 8；真分数要求分子小于分母，最大是 7/8，选 A。'
      },
      '3': {
        kind: 'choice', points: 3, kp: '分数的基本性质', answer: 'C',
        explain: '5/7 的分子加上 10 得 15，相当于分子乘 3；要使分数大小不变，分母也要乘 3：7×3=21，所以分母应加上 21−7=14，选 C。'
      },
      '4': {
        kind: 'choice', points: 3, kp: '分数与小数互化', answer: 'B',
        explain: '7/8 是最简分数，分母 8=2³ 只含质因数 2，能化成有限小数 0.875；5/6、4/9、3/7 的分母都含 2 和 5 以外的质因数，不能化成有限小数。'
      },
      '5': {
        kind: 'choice', points: 3, kp: '分数大小比较', answer: 'D',
        explain: '大于 1/5 而小于 1/3 的分数有无数个，例如把分子分母同时乘 10 后，在 2/10 与 3/10 之间可以找到许多分数，选 D。'
      },
      '6': {
        kind: 'choice', points: 3, kp: '分数的基本性质', answer: 'A',
        explain: '分子不变，分母缩小到原来的 1/2，分数值反而扩大到原来的 2 倍，选 A。'
      },
      '7': {
        kind: 'choice', points: 3, kp: '假分数与带分数', answer: 'B',
        explain: '3又3/4=(3×4+3)/4=15/4，选 B。'
      },
      '8': {
        kind: 'choice', points: 3, kp: '约分与通分', answer: 'C',
        explain: '12/18 的分子分母同时除以最大公因数 6，得 2/3，选 C。'
      },
      '9': {
        kind: 'choice', points: 3, kp: '分数的基本性质', answer: 'B',
        explain: '9/12 的分子分母同时除以 3 得 3/4；6/9=2/3，12/15=4/5，15/16 已是最简分数，都不等于 3/4，选 B。'
      },
      '10': {
        kind: 'choice', points: 3, kp: '分数大小比较', answer: 'A',
        explain: '通分成分母 24：3/4=18/24，5/8=15/24，7/12=14/24，2/3=16/24，最大的是 3/4，选 A。'
      },
      '11': {
        kind: 'fill', points: 3, kp: '分数的意义',
        blanks: [
          { answer: '1/8', placeholder: '几分之几' },
          { answer: '5/8', accept: ['5/8米', '5/8m'], placeholder: '长度' }
        ],
        explain: '每份占全长的 1÷8=1/8；每份长 5÷8=5/8（米）。分率与具体长度要区分。'
      },
      '12': {
        kind: 'fill', points: 3, kp: '分数的意义',
        blanks: [
          { answer: '1/5', placeholder: '分数单位' },
          { answer: '22', placeholder: '个数' },
          { answer: '22/5', accept: ['22/5', '4又2/5'], placeholder: '假分数' }
        ],
        explain: '4又2/5=(4×5+2)/5=22/5，分母是 5，分数单位是 1/5，含有 22 个 1/5，化成假分数是 22/5。'
      },
      '13': {
        kind: 'fill', points: 3, kp: '分数与除法',
        blanks: [
          { answer: '7/8', placeholder: '商' },
          { answer: '1/8', placeholder: '分数单位' },
          { answer: '假', accept: ['假', '假分数', '假分'], placeholder: '真/假' }
        ],
        explain: '7÷8=7/8，分数单位是 1/8；8÷7=8/7，分子大于分母，是假分数。'
      },
      '14': {
        kind: 'fill', points: 3, kp: '分数与除法',
        blanks: [
          { answer: '2/3', placeholder: '最简分数' },
          { answer: '3/4', placeholder: '最简分数' }
        ],
        explain: '1 时=60 分，40 分=40/60 时=2/3 时；1 千克=1000 克，750 克=750/1000 千克=3/4 千克。'
      },
      '15': {
        kind: 'fill', points: 3, kp: '分数大小比较',
        blanks: [
          { answer: '3/4', accept: ['3/4', '0.75'], placeholder: '最大' },
          { answer: '5/7', placeholder: '第二' },
          { answer: '0.7', accept: ['0.7', '7/10'], placeholder: '第三' },
          { answer: '11/16', placeholder: '最小' }
        ],
        explain: '3/4=0.75，5/7≈0.714，11/16=0.6875，所以从大到小排列：3/4 ＞ 5/7 ＞ 0.7 ＞ 11/16。'
      },
      '16': {
        kind: 'fill', points: 3, kp: '分数的基本性质',
        blanks: [{ answer: '18/27', placeholder: '原分数' }],
        explain: '约分后是 2/3，说明原分数的分子占 2 份、分母占 3 份，共 5 份，5 份对应 45，每份是 9；原分子 2×9=18，分母 3×9=27，原分数是 18/27（45 是 5 的倍数，也可直接用 45÷5=9）。'
      },
      '17': {
        kind: 'solve', points: 12, kp: '分数与除法',
        items: [
          {
            label: '（1）', points: 4,
            fields: [
              { label: '每人分得', answer: '3/5', accept: ['3/5', '3/5块'], placeholder: '分数', suffix: '块' },
              { label: '占这些月饼的', answer: '1/5', placeholder: '分数' }
            ],
            solution: '3 块月饼平均分给 5 人，每人 3÷5=3/5（块）；把 3 块月饼看作单位“1”，每人占 1÷5=1/5。'
          },
          {
            label: '（2）', points: 4,
            fields: [
              { label: '23 ÷ 7 =', answer: '3又2/7', accept: ['3又2/7', '23/7'], placeholder: '带分数' },
              { label: '9 ÷ 4 =', answer: '2又1/4', accept: ['2又1/4', '9/4'], placeholder: '带分数' }
            ],
            solution: '23÷7=23/7=3又2/7；9÷4=9/4=2又1/4。'
          },
          {
            label: '（3）', points: 4, answer: '30/54',
            solution: '约分后是 5/9，设原分子为 5k、原分母为 9k，则 9k−5k=4k=24，k=6，原分数为 (5×6)/(9×6)=30/54。'
          }
        ]
      },
      '18': {
        kind: 'solve', points: 12, kp: '约分与通分',
        items: [
          {
            label: '（1）', points: 4,
            fields: [
              { label: '36/48 =', answer: '3/4', placeholder: '最简分数' },
              { label: '65/91 =', answer: '5/7', placeholder: '最简分数' }
            ],
            solution: '36 和 48 同时除以 12 得 3/4；65 和 91 同时除以 13 得 5/7。'
          },
          {
            label: '（2）', points: 4,
            fields: [
              { label: '5/12 与 7/18：', answer: '＞', accept: ['>', '5/12>7/18', '15/36>14/36'], placeholder: '填 ＞ ＜ 或 ＝' },
              { label: '4/15 与 5/18：', answer: '＜', accept: ['<', '4/15<5/18', '24/90<25/90'], placeholder: '填 ＞ ＜ 或 ＝' }
            ],
            solution: '5/12=15/36，7/18=14/36，所以 5/12 ＞ 7/18；4/15=24/90，5/18=25/90，所以 4/15 ＜ 5/18。'
          },
          {
            label: '（3）', points: 4, answer: '0.4 ＞ 3/8 ＞ 7/20',
            accept: ['0.4>3/8>7/20', '2/5>3/8>7/20', '0.4>0.375>7/20', '0.4>0.375>0.35', '2/5>0.375>7/20', '0.4>0.375>0.35'],
            hint: '从大到小排列，用 ＞ 连接',
            solution: '0.4=2/5，7/20=0.35，3/8=0.375，所以从大到小排列：0.4 ＞ 3/8 ＞ 7/20。'
          }
        ]
      },
      '19': {
        kind: 'solve', points: 14, kp: '分数与除法',
        items: [
          {
            label: '（1）', points: 8,
            fields: [
              { label: '① 女生人数是男生人数的', answer: '7/6', accept: ['7/6', '1又1/6'], placeholder: '几分之几' },
              { label: '② 男生人数占全班人数的', answer: '6/13', placeholder: '几分之几' }
            ],
            solution: '① 28÷24=28/24=7/6（即 1又1/6）；② 全班 24+28=52（人），24÷52=24/52=6/13。'
          },
          {
            label: '（2）', points: 6,
            fields: [
              { label: '1.2 化成分数 =', answer: '6/5', accept: ['6/5', '12/10'], placeholder: '分数' },
              { label: '化成带分数 =', answer: '1又1/5', accept: ['1又1/5'], placeholder: '带分数' }
            ],
            solution: '1.2=12/10=6/5，6/5=1又1/5。'
          }
        ]
      },
      '20': {
        kind: 'solve', points: 14, kp: '分数的基本性质',
        items: [
          {
            label: '（1）', points: 7, answer: '7', hint: '填这个数',
            solution: '设同时加上的数为 x，则 (5+x)/(9+x)=3/4，交叉相乘得 4(5+x)=3(9+x)，20+4x=27+3x，解得 x=7。检验：(5+7)/(9+7)=12/16=3/4。'
          },
          {
            label: '（2）', points: 7, answer: '21/35',
            solution: '约分后是 3/5，设原分子为 3k、原分母为 5k，则 3k+5k=56，k=7，原分数为 21/35。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     5. 分数的意义与加减法 专项练习（五下 · 10 题 · 100 分）
     ========================================================== */
  'primary-fraction-addsub': {
    name: '分数的意义与加减法 经典/易错/高频卷',
    scope: '五年级下册 · 第 4 单元 + 第 6 单元',
    questions: {
      '1': {
        kind: 'choice', points: 5, kp: '分数的基本性质', answer: 'D',
        explain: 'A 少了“0 除外”，同时乘或除以 0 没有意义；B 中假分数可以等于 1，如 3/3；C 中分子分母是相同的质数时不是最简分数，如 3/3；D 正确，分母是 8 的最大真分数是 7/8。'
      },
      '2': {
        kind: 'choice', points: 5, kp: '约分与通分', answer: 'D',
        explain: '18/24=3/4，17/51=1/3，21/28=3/4，都可以继续约分；15/28 的分子分母只有公因数 1，已经是最简分数，选 D。'
      },
      '3': {
        kind: 'choice', points: 5, kp: '分数与除法', answer: 'B',
        explain: '1 时=60 分，25 分=25/60 时，分子分母同时除以 5 得 5/12 时，选 B。'
      },
      '4': {
        kind: 'choice', points: 5, kp: '分数加减法', answer: 'A',
        explain: '把 1 看成 8/8，并把 1/4 通分为 2/8：1−3/8−1/4=8/8−3/8−2/8=3/8，选 A。'
      },
      '5': {
        kind: 'fill', points: 5, kp: '分数的基本性质',
        blanks: [
          { answer: '9', placeholder: '分子' },
          { answer: '20', placeholder: '分母' }
        ],
        explain: '依据分数的基本性质：3/4 的分子分母同乘 3 得 9/12；同乘 5 得 15/20。'
      },
      '6': {
        kind: 'fill', points: 5, kp: '分数大小比较',
        blanks: [
          { answer: '＞', accept: ['>'], placeholder: '＞＜＝' },
          { answer: '＝', accept: ['=', '等于'], placeholder: '＞＜＝' },
          { answer: '＞', accept: ['>'], placeholder: '＞＜＝' }
        ],
        explain: '5/8=0.625，大于 0.6；7/20=35/100=0.35，等于 0.35；4/9≈0.444，大于 0.4。分数与小数比较，一般先把分数化成小数。'
      },
      '7': {
        kind: 'fill', points: 5, kp: '分数加减法',
        blanks: [{ answer: '2', placeholder: '结果' }],
        explain: '用加法交换律、结合律把同分母的放在一起：(5/7+2/7)+(3/8+5/8)=1+1=2。'
      },
      '8': {
        kind: 'solve', points: 15, kp: '分数加减法',
        items: [
          { label: '（1）', points: 5, answer: '5/9', solution: '同分母分数相加减，分母不变、分子相加减：7/9−4/9+2/9=(7−4+2)/9=5/9。' },
          { label: '（2）', points: 5, answer: '1/4', solution: '先算括号：1/3+1/4=4/12+3/12=7/12；再算 5/6−7/12=10/12−7/12=3/12=1/4。' },
          { label: '（3）', points: 5, answer: '5/8', solution: '通分成分母 24：7/8−5/12+1/6=21/24−10/24+4/24=15/24=5/8。' }
        ]
      },
      '9': {
        kind: 'solve', points: 20, kp: '约分与通分',
        items: [
          {
            label: '（1）', points: 6,
            fields: [
              { label: '24/36 =', answer: '2/3', placeholder: '最简分数' },
              { label: '45/60 =', answer: '3/4', placeholder: '最简分数' },
              { label: '39/65 =', answer: '3/5', placeholder: '最简分数' }
            ],
            solution: '24/36 同时除以 12 得 2/3；45/60 同时除以 15 得 3/4；39/65 同时除以 13 得 3/5。'
          },
          {
            label: '（2）', points: 14,
            fields: [
              { label: '3/7 与 4/9：', answer: '＜', accept: ['<', '3/7<4/9', '27/63<28/63'], placeholder: '填 ＞ ＜ 或 ＝' },
              { label: '5/8 与 7/12：', answer: '＞', accept: ['>', '5/8>7/12', '15/24>14/24'], placeholder: '填 ＞ ＜ 或 ＝' }
            ],
            solution: '3/7=27/63，4/9=28/63，所以 3/7 ＜ 4/9；5/8=15/24，7/12=14/24，所以 5/8 ＞ 7/12。'
          }
        ]
      },
      '10': {
        kind: 'solve', points: 30, kp: '分数加减法',
        items: [
          {
            label: '（1）', points: 12,
            fields: [
              { label: '两天一共看了全书的', answer: '5/8', placeholder: '几分之几' },
              { label: '还剩全书的', answer: '3/8', placeholder: '几分之几' }
            ],
            solution: '1/4+3/8=2/8+3/8=5/8，两天共看了全书的 5/8；1−5/8=3/8，还剩全书的 3/8 没有看。（240 页是多余条件：问题问的是占全书的几分之几。）'
          },
          {
            label: '（2）', points: 18,
            fields: [
              { label: '① 第二次用去全长的', answer: '3/20', placeholder: '几分之几' },
              { label: '② 两次用完后还剩全长的', answer: '9/20', placeholder: '几分之几' }
            ],
            solution: '① 2/5−1/4=8/20−5/20=3/20；② 1−2/5−3/20=20/20−8/20−3/20=9/20。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     6. 小数的意义和性质 · 期末高频卷（四下 · 20 题 · 100 分）
     ========================================================== */
  'primary-decimal-meaning': {
    name: '小数的意义和性质 经典/易错/高频卷',
    scope: '四年级下册 · 第 4 单元',
    questions: {
      '1': {
        kind: 'choice', points: 3, kp: '小数的近似数', answer: 'C',
        explain: '精确到百分位要看千分位上的 5，向百分位进 1：2.99 进 1 得 3.00。近似数末尾的 0 不能去掉，它表示精确到百分位，所以不能写成 3。'
      },
      '2': {
        kind: 'choice', points: 3, kp: '小数的意义', answer: 'A',
        explain: '3597.05 中的 3 在百位上，表示 3 个百；5369.74 中的 3 在千位，6542.03 中的 3 在百分位，1783.21 中的 3 在十位。'
      },
      '3': {
        kind: 'choice', points: 3, kp: '小数的意义', answer: 'B',
        explain: '5 个十是 50，5 个十分之一是 0.5，合起来写作 50.5。'
      },
      '4': {
        kind: 'choice', points: 3, kp: '小数的意义', answer: 'C',
        explain: '整数部分的 8 在个位，表示 8 个一；小数部分的 8 在百分位，表示 8 个 0.01。0.08÷8=0.01，所以小数部分的 8 是整数部分 8 的 1/100。'
      },
      '5': {
        kind: 'choice', points: 3, kp: '小数的性质', answer: 'C',
        explain: '小数的性质：小数末尾添上 0 或去掉 0，大小不变。3.50=3.5；3.05、30.5、0.035 中的 0 都不在小数末尾，去掉后大小会改变。'
      },
      '6': {
        kind: 'choice', points: 3, kp: '小数的性质', answer: 'B',
        explain: '计数单位是百分之一就是两位小数。不改变大小，在 12 的右下角点上小数点并添上两个 0，得 12.00。'
      },
      '7': {
        kind: 'choice', points: 3, kp: '小数点移动', answer: 'C',
        explain: '0.682 去掉小数点变成 682，小数点向右移动了三位，相当于扩大到原来的 1000 倍。'
      },
      '8': {
        kind: 'choice', points: 3, kp: '小数的近似数', answer: 'B',
        explain: '保留两位小数要看千分位。“四舍”得到 5.80 时千分位最大填 4，所以这个三位小数最大是 5.804；5.795 是“五入”得到 5.80 的最小值，5.809 保留两位小数约是 5.81。'
      },
      '9': {
        kind: 'choice', points: 3, kp: '小数的大小比较', answer: 'A',
        explain: '大于 0.7 且小于 0.8 的两位小数是 0.71、0.72、…、0.79，共 9 个。如果题目不限制位数，如 0.701 等就有无数个，要注意审题。'
      },
      '10': {
        kind: 'choice', points: 3, kp: '小数点移动', answer: 'B',
        explain: '1 吨=1000 千克，是 100 千克的 10 倍，碾米 70×10=700（千克）。也可以先求 1 千克碾米 70÷100=0.7（千克），再算 0.7×1000=700（千克）。'
      },
      '11': {
        kind: 'fill', points: 3, kp: '小数的意义',
        blanks: [
          { answer: '36', placeholder: '个数' },
          { answer: '25', placeholder: '个数' },
          { answer: '8', placeholder: '个数' }
        ],
        explain: '0.36 的计数单位是 0.01，有 36 个 0.01；0.025 的计数单位是 0.001，有 25 个 0.001；0.8 的计数单位是 0.1，有 8 个 0.1。'
      },
      '12': {
        kind: 'fill', points: 3, kp: '小数的读写',
        blanks: [
          { answer: '46.05', placeholder: '写作' },
          { answer: '四十六点零五', placeholder: '读作' }
        ],
        explain: '4 个十是 40，6 个一是 6，5 个百分之一是 0.05，合起来是 46.05。读小数时整数部分按整数的方法读，小数点读“点”，小数部分依次读出每个数字，读作四十六点零五。'
      },
      '13': {
        kind: 'fill', points: 3, kp: '小数与单位换算',
        blanks: [
          { answer: '305', placeholder: '厘米' },
          { answer: '4.5', placeholder: '元' },
          { answer: '600', placeholder: '克' }
        ],
        explain: '1 米=100 厘米，3.05×100=305；5 角=0.5 元，4 元 5 角=4.5 元；1 千克=1000 克，0.6×1000=600。'
      },
      '14': {
        kind: 'fill', points: 3, kp: '小数的大小比较',
        blanks: [
          { answer: '＜', accept: ['<'], placeholder: '＞＜＝' },
          { answer: '＝', accept: ['='], placeholder: '＞＜＝' },
          { answer: '＞', accept: ['>'], placeholder: '＞＜＝' }
        ],
        explain: '比较小数先比整数部分，再依次比较十分位、百分位……4.38 的十分位是 3，小于 4.4 的 4，所以 4.38＜4.4；0.75 与 0.750 大小相等；6.09 与 6.009 的十分位都是 0，百分位 9＞0，所以 6.09＞6.009。'
      },
      '15': {
        kind: 'fill', points: 3, kp: '小数的近似数',
        blanks: [
          { answer: '4.99', placeholder: '两位小数' },
          { answer: '5.0', placeholder: '十分位' },
          { answer: '5', placeholder: '整数' }
        ],
        explain: '4.987 保留两位小数看千分位 7，向百分位进 1 得 4.99；精确到十分位看百分位 8，向十分位进 1 得 5.0，末尾的 0 不能去掉；保留整数看十分位 9，向个位进 1 得 5。'
      },
      '16': {
        kind: 'fill', points: 3, kp: '小数的近似数',
        blanks: [
          { answer: '3.64', placeholder: '最大' },
          { answer: '3.55', placeholder: '最小' }
        ],
        explain: '用“四舍”得到 3.6 的两位小数中，最大是 3.64；“五入”得到 3.6 的两位小数中，最小是 3.55（3.54 保留一位小数约是 3.5）。'
      },
      '17': {
        kind: 'solve', points: 12, kp: '小数的性质',
        items: [
          {
            label: '（1）', points: 4,
            fields: [
              { label: '最大的两位小数', answer: '85.30', placeholder: '两位小数' },
              { label: '最小的两位小数', answer: '30.58', placeholder: '两位小数' }
            ],
            solution: '四个数字都要用上。整数部分取最大的两个数字 8 和 5，小数部分取 3 和 0，得到最大的两位小数 85.30（末尾的 0 不能丢，否则只是一位小数）；整数部分取最小的两个数字 3 和 0，小数部分取 5 和 8，得到最小的两位小数 30.58。'
          },
          {
            label: '（2）', points: 4,
            fields: [
              { label: '0.5 =', answer: '0.50', placeholder: '两位小数' },
              { label: '3.2 =', answer: '3.20', placeholder: '两位小数' },
              { label: '10 =', answer: '10.00', placeholder: '两位小数' }
            ],
            solution: '依据小数的性质，在小数的末尾添上 0，小数的大小不变：0.5=0.50，3.2=3.20，10=10.00。'
          },
          {
            label: '（3）', points: 4,
            fields: [
              { label: '0.730 =', answer: '0.73', placeholder: '最简' },
              { label: '10.020 =', answer: '10.02', placeholder: '最简' },
              { label: '5.600 =', answer: '5.6', placeholder: '最简' }
            ],
            solution: '去掉小数末尾的 0，大小不变：0.730=0.73，10.020=10.02，5.600=5.6。注意 10.020 十位上的 0 不在小数末尾，不能去掉。'
          }
        ]
      },
      '18': {
        kind: 'solve', points: 12, kp: '小数点移动',
        items: [
          {
            label: '（1）', points: 4,
            fields: [
              { label: '0.56 扩大到原来的 100 倍', answer: '56', placeholder: '结果' },
              { label: '3.2 缩小到原来的 1/100', answer: '0.032', placeholder: '结果' },
              { label: '0.04 的小数点向右移动三位', answer: '40', placeholder: '结果' }
            ],
            solution: '0.56 的小数点向右移动两位得 56；3.2 的小数点向左移动两位得 0.032；0.04 的小数点向右移动三位得 40。'
          },
          {
            label: '（2）', points: 4,
            fields: [
              { label: '345600 人 =', answer: '34.56', suffix: '万人', placeholder: '结果' },
              { label: '630000000 元 =', answer: '6.3', suffix: '亿元', placeholder: '结果' },
              { label: '128000 =', answer: '12.8', suffix: '万', placeholder: '结果' }
            ],
            solution: '345600=34.56 万；630000000=6.3 亿；128000=12.8 万。改写时先找到万位或亿位，在右下角点上小数点，再写上“万”或“亿”字。'
          },
          {
            label: '（3）', points: 4, answer: '0.5', hint: '填原来的数',
            solution: '小数点向右移动两位，这个数就扩大到原来的 100 倍，比原来的数大 100−1=99 倍。原来的数是 49.5÷99=0.5。检验：0.5×100=50，50−0.5=49.5。'
          }
        ]
      },
      '19': {
        kind: 'solve', points: 14, kp: '小数与单位换算',
        items: [
          {
            label: '（1）', points: 8, answer: '420', accept: ['420', '420千克', '420kg'], suffix: '千克', hint: '填榨油质量',
            solution: '1 吨=1000 千克，1000÷100=10，1 吨是 100 千克的 10 倍，可榨油 42×10=420（千克）。也可以先求 1 千克芝麻榨油 42÷100=0.42（千克），再算 0.42×1000=420（千克）。'
          },
          {
            label: '（2）', points: 6,
            fields: [
              { label: '最大是', answer: '6.49', placeholder: '两位小数' },
              { label: '最小是', answer: '5.50', accept: ['5.5', '5.50'], placeholder: '两位小数' }
            ],
            solution: '保留整数看十分位。用“四舍”得到 6 的两位小数中最大的是 6.49；用“五入”得到 6 的两位小数中最小的是 5.50（5.49 保留整数约是 5）。5.50 写作 5.50，不能写成 5.5 了事。'
          }
        ]
      },
      '20': {
        kind: 'solve', points: 14, kp: '小数点移动',
        items: [
          {
            label: '（1）', points: 7,
            fields: [
              { label: '甲数', answer: '1.5', placeholder: '小数' },
              { label: '乙数', answer: '15', placeholder: '小数' }
            ],
            solution: '甲数的小数点向右移动一位（扩大到原来的 10 倍）与乙数相等，所以乙数是甲数的 10 倍。把甲数看作 1 份，乙数就是 10 份，一共 11 份对应 16.5，甲数 16.5÷11=1.5，乙数 1.5×10=15。'
          },
          {
            label: '（2）', points: 7,
            fields: [
              { label: '能组成', answer: '6', suffix: '个', placeholder: '个数' },
              { label: '最大的与最小的相差', answer: '59.4', placeholder: '相差多少' }
            ],
            solution: '一位小数的小数部分占一个数字，整数部分占两个数字，三个数字全排列共 6 种：25.8、28.5、52.8、58.2、82.5、85.2，共 6 个。最大的是 85.2，最小的是 25.8，相差 85.2−25.8=59.4。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     7. 百分数的认识 · 期末高频卷（六上 · 20 题 · 100 分）
     ========================================================== */
  'primary-percent': {
    name: '百分数的认识 经典/易错/高频卷',
    scope: '六年级上册 · 第 6 单元',
    questions: {
      '1': {
        kind: 'choice', points: 3, kp: '百分数与小数互化', answer: 'A',
        explain: '小数化百分数：小数点向右移动两位，同时添上百分号。0.75 的小数点右移两位得 75，添上百分号是 75%。'
      },
      '2': {
        kind: 'choice', points: 3, kp: '百分数与分数互化', answer: 'C',
        explain: '5/8=5÷8=0.625=62.5%（或 5/8=(5×12.5)/(8×12.5)=62.5/100=62.5%）。'
      },
      '3': {
        kind: 'choice', points: 3, kp: '百分数大小比较', answer: 'A',
        explain: '统一化成小数比较：0.8=0.8，85%=0.85，7/8=0.875，0.86=0.86，最小的数是 0.8。'
      },
      '4': {
        kind: 'choice', points: 3, kp: '百分率', answer: 'C',
        explain: '盐水的质量是 400+100=500（克），含盐率=盐的质量÷盐水的质量=100÷500=20%。注意除数不是水的质量 400 克。'
      },
      '5': {
        kind: 'choice', points: 3, kp: '百分率', answer: 'B',
        explain: '出勤率=出勤人数÷全班人数=48÷50=96%。'
      },
      '6': {
        kind: 'choice', points: 3, kp: '百分数解决问题', answer: 'B',
        explain: '涨价后的价格是 200×(1+10%)=220（元），再降价后的价格是 220×(1−10%)=198（元）。两次变化的单位“1”不同，现价比原价低 2 元。'
      },
      '7': {
        kind: 'choice', points: 3, kp: '百分数解决问题', answer: 'A',
        explain: '降价的幅度=降低的钱数÷原价=(100−80)÷100=20%。单位“1”是原价 100 元。'
      },
      '8': {
        kind: 'choice', points: 3, kp: '百分数解决问题', answer: 'B',
        explain: '把乙数看作单位“1”（即 100%），甲数就是 1+25%=125%，乙数是甲数的 100%÷125%=0.8=80%。'
      },
      '9': {
        kind: 'choice', points: 3, kp: '百分率', answer: 'B',
        explain: '糖水被喝去半杯时，其中的糖和水都按同样的比例减少，糖与水的比不变，所以剩下糖水的含糖率仍然是 10%。'
      },
      '10': {
        kind: 'choice', points: 3, kp: '百分数的意义', answer: 'B',
        explain: '8.5% 写成小数是 0.085，去掉百分号后变成 8.5，8.5 是 0.085 的 100 倍，所以这个数扩大到原来的 100 倍。反过来，添上百分号就缩小到原来的 1/100。'
      },
      '11': {
        kind: 'fill', points: 3, kp: '百分数与小数互化',
        blanks: [
          { answer: '35', placeholder: '百分号前' },
          { answer: '120', placeholder: '百分号前' },
          { answer: '0.04', placeholder: '小数' }
        ],
        explain: '0.35×100%=35%；1.2×100%=120%；4%÷100=0.04（百分数化小数，去掉百分号并把小数点向左移动两位）。'
      },
      '12': {
        kind: 'fill', points: 3, kp: '百分数与分数互化',
        blanks: [
          { answer: '50', placeholder: '百分号前' },
          { answer: '75', placeholder: '百分号前' },
          { answer: '12.5', placeholder: '百分号前' }
        ],
        explain: '1/2=0.5=50%；3/4=0.75=75%；1/8=0.125=12.5%。'
      },
      '13': {
        kind: 'fill', points: 3, kp: '百分数的读写',
        blanks: [
          { answer: '7%', accept: ['7%', '7％'], placeholder: '百分数' },
          { answer: '百分之三点六', placeholder: '读作' }
        ],
        explain: '百分之七写作 7%；3.6% 读作百分之三点六，读百分数时先读“百分之”，再读百分号前面的数。'
      },
      '14': {
        kind: 'fill', points: 3, kp: '百分数解决问题',
        blanks: [
          { answer: '62.5', placeholder: '百分号前' },
          { answer: '160', placeholder: '百分号前' },
          { answer: '37.5', placeholder: '百分号前' }
        ],
        explain: '50÷80=62.5%；80÷50=160%；50 比 80 少 (80−50)÷80=30÷80=37.5%。前两问的单位“1”不同，第三问以 80 为单位“1”。'
      },
      '15': {
        kind: 'fill', points: 3, kp: '百分率',
        blanks: [
          { answer: '98', placeholder: '百分号前' },
          { answer: '2', placeholder: '百分号前' }
        ],
        explain: '合格率=196÷200=98%；不合格率=(200−196)÷200=4÷200=2%，也可以用 1−98%=2%。'
      },
      '16': {
        kind: 'fill', points: 3, kp: '百分数解决问题',
        blanks: [
          { answer: '30', placeholder: '页数' },
          { answer: '90', placeholder: '页数' }
        ],
        explain: '第一天看了 120×25%=120×0.25=30（页），还剩 120−30=90（页）。'
      },
      '17': {
        kind: 'solve', points: 12, kp: '百分数与小数互化',
        items: [
          {
            label: '（1）', points: 4,
            fields: [
              { label: '0.45 =', answer: '45%', placeholder: '百分数' },
              { label: '1.08 =', answer: '108%', placeholder: '百分数' },
              { label: '0.006 =', answer: '0.6%', placeholder: '百分数' }
            ],
            solution: '小数化百分数：小数点向右移动两位并添上百分号。0.45=45%，1.08=108%，0.006=0.6%。'
          },
          {
            label: '（2）', points: 4,
            fields: [
              { label: '62% =', answer: '0.62', placeholder: '小数' },
              { label: '125% =', answer: '1.25', placeholder: '小数' },
              { label: '4.5% =', answer: '0.045', placeholder: '小数' }
            ],
            solution: '百分数化小数：去掉百分号并把小数点向左移动两位。62%=0.62，125%=1.25，4.5%=0.045。'
          },
          {
            label: '（3）', points: 4, answer: '0.85＜85.5%＜0.86＜7/8',
            accept: ['0.85<85.5%<0.86<7/8', '0.85<0.855<0.86<0.875', '0.85＜0.855＜0.86＜0.875'],
            hint: '用 ＜ 从小到大连接',
            solution: '都化成小数：7/8=0.875，85.5%=0.855，0.86=0.86，0.85=0.85。因为 0.85＜0.855＜0.86＜0.875，所以 0.85＜85.5%＜0.86＜7/8。'
          }
        ]
      },
      '18': {
        kind: 'solve', points: 12, kp: '百分率',
        items: [
          {
            label: '（1）', points: 4,
            fields: [
              { label: '① 男生人数是女生人数的', answer: '125%', placeholder: '百分数' },
              { label: '② 女生人数比男生少', answer: '20%', placeholder: '百分数' }
            ],
            solution: '① 25÷20=125%；② 女生比男生少 (25−20)÷25=5÷25=20%，这里以男生人数为单位“1”。'
          },
          {
            label: '（2）', points: 4, answer: '96%', accept: ['96%', '96％'], hint: '填出勤率',
            solution: '出勤率=出勤人数÷全班人数=48÷50=96%。'
          },
          {
            label: '（3）', points: 4, answer: '95%', accept: ['95%', '95％'], hint: '填成活率',
            solution: '树的总数是 95+5=100（棵），成活率=成活棵数÷总棵数=95÷100=95%。'
          }
        ]
      },
      '19': {
        kind: 'solve', points: 14, kp: '百分数解决问题',
        items: [
          {
            label: '（1）', points: 8, answer: '40', accept: ['40', '40页'], suffix: '页', hint: '填第二天看的页数',
            solution: '第一天看了 160×20%=32（页）；第二天比第一天多 25%，是 32×(1+25%)=32×1.25=40（页）。'
          },
          {
            label: '（2）', points: 6, answer: '150', accept: ['150', '150千米', '150km'], suffix: '千米', hint: '填全程',
            solution: '已经行了全程的 40%，还剩全程的 1−40%=60%，全程是 90÷60%=90÷0.6=150（千米）。'
          }
        ]
      },
      '20': {
        kind: 'solve', points: 14, kp: '百分数解决问题',
        items: [
          {
            label: '（1）', points: 7,
            fields: [
              { label: '六（1）班', answer: '40', suffix: '人', placeholder: '人数' },
              { label: '六（2）班', answer: '50', suffix: '人', placeholder: '人数' }
            ],
            solution: '把六（2）班人数看作单位“1”，两班总人数相当于六（2）班的 1+80%=180%，六（2）班有 90÷180%=90÷1.8=50（人），六（1）班有 90−50=40（人）。'
          },
          {
            label: '（2）', points: 7,
            fields: [
              { label: '甲数是乙数的', answer: '125%', placeholder: '百分数' },
              { label: '乙数比甲数少', answer: '20%', placeholder: '百分数' }
            ],
            solution: '把乙数看作 100，甲数就是 100×(1+25%)=125，甲数是乙数的 125÷100=125%；乙数比甲数少 (125−100)÷125=25÷125=20%。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     8. 小数的加法和减法 · 经典/易错/高频卷（四下 · 20 题 · 100 分）
     ========================================================== */
  'primary-decimal-addsub': {
    name: '小数的加法和减法 经典/易错/高频卷',
    scope: '四年级下册 · 第 6 单元',
    questions: {
      1: {
        kind: 'choice',
        points: 3,
        kp: '小数加减法的笔算',
        answer: 'B',
        explain: '列竖式时小数点对齐，也就是相同数位对齐：6.5 看成 6.50，6.50 + 12.38 = 18.88。不能把末位对齐，也不能把 6.5 写成 0.65。'
      },
      2: {
        kind: 'choice',
        points: 3,
        kp: '小数加减法的笔算',
        answer: 'C',
        explain: '求比一个数多几的数用加法：8.6 + 1.75 = 10.35，其中 8.6 可以补 0 看成 8.60 再算。6.85 是 8.6 − 1.75 的差，别把“多”看成“少”。'
      },
      3: {
        kind: 'choice',
        points: 3,
        kp: '小数加减法的笔算',
        answer: 'A',
        explain: '整数减小数，把 10 写成 10.0，10.0 − 3.6 = 6.4。十分位 0 减 6 不够减，要从个位借 1，别算成 7.4 或 6.04。'
      },
      4: {
        kind: 'choice',
        points: 3,
        kp: '小数加减简便运算',
        answer: 'A',
        explain: '连续减去两个数，等于减去这两个数的和：12.7 − 3.8 − 2.2 = 12.7 − (3.8 + 2.2) = 12.7 − 6 = 6.7。括号里是加号，别写成减号。'
      },
      5: {
        kind: 'choice',
        points: 3,
        kp: '小数加减法的笔算',
        answer: 'B',
        explain: '被减数增加 2.5，差就增加 2.5；减数减少 2.5，差又增加 2.5。一共增加 2.5 + 2.5 = 5。'
      },
      6: {
        kind: 'choice',
        points: 3,
        kp: '用小数计算',
        answer: 'C',
        explain: '3 米 45 厘米 = 3.45 米，2 米 8 厘米 = 2.08 米（8 厘米是 0.08 米，不是 0.8 米），3.45 + 2.08 = 5.53（米）。'
      },
      7: {
        kind: 'choice',
        points: 3,
        kp: '小数加减法的笔算',
        answer: 'A',
        explain: '一个加数增加 1.8，和增加 1.8；另一个加数减少 0.9，和减少 0.9。15.6 + 1.8 − 0.9 = 16.5。'
      },
      8: {
        kind: 'choice',
        points: 3,
        kp: '小数加减简便运算',
        answer: 'D',
        explain: '3 − (0.9 + 0.99 + 0.999) = (1 − 0.9) + (1 − 0.99) + (1 − 0.999) = 0.1 + 0.01 + 0.001 = 0.111。也可以直接相加得 2.889，再用 3 − 2.889 = 0.111。'
      },
      9: {
        kind: 'choice',
        points: 3,
        kp: '小数加减法的应用',
        answer: 'B',
        explain: '3.54 比 3.45 多了 0.09，从错误结果里减去多加的 0.09：10.1 − 0.09 = 10.01。也可以先求另一个加数 10.1 − 3.54 = 6.56，再算 6.56 + 3.45 = 10.01。'
      },
      10: {
        kind: 'choice',
        points: 3,
        kp: '小数加减法的应用',
        answer: 'C',
        explain: '减少的质量就是一半水的质量：12.5 − 6.8 = 5.7（千克），原来水重 5.7 × 2 = 11.4（千克）。5.7 千克只是一半水，不能当作答案。'
      },
      11: {
        kind: 'fill',
        points: 3,
        kp: '小数加减法的笔算',
        blanks: [
          { answer: '1.2', placeholder: '和' },
          { answer: '0.64', placeholder: '差' },
          { answer: '10', placeholder: '和' }
        ],
        explain: '0.7 + 0.5 = 1.2；1 − 0.36 = 0.64；4.5 + 5.5 = 10。'
      },
      12: {
        kind: 'fill',
        points: 3,
        kp: '小数加减法的笔算',
        blanks: [
          { answer: '10.4', placeholder: '被减数' },
          { answer: '4.45', placeholder: '加数' },
          { answer: '4.55', placeholder: '加数' }
        ],
        explain: '求被减数用加法：5.8 + 4.6 = 10.4；求另一个加数用减法：8.2 − 3.75 = 4.45；7 − 2.45 = 4.55。'
      },
      13: {
        kind: 'fill',
        points: 3,
        kp: '小数加减法的笔算',
        blanks: [
          {
            answer: '＝',
            accept: ['='],
            placeholder: '＞＜＝'
          },
          {
            answer: '＜',
            accept: ['<'],
            placeholder: '＞＜＝'
          },
          {
            answer: '＞',
            accept: ['>'],
            placeholder: '＞＜＝'
          }
        ],
        explain: '先分别算出结果再比较：6.2 + 3.8 = 10，两边相等；8.7 − 2.9 = 5.8 ＜ 5.9；4.5 + 1.6 = 6.1，4.5 + 1.3 = 5.8，6.1 ＞ 5.8。'
      },
      14: {
        kind: 'fill',
        points: 3,
        kp: '用小数计算',
        blanks: [
          { answer: '7.65', placeholder: '米' },
          { answer: '4.5', placeholder: '千克' },
          { answer: '10.4', placeholder: '元' }
        ],
        explain: '4 米 5 厘米 = 4.05 米，3 米 60 厘米 = 3.60 米，4.05 + 3.60 = 7.65（米）；4 千克 500 克 = 4.5 千克，9 − 4.5 = 4.5（千克）；5 元 8 角 = 5.8 元，4 元 6 角 = 4.6 元，5.8 + 4.6 = 10.4（元）。'
      },
      15: {
        kind: 'fill',
        points: 3,
        kp: '小数加减法的笔算',
        blanks: [
          { answer: '11.3', placeholder: '另一个加数' },
          { answer: '3.7', placeholder: '差' }
        ],
        explain: '另一个加数 = 18.9 − 7.6 = 11.3；两个数的差 = 11.3 − 7.6 = 3.7。'
      },
      16: {
        kind: 'fill',
        points: 3,
        kp: '小数加减法的笔算',
        blanks: [
          { answer: '13.2', placeholder: '被减数' },
          { answer: '8.4', placeholder: '减数' }
        ],
        explain: '因为 被减数 = 减数 + 差，所以 被减数 + 减数 + 差 = 被减数 × 2 = 26.4，被减数 = 26.4 ÷ 2 = 13.2；减数 = 13.2 − 4.8 = 8.4。'
      },
      17: {
        kind: 'solve',
        points: 12,
        kp: '小数加减简便运算',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '14.58',
            solution: '先算 3.76 + 6.24 = 10，再加 4.58：10 + 4.58 = 14.58。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '8.4',
            solution: '连续减去两个数等于减去这两个数的和：18.4 − (5.6 + 4.4) = 18.4 − 10 = 8.4。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '10.2',
            solution: '先算括号：9.8 + 5.6 = 15.4，25.6 − 15.4 = 10.2。也可以去括号：25.6 − 5.6 − 9.8 = 20 − 9.8 = 10.2。'
          }
        ]
      },
      18: {
        kind: 'solve',
        points: 12,
        kp: '小数加减法的笔算',
        items: [
          {
            label: '（1）',
            points: 4,
            fields: [
              { label: '（　）− 6.4 = 7.6', answer: '14' },
              { label: '4.5 + （　）= 10.2', answer: '5.7' },
              { label: '（　）+ 3.56 = 9', answer: '5.44' }
            ],
            solution: '（　）− 6.4 = 7.6，被减数 = 7.6 + 6.4 = 14；4.5 + （　）= 10.2，加数 = 10.2 − 4.5 = 5.7；9 − 3.56 = 5.44。'
          },
          {
            label: '（2）',
            points: 4,
            fields: [
              { label: '5 元 8 角 + 4 元 6 角 =', answer: '10.4', suffix: '元' },
              { label: '8 米 − 3 米 25 厘米 =', answer: '4.75', suffix: '米' },
              { label: '7 吨 400 千克 + 2 吨 600 千克 =', answer: '10', suffix: '吨' }
            ],
            solution: '5.8 + 4.6 = 10.4（元）；8 − 3.25 = 4.75（米）；7.4 + 2.6 = 10（吨）。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '4.9',
            hint: '填正确结果',
            solution: '把减号看成加号，说明“这个数 + 3.85 = 12.6”，这个数是 12.6 − 3.85 = 8.75；正确结果是 8.75 − 3.85 = 4.9。'
          }
        ]
      },
      19: {
        kind: 'solve',
        points: 14,
        kp: '小数加减法的应用',
        items: [
          {
            label: '（1）',
            points: 8,
            answer: '8.65',
            accept: ['8.65元'],
            suffix: '元',
            hint: '填找回的钱数',
            solution: '50 − 28.6 = 21.4（元），21.4 − 12.75 = 8.65（元）。也可以先算一共花了 28.6 + 12.75 = 41.35（元），再算 50 − 41.35 = 8.65（元）。'
          },
          {
            label: '（2）',
            points: 6,
            fields: [
              { label: '两次共用去', answer: '6.2', suffix: '米' },
              { label: '还剩', answer: '3.8', suffix: '米' }
            ],
            solution: '第二次用去 2.8 + 0.6 = 3.4（米），两次共用去 2.8 + 3.4 = 6.2（米），还剩 10 − 6.2 = 3.8（米）。'
          }
        ]
      },
      20: {
        kind: 'solve',
        points: 14,
        kp: '小数加减法的应用',
        items: [
          {
            label: '（1）',
            points: 7,
            fields: [
              { label: '油重', answer: '14', suffix: '千克' },
              { label: '桶重', answer: '1.2', suffix: '千克' }
            ],
            solution: '倒出的一半油重 15.2 − 8.2 = 7（千克），原来油重 7 × 2 = 14（千克），桶重 15.2 − 14 = 1.2（千克）。'
          },
          {
            label: '（2）',
            points: 7,
            answer: '2.3',
            suffix: '米',
            hint: '填水深',
            solution: '插在淤泥中的部分长 1.6 − 0.7 = 0.9（米），池塘水深 4.8 − 1.6 − 0.9 = 2.3（米）。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     9. 小数乘法 · 经典/易错/高频卷（五上 · 20 题 · 100 分）
     ========================================================== */
  'primary-decimal-mul': {
    name: '小数乘法 经典/易错/高频卷',
    scope: '五年级上册 · 第 1 单元',
    questions: {
      1: {
        kind: 'choice',
        points: 3,
        kp: '小数乘法的笔算',
        answer: 'B',
        explain: '因数 0.15 是两位小数，8 是整数，积的小数位数等于两个因数小数位数之和，所以从 120 的右边起数出两位点上小数点，得 1.20，即 1.2。'
      },
      2: {
        kind: 'choice',
        points: 3,
        kp: '小数乘法的笔算',
        answer: 'D',
        explain: '32 × 5 = 160，两个因数一共有 1 + 1 = 2 位小数，从 160 的右边起数出两位点上小数点得 1.60，去掉末尾的 0 是 1.6。'
      },
      3: {
        kind: 'choice',
        points: 3,
        kp: '因数与积的变化规律',
        answer: 'A',
        explain: '0.36 和 2.5 一共有 2 + 1 = 3 位小数，从 900 的右边起数出三位点上小数点得 0.900，即 0.9。'
      },
      4: {
        kind: 'choice',
        points: 3,
        kp: '因数与积的变化规律',
        answer: 'C',
        explain: '4.8 相同，另一个因数 1.1 最大，积也最大：4.8 × 1.1 = 5.28；乘 0.9、0.99 的积都比 4.8 小，乘 1 的积等于 4.8。'
      },
      5: {
        kind: 'choice',
        points: 3,
        kp: '因数与积的变化规律',
        answer: 'B',
        explain: '一个数（0 除外）乘小于 1 的数，积比原来的数小；乘大于 1 的数，积比原来的数大。0.8 ＜ 1，所以积小于这个数。'
      },
      6: {
        kind: 'choice',
        points: 3,
        kp: '小数乘法简便运算',
        answer: 'D',
        explain: '把 8.8 拆成 8 × 1.1：0.125 × 8 × 1.1 = 1 × 1.1 = 1.1。0.125 × 8 = 1 是常用的凑整组合。'
      },
      7: {
        kind: 'choice',
        points: 3,
        kp: '积的近似数',
        answer: 'C',
        explain: '3.45 × 0.6 = 2.07，保留一位小数看百分位上的 7，向十分位进 1 得 2.1。2.07 是精确值，2.0 是把百分位舍去的结果。'
      },
      8: {
        kind: 'choice',
        points: 3,
        kp: '小数乘法的应用',
        answer: 'A',
        explain: '8.5 × 2.4 = 20.4（元）。85 × 24 = 2040，两个因数共有两位小数，积是 20.40，末尾的 0 可以去掉。'
      },
      9: {
        kind: 'choice',
        points: 3,
        kp: '小数乘法的应用',
        answer: 'B',
        explain: '前 1 小时收 5 元；超过 2.5 − 1 = 1.5（小时），不足 1 小时按 1 小时计算，要按 2 小时收费：2 × 2.5 = 5（元）。一共 5 + 5 = 10（元）。'
      },
      10: {
        kind: 'choice',
        points: 3,
        kp: '小数乘法简便运算',
        answer: 'D',
        explain: '把 8.8 拆成 8 × 1.1，1.25 × 8 = 10，10 × 1.1 = 11。也可以 8.8 × 1.25 = 8.8 × 1 + 8.8 × 0.25 = 8.8 + 2.2 = 11。'
      },
      11: {
        kind: 'fill',
        points: 3,
        kp: '小数乘法的笔算',
        blanks: [
          { answer: '2.8', placeholder: '积' },
          { answer: '10', placeholder: '积' },
          { answer: '0.54', placeholder: '积' }
        ],
        explain: '0.4 × 7 = 2.8；1.25 × 8 = 10；0.6 × 0.9 = 0.54（6 × 9 = 54，积是两位小数）。'
      },
      12: {
        kind: 'fill',
        points: 3,
        kp: '因数与积的变化规律',
        blanks: [
          { answer: '4.14', placeholder: '积' },
          { answer: '4.14', placeholder: '积' },
          { answer: '0.414', placeholder: '积' }
        ],
        explain: '看两个因数一共有几位小数：1.8 × 2.3 共两位，积是 4.14；0.18 × 23 共两位，积是 4.14；1.8 × 0.23 共三位，积是 0.414。'
      },
      13: {
        kind: 'fill',
        points: 3,
        kp: '小数乘法的笔算',
        blanks: [
          { answer: '3.9', placeholder: '积' },
          { answer: '0.08', placeholder: '积' },
          { answer: '4.86', placeholder: '积' }
        ],
        explain: '2.6 × 1.5 = 3.90 = 3.9；0.32 × 0.25 = 0.0800 = 0.08（位数不够要在前面补 0）；4.05 × 1.2 = 4.860 = 4.86。'
      },
      14: {
        kind: 'fill',
        points: 3,
        kp: '积的近似数',
        blanks: [
          { answer: '1.476', placeholder: '积' },
          { answer: '1.48', placeholder: '两位小数' },
          { answer: '1.5', placeholder: '十分位' }
        ],
        explain: '3.28 × 0.45 = 1.476。保留两位小数看千分位上的 6，向百分位进 1 得 1.48；精确到十分位看百分位上的 7，向十分位进 1 得 1.5。'
      },
      15: {
        kind: 'fill',
        points: 3,
        kp: '因数与积的变化规律',
        blanks: [
          {
            answer: '＜',
            accept: ['<'],
            placeholder: '＞＜＝'
          },
          {
            answer: '＞',
            accept: ['>'],
            placeholder: '＞＜＝'
          },
          {
            answer: '＜',
            accept: ['<'],
            placeholder: '＞＜＝'
          }
        ],
        explain: '4.5 × 0.9 = 4.05 ＜ 4.5；1.8 × 1.2 = 2.16 ＞ 1.8；3.6 × 0.8 = 2.88，3.6 × 1.2 = 4.32，2.88 ＜ 4.32。一个数（0 除外）乘小于 1 的数积变小，乘大于 1 的数积变大。'
      },
      16: {
        kind: 'fill',
        points: 3,
        kp: '因数与积的变化规律',
        blanks: [
          { answer: '240', placeholder: '积' },
          { answer: '2400', placeholder: '积' },
          { answer: '24', placeholder: '积' }
        ],
        explain: '一个因数扩大 10 倍，积扩大 10 倍：24 × 10 = 240；两个因数都扩大 10 倍，积扩大 10 × 10 = 100 倍：24 × 100 = 2400；一个因数扩大 10 倍、另一个因数缩小到原来的 1/10，积不变，仍是 24。'
      },
      17: {
        kind: 'solve',
        points: 12,
        kp: '小数乘法的笔算',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '5.4',
            solution: '36 × 15 = 540，两个因数一共有两位小数，积是 5.40，即 5.4。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '0.098',
            solution: '28 × 35 = 980，两个因数一共有四位小数，积是 0.0980，即 0.098。积的小数位数不够时，要在前面补 0。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '9.72',
            solution: '405 × 24 = 9720，两个因数一共有三位小数，积是 9.720，即 9.72。'
          }
        ]
      },
      18: {
        kind: 'solve',
        points: 12,
        kp: '小数乘法简便运算',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '0.36',
            solution: '先算 0.25 × 0.4 = 0.1，再算 0.1 × 3.6 = 0.36。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '11',
            solution: '用乘法分配律：2.5 × 4 + 2.5 × 0.4 = 10 + 1 = 11。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '360',
            solution: '3.6 × 99 + 3.6 × 1 = 3.6 × (99 + 1) = 3.6 × 100 = 360。'
          }
        ]
      },
      19: {
        kind: 'solve',
        points: 14,
        kp: '小数乘法的应用',
        items: [
          {
            label: '（1）',
            points: 8,
            answer: '9.6',
            accept: ['9.6元'],
            suffix: '元',
            hint: '填找回的钱数',
            solution: '8.5 × 2.4 = 20.4（元），30 − 20.4 = 9.6（元）。'
          },
          {
            label: '（2）',
            points: 6,
            fields: [
              { label: '面积', answer: '1', suffix: '平方米' },
              { label: '需要', answer: '45', suffix: '元' }
            ],
            solution: '1.25 × 0.8 = 1（平方米），1 × 45 = 45（元）。'
          }
        ]
      },
      20: {
        kind: 'solve',
        points: 14,
        kp: '小数乘法的应用',
        items: [
          {
            label: '（1）',
            points: 7,
            answer: '15.2',
            accept: ['15.2元'],
            suffix: '元',
            hint: '填车费',
            solution: '超出 6.4 − 3 = 3.4（km），不足 1 km 按 1 km 计算，按 4 km 收费：4 × 1.8 = 7.2（元）；再加起步价 8 元，共 8 + 7.2 = 15.2（元）。'
          },
          {
            label: '（2）',
            points: 7,
            answer: '36',
            hint: '填正确的积',
            solution: '把 3.6 看成 36，所得的积比正确的积多了 36 − 3.6 = 32.4（倍的原数），所以这个数是 324 ÷ 32.4 = 10，正确的积是 3.6 × 10 = 36。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     10. 小数除法 · 经典/易错/高频卷（五上 · 20 题 · 100 分）
     ========================================================== */
  'primary-decimal-div': {
    name: '小数除法 经典/易错/高频卷',
    scope: '五年级上册 · 第 3 单元',
    questions: {
      1: {
        kind: 'choice',
        points: 3,
        kp: '小数除法计算',
        answer: 'C',
        explain: '先按 72 ÷ 6 = 12 算，商的小数点要和被除数 7.2 的小数点对齐，得 1.2。'
      },
      2: {
        kind: 'choice',
        points: 3,
        kp: '小数除法计算',
        answer: 'A',
        explain: '除数和被除数同时乘 10，转化成 3.6 ÷ 9 = 0.4。'
      },
      3: {
        kind: 'choice',
        points: 3,
        kp: '小数除法计算',
        answer: 'B',
        explain: '除数 0.21 是两位小数，把它的小数点向右移动两位变成 21，被除数 1.47 的小数点也同时向右移动两位变成 147，相当于同时乘 100。'
      },
      4: {
        kind: 'choice',
        points: 3,
        kp: '商的变化规律',
        answer: 'D',
        explain: '被除数都是 6.3，除数越小商越大。0.7 ＜ 0.9 ＜ 1 ＜ 1.2，所以 6.3 ÷ 0.7 = 9 最大。'
      },
      5: {
        kind: 'choice',
        points: 3,
        kp: '循环小数',
        answer: 'A',
        explain: '循环小数 3.4545… 的小数部分从第一位起“45”依次不断重复出现，循环节是 45。'
      },
      6: {
        kind: 'choice',
        points: 3,
        kp: '商的近似数',
        answer: 'B',
        explain: '1.7 ÷ 3 = 0.5666…，保留两位小数看千分位上的 6，向百分位进 1 得 0.57。'
      },
      7: {
        kind: 'choice',
        points: 3,
        kp: '小数除法的应用',
        answer: 'B',
        explain: '25 ÷ 2.2 ≈ 11.36，剩下的布不够再做一件，用“去尾法”取整数，最多做 11 件。'
      },
      8: {
        kind: 'choice',
        points: 3,
        kp: '小数除法的应用',
        answer: 'D',
        explain: '60 ÷ 4.5 ≈ 13.33，13 个油桶只能装 58.5 千克，剩下的油还需要 1 个油桶，用“进一法”取整数，至少需要 14 个。'
      },
      9: {
        kind: 'choice',
        points: 3,
        kp: '商的变化规律',
        answer: 'A',
        explain: '被除数不变，除数缩小到原来的 1/10，商反而扩大到原来的 10 倍。例如 6 ÷ 6 = 1，除数缩小到原来的 1/10 后 6 ÷ 0.6 = 10。'
      },
      10: {
        kind: 'choice',
        points: 3,
        kp: '商的变化规律',
        answer: 'C',
        explain: '除以 0.25 相当于乘 4：6 ÷ 0.25 = 6 × 4 = 24。也可以把除数转化成整数：600 ÷ 25 = 24。'
      },
      11: {
        kind: 'fill',
        points: 3,
        kp: '小数除法计算',
        blanks: [
          { answer: '1.2', placeholder: '商' },
          { answer: '0.6', placeholder: '商' },
          { answer: '5', placeholder: '商' }
        ],
        explain: '4.8 ÷ 4 = 1.2；0.36 ÷ 0.6 = 3.6 ÷ 6 = 0.6；2.5 ÷ 0.5 = 25 ÷ 5 = 5。'
      },
      12: {
        kind: 'fill',
        points: 3,
        kp: '小数除法计算',
        blanks: [
          { answer: '35', placeholder: '被除数' },
          { answer: '5', placeholder: '商' }
        ],
        explain: '除数 0.7 变成 7，小数点向右移动一位；被除数 3.5 的小数点也向右移动一位变成 35。35 ÷ 7 = 5。'
      },
      13: {
        kind: 'fill',
        points: 3,
        kp: '商的近似数',
        blanks: [
          { answer: '3.8', placeholder: '一位小数' },
          { answer: '3.83', placeholder: '两位小数' },
          { answer: '1.6', placeholder: '一位小数' }
        ],
        explain: '4.6 ÷ 1.2 = 3.8333…，保留一位小数看百分位上的 3，得 3.8；保留两位小数看千分位上的 3，得 3.83。9.4 ÷ 6 = 1.5666…，保留一位小数看百分位上的 6，向十分位进 1 得 1.6。'
      },
      14: {
        kind: 'fill',
        points: 3,
        kp: '循环小数',
        blanks: [
          { answer: '36', placeholder: '循环节' },
          { answer: '0.36', placeholder: '两位小数' }
        ],
        explain: '4 ÷ 11 = 0.3636…，循环节是 36；保留两位小数看千分位上的 3，舍去得 0.36。'
      },
      15: {
        kind: 'fill',
        points: 3,
        kp: '商的变化规律',
        blanks: [
          {
            answer: '＞',
            accept: ['>'],
            placeholder: '＞＜＝'
          },
          {
            answer: '＜',
            accept: ['<'],
            placeholder: '＞＜＝'
          },
          {
            answer: '＞',
            accept: ['>'],
            placeholder: '＞＜＝'
          }
        ],
        explain: '6.8 ÷ 0.9 ≈ 7.56 ＞ 6.8（除数小于 1，商大于被除数）；5.4 ÷ 1.2 = 4.5 ＜ 5.4；3.6 ÷ 0.4 = 9，3.6 × 0.4 = 1.44，9 ＞ 1.44。'
      },
      16: {
        kind: 'fill',
        points: 3,
        kp: '商的变化规律',
        blanks: [
          { answer: '3.5', placeholder: '商' },
          { answer: '3.5', placeholder: '商' },
          { answer: '35', placeholder: '商' }
        ],
        explain: '前两题被除数和除数同时缩小到原来的 1/10、1/100，商不变，都是 3.5；8.4 ÷ 0.24 转化成 840 ÷ 24，商是 35。'
      },
      17: {
        kind: 'solve',
        points: 12,
        kp: '小数除法计算',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '36',
            solution: '把除数 0.35 的小数点向右移动两位变成 35，被除数 12.6 也同时向右移动两位变成 1260，1260 ÷ 35 = 36。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '16',
            solution: '除数和被除数同时乘 100，转化成 240 ÷ 15 = 16。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '7.8',
            solution: '除数和被除数同时乘 100，转化成 93.6 ÷ 12 = 7.8。'
          }
        ]
      },
      18: {
        kind: 'solve',
        points: 12,
        kp: '小数除法计算',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '7',
            hint: '填这个数',
            solution: '已知一个数的 0.6 倍是 4.2，求这个数用除法：4.2 ÷ 0.6 = 7。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '21',
            hint: '填倍数',
            solution: '求一个数是另一个数的多少倍用除法：18.9 ÷ 0.9 = 189 ÷ 9 = 21。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '6',
            hint: '填乙数',
            solution: '甲数是乙数的 1.2 倍，求乙数用除法：7.2 ÷ 1.2 = 6。'
          }
        ]
      },
      19: {
        kind: 'solve',
        points: 14,
        kp: '小数除法的应用',
        items: [
          {
            label: '（1）',
            points: 8,
            answer: '17',
            suffix: '套',
            hint: '填套数',
            solution: '38 ÷ 2.2 ≈ 17.27，剩下的布不够再做一套，用“去尾法”取整数，最多可以做 17 套。'
          },
          {
            label: '（2）',
            points: 6,
            answer: '4',
            suffix: '辆',
            hint: '填辆数',
            solution: '48 ÷ 13 ≈ 3.69，3 辆车只能坐 39 人，余下的 9 人还需要 1 辆车，用“进一法”取整数，至少需要租 4 辆。'
          }
        ]
      },
      20: {
        kind: 'solve',
        points: 14,
        kp: '小数除法的应用',
        items: [
          {
            label: '（1）',
            points: 7,
            answer: '0.54',
            suffix: '公顷',
            hint: '填公顷数',
            solution: '4.05 ÷ 3 = 1.35（公顷），1.35 ÷ 2.5 = 0.54（公顷）。也可以列综合算式 4.05 ÷ 3 ÷ 2.5 = 0.54（公顷）。'
          },
          {
            label: '（2）',
            points: 7,
            fields: [
              { label: '原来的数', answer: '6' },
              { label: '正确的结果', answer: '15' }
            ],
            solution: '把除以 0.4 看成乘 0.4 得 2.4，所以原来的数是 2.4 ÷ 0.4 = 6；正确的结果是 6 ÷ 0.4 = 15。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     11. 四则混合运算 · 经典/易错/高频卷（四下 · 20 题 · 100 分）
     ========================================================== */
  'primary-mixed-operate': {
    name: '四则混合运算 经典/易错/高频卷',
    scope: '四年级下册 · 第 1、3 单元',
    questions: {
      1: {
        kind: 'choice',
        points: 3,
        kp: '四则混合运算的顺序',
        answer: 'C',
        explain: '没有括号时先算乘法再算加法：64 × 2 = 128，36 + 128 = 164。先算 36 + 64 的和是错的。'
      },
      2: {
        kind: 'choice',
        points: 3,
        kp: '括号的运用',
        answer: 'D',
        explain: 'A 去掉括号变成 72 − 36 ÷ 6 = 66（原来是 6）；B 变成 36 + 24 × 5 = 156（原来是 300）；C 变成 120 ÷ 6 × 2 = 40（原来是 10）；D 中括号本来就是多余的，18 × 4 + 36 = 108。'
      },
      3: {
        kind: 'choice',
        points: 3,
        kp: '运算定律',
        answer: 'A',
        explain: '把 99 看成 100 − 1，用乘法分配律：99 × 36 = 100 × 36 − 1 × 36 = 100 × 36 − 36 = 3564。'
      },
      4: {
        kind: 'choice',
        points: 3,
        kp: '运算定律',
        answer: 'B',
        explain: '正确结果是 25 × △ + 25 × 4 = 25 × △ + 100，错算结果是 25 × △ + 4，少了 100 − 4 = 96。'
      },
      5: {
        kind: 'choice',
        points: 3,
        kp: '括号的运用',
        answer: 'C',
        explain: '有括号先算括号里面的：20 − 16 = 4，480 ÷ 4 = 120。'
      },
      6: {
        kind: 'choice',
        points: 3,
        kp: '运算定律',
        answer: 'B',
        explain: 'A 运用乘法交换律；B 38 × 99 + 38 × 1 = 38 × (99 + 1) = 38 × 100，运用乘法分配律；C 运用乘法结合律；D 运用加法交换律。'
      },
      7: {
        kind: 'choice',
        points: 3,
        kp: '四则混合运算的顺序',
        answer: 'D',
        explain: '同级运算从左往右依次计算：128 ÷ 16 = 8，8 × 4 = 32。不能先算 16 × 4。'
      },
      8: {
        kind: 'choice',
        points: 3,
        kp: '解决问题',
        answer: 'B',
        explain: '大船每个座位 30 ÷ 6 = 5（元），小船每个座位 24 ÷ 4 = 6（元），尽量租大船。租 2 条大船和 2 条小船正好坐 6 × 2 + 4 × 2 = 20（人），租金 30 × 2 + 24 × 2 = 108（元）；3 条大船和 1 条小船要 114 元，4 条大船要 120 元。'
      },
      9: {
        kind: 'choice',
        points: 3,
        kp: '括号的运用',
        answer: 'A',
        explain: '先算括号里的 3 × 4 = 12，再算 72 ÷ 12 = 6。'
      },
      10: {
        kind: 'choice',
        points: 3,
        kp: '运算定律',
        answer: 'C',
        explain: '逆用乘法分配律：8.4 × 101 − 8.4 × 1 = 8.4 × (101 − 1) = 8.4 × 100 = 840。'
      },
      11: {
        kind: 'fill',
        points: 3,
        kp: '四则混合运算的顺序',
        blanks: [
          { answer: '24', placeholder: '结果' },
          { answer: '28', placeholder: '结果' },
          { answer: '5', placeholder: '结果' }
        ],
        explain: '72 ÷ 8 = 9，9 + 15 = 24；36 × 2 = 72，100 − 72 = 28；25 + 15 = 40，40 ÷ 8 = 5。'
      },
      12: {
        kind: 'fill',
        points: 3,
        kp: '括号的运用',
        blanks: [
          {
            answer: '加',
            accept: ['加', '加法'],
            placeholder: '运算名称'
          },
          { answer: '120', placeholder: '结果' }
        ],
        explain: '先算括号里的加法 6 + 14 = 20，再算 480 ÷ 20 = 24，最后算 24 × 5 = 120。括号的作用是改变运算顺序。'
      },
      13: {
        kind: 'fill',
        points: 3,
        kp: '简便运算',
        blanks: [
          { answer: '17.5', placeholder: '结果' },
          { answer: '100000', placeholder: '结果' },
          { answer: '560', placeholder: '结果' }
        ],
        explain: '4.8 + 5.2 = 10，10 + 7.5 = 17.5；125 × 32 × 25 = (125 × 8) × (4 × 25) = 1000 × 100 = 100000；5.6 × 99 + 5.6 = 5.6 × (99 + 1) = 5.6 × 100 = 560。'
      },
      14: {
        kind: 'fill',
        points: 3,
        kp: '简便运算',
        blanks: [
          {
            answer: '＝',
            accept: ['='],
            placeholder: '＞＜＝'
          },
          {
            answer: '＝',
            accept: ['='],
            placeholder: '＞＜＝'
          },
          {
            answer: '＞',
            accept: ['>'],
            placeholder: '＞＜＝'
          }
        ],
        explain: '左边 = 83，右边 = 83，相等；左边 = 40，右边 = 40，相等；左边 = 64，右边 = 20，左边大。注意 78 − 36 + 22 要从左往右算，不能先算 36 + 22。'
      },
      15: {
        kind: 'fill',
        points: 3,
        kp: '运算定律',
        blanks: [
          { answer: '4.8', placeholder: '相同的因数' },
          { answer: '36', placeholder: '结果' },
          {
            answer: '分配',
            accept: ['分配', '分配律', '乘法分配律'],
            placeholder: '运算定律'
          }
        ],
        explain: '两个积中都有相同的因数 3.6，逆用乘法分配律：(4.8 + 5.2) × 3.6 = 10 × 3.6 = 36。'
      },
      16: {
        kind: 'fill',
        points: 3,
        kp: '四则混合运算的顺序',
        blanks: [
          { answer: '0', placeholder: '数' },
          { answer: '0', placeholder: '数' },
          { answer: '除数', placeholder: '名称' }
        ],
        explain: '0 乘任何数都得 0；0 除以任何不是 0 的数都得 0；0 不能作除数，因为 0 作除数没有意义。'
      },
      17: {
        kind: 'solve',
        points: 12,
        kp: '简便运算',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '100000',
            solution: '把 32 拆成 8 × 4：125 × 8 = 1000，4 × 25 = 100，1000 × 100 = 100000。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '3800',
            solution: '38 × 99 + 38 × 1 = 38 × (99 + 1) = 38 × 100 = 3800。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '24',
            solution: '连续除以两个数等于除以这两个数的积：2400 ÷ (25 × 4) = 2400 ÷ 100 = 24。'
          }
        ]
      },
      18: {
        kind: 'solve',
        points: 12,
        kp: '简便运算',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '9.8',
            solution: '先算乘法：2.5 × 3.2 = 8，再算 8 + 1.8 = 9.8。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '7.2',
            solution: '先同时算除法和乘法：7.2 ÷ 0.8 = 9，3.6 × 0.5 = 1.8，再算 9 − 1.8 = 7.2。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '480',
            solution: '4.8 × 99 + 4.8 × 1 = 4.8 × (99 + 1) = 4.8 × 100 = 480。'
          }
        ]
      },
      19: {
        kind: 'solve',
        points: 14,
        kp: '解决问题',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              { label: '大船', answer: '7', suffix: '条' },
              { label: '小船', answer: '2', suffix: '条' },
              { label: '最少租金', answer: '308', suffix: '元' }
            ],
            solution: '大船每个座位 36 ÷ 6 = 6（元），小船每个座位 28 ÷ 4 = 7（元），尽量租大船且少空位。租 7 条大船和 2 条小船正好坐 6 × 7 + 4 × 2 = 50（人），租金 36 × 7 + 28 × 2 = 252 + 56 = 308（元）。租 8 条大船和 1 条小船要 316 元，9 条大船要 324 元，所以 7 条大船、2 条小船最省钱，最少 308 元。'
          },
          {
            label: '（2）',
            points: 6,
            answer: '200',
            suffix: '元',
            hint: '填最少钱数',
            solution: '分开买：30 × 4 + 15 × 6 = 120 + 90 = 210（元）；10 人正好可以买团体票：20 × 10 = 200（元）。200 ＜ 210，所以买团体票最省钱，最少需要 200 元。'
          }
        ]
      },
      20: {
        kind: 'solve',
        points: 14,
        kp: '解决问题',
        items: [
          {
            label: '（1）',
            points: 7,
            fields: [
              { label: '每台每小时榨汁', answer: '30', suffix: '千克' },
              { label: '5 台 6 小时共榨汁', answer: '900', suffix: '千克' }
            ],
            solution: '1 台 1 小时榨汁 360 ÷ 3 ÷ 4 = 30（千克）；5 台 6 小时榨汁 30 × 5 × 6 = 900（千克）。'
          },
          {
            label: '（2）',
            points: 7,
            answer: '130',
            hint: '填正确结果',
            solution: '看漏括号后算的是 □ + 6 × 5 = □ + 30 = 50，所以 □ = 20。正确结果：(20 + 6) × 5 = 26 × 5 = 130。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     12. 用字母表示数 · 经典/易错/高频卷（五年级上册 · 第 5 单元 · 20 题 · 100 分）
     ========================================================== */
  'primary-letter-algebra': {
    name: '用字母表示数 经典/易错/高频卷',
    scope: '五年级上册 · 第 5 单元',
    questions: {
      1: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示数量关系',
        answer: 'A',
        explain: '爸爸比小红大 30 岁，求爸爸的年龄就是求比 a 多 30 的数，用加法：a + 30。30a 表示 a 的 30 倍，a − 30 表示比 a 少 30。'
      },
      2: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示数的写法',
        answer: 'C',
        explain: '字母与数字相乘，省略乘号且数字写在字母前面，a × 8 应写成 8a；1 × x 应写成 x；b + b + b = 3b，写成 b3 是错的；只有 m × n 写成 mn 正确。'
      },
      3: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示数量关系',
        answer: 'A',
        explain: '买 5 本应付 5x 元，用付出的钱减去应付的钱就是应找回的钱：20 − 5x（元）。'
      },
      4: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示运算定律和公式',
        answer: 'B',
        explain: '长方形周长 =（长 + 宽）× 2，用字母表示是 2(a + b)（米）；ab 表示的是面积。'
      },
      5: {
        kind: 'choice',
        points: 3,
        kp: '含字母式子的求值',
        answer: 'A',
        explain: 'a² = a × a = 4 × 4 = 16，2a = 2 × 4 = 8，16 − 8 = 8，所以 a² 比 2a 大 8。注意 a² 表示两个 a 相乘，不是 2a。'
      },
      6: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示数与规律',
        answer: 'B',
        explain: '每多摆 1 个三角形就多用 2 根小棒，摆 a 个用的根数是 3 + 2(a − 1) = 2a + 1（根）。'
      },
      7: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示数量关系',
        answer: 'B',
        explain: '用去 12 元后还有剩余，说明 a − 12 ＞ 0，所以 a 一定大于 12。字母表示的数要符合实际意义，这里的 a 不能小于或等于 12。'
      },
      8: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示数与规律',
        answer: 'C',
        explain: '十位上的 a 表示 a 个十，即 10a；个位上的 b 表示 b 个一，合起来是 10a + b。ab 在含有字母的式子里表示 a × b，不是两位数。'
      },
      9: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示数量关系',
        answer: 'A',
        explain: '乙数 = 3a + 5，甲、乙两数的和 = a + (3a + 5) = 4a + 5。3a + 5 只是乙数，别漏加甲数。'
      },
      10: {
        kind: 'choice',
        points: 3,
        kp: '用字母表示数与规律',
        answer: 'B',
        explain: '相邻两个六边形共用 1 根小棒，每多摆 1 个只增加 5 根，摆 n 个需要 6 + 5(n − 1) = 5n + 1（根）。'
      },
      11: {
        kind: 'fill',
        points: 3,
        kp: '用字母表示数量关系',
        blanks: [
          {
            answer: 'x+7',
            accept: ['7+x'],
            placeholder: '式子'
          },
          { answer: '3y-4', placeholder: '式子' },
          {
            answer: '5a+6',
            accept: ['6+5a'],
            placeholder: '式子'
          }
        ],
        explain: '比 x 多 7 就是 x + 7；y 的 3 倍是 3y，再少 4 是 3y − 4；a 的 5 倍是 5a，再加上 6 是 5a + 6。'
      },
      12: {
        kind: 'fill',
        points: 3,
        kp: '用字母表示运算定律和公式',
        blanks: [
          {
            answer: 'a+b=b+a',
            accept: ['b+a=a+b'],
            placeholder: '字母等式'
          },
          {
            answer: '(a+b)c=ac+bc',
            accept: [
              '(a+b)×c=a×c+b×c',
              '(a+b)×c=ac+bc',
              'a(b+c)=ab+ac',
              'a×(b+c)=a×b+a×c',
              'c(a+b)=ca+cb',
              '(b+c)a=ba+ca'
            ],
            placeholder: '字母等式'
          },
          {
            answer: 'S=ab',
            accept: ['S=a×b', 'S=ba', 'ab'],
            placeholder: '公式'
          }
        ],
        explain: '加法交换律：a + b = b + a；乘法分配律：（a + b）× c = a × c + b × c；长方形面积 = 长 × 宽，用字母表示 S = ab。'
      },
      13: {
        kind: 'fill',
        points: 3,
        kp: '含字母式子的求值',
        blanks: [
          { answer: '29', placeholder: '值' },
          { answer: '24', placeholder: '值' },
          { answer: '5', placeholder: '值' }
        ],
        explain: '4x + 5 = 4 × 6 + 5 = 29；x² − 2x = 6 × 6 − 2 × 6 = 36 − 12 = 24；(6 + 4) ÷ 2 = 10 ÷ 2 = 5。'
      },
      14: {
        kind: 'fill',
        points: 3,
        kp: '用字母表示数量关系',
        blanks: [
          {
            answer: '4a+3b',
            accept: ['3b+4a'],
            placeholder: '式子'
          },
          { answer: '50', placeholder: '钱数' },
          {
            answer: '100-4a-3b',
            accept: ['100-(4a+3b)', '100-(3b+4a)'],
            placeholder: '式子'
          }
        ],
        explain: '4 千克苹果 4a 元，3 千克梨 3b 元，一共 (4a + 3b) 元；当 a = 8、b = 6 时，4 × 8 + 3 × 6 = 32 + 18 = 50（元）；付 100 元，应找回 (100 − 4a − 3b) 元。'
      },
      15: {
        kind: 'fill',
        points: 3,
        kp: '用字母表示数与规律',
        blanks: [
          {
            answer: '11m+3',
            accept: ['10m+m+3', '10m+(m+3)'],
            placeholder: '式子'
          },
          { answer: '58', placeholder: '数' },
          { answer: '100a+10b+c', placeholder: '式子' }
        ],
        explain: '个位数字是 m + 3，这个两位数是 10m + (m + 3) = 11m + 3；当 m = 5 时，个位是 8，这个数是 58。三位数的值是 100a + 10b + c。'
      },
      16: {
        kind: 'fill',
        points: 3,
        kp: '用字母表示数与规律',
        blanks: [
          {
            answer: '6n-2',
            accept: ['4+6(n-1)', '6(n-1)+4'],
            placeholder: '式子'
          },
          { answer: '58', placeholder: '根数' },
          { answer: '22', placeholder: '值' }
        ],
        explain: '每次多摆一个图形就多用 6 根小棒，第 n 个图形用 4 + 6(n − 1) = 6n − 2（根）；第 10 个图形用 6 × 10 − 2 = 58（根）。当 x = 4 时，2 × 4 + y = 30，y = 22。'
      },
      17: {
        kind: 'solve',
        points: 12,
        kp: '含字母式子的求值',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '11',
            solution: '3a − 2b = 3 × 7 − 2 × 5 = 21 − 10 = 11。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '34',
            solution: 'x² + 3y = 4 × 4 + 3 × 6 = 16 + 18 = 34。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '4a+b',
            accept: ['b+4a'],
            solution: 'a 的 4 倍是 4a，比 4a 多 b 的数是 4a + b。'
          }
        ]
      },
      18: {
        kind: 'solve',
        points: 12,
        kp: '用字母表示数量关系',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: 'x+y',
            accept: ['y+x'],
            solution: '男生人数 + 女生人数 = 全班人数，即 (x + y) 人。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '45',
            suffix: '人',
            solution: 'x + y = 24 + 21 = 45（人）。'
          },
          {
            label: '（3）',
            points: 4,
            fields: [
              {
                label: '五（2）班人数式子',
                answer: '2(x+y)-8',
                accept: ['2x+2y-8'],
                placeholder: '式子'
              },
              { label: '五（2）班人数', answer: '82', suffix: '人', placeholder: '人数' }
            ],
            solution: '五（1）班有 (x + y) 人，它的 2 倍是 2(x + y)，再少 8 即 2(x + y) − 8；当 x + y = 45 时，2 × 45 − 8 = 82（人）。'
          }
        ]
      },
      19: {
        kind: 'solve',
        points: 14,
        kp: '用字母表示数与规律',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              { label: '第 5 个图形的点数', answer: '15', placeholder: '点数' },
              {
                label: '第 n 个图形的点数',
                answer: 'n(n+1)÷2',
                accept: [
                  'n(n+1)/2',
                  '(n+1)n/2',
                  '(n²+n)÷2',
                  '(n^2+n)/2',
                  'n×(n+1)÷2',
                  'n(n+1)÷2',
                  '(n+1)×n÷2'
                ],
                placeholder: '式子'
              }
            ],
            solution: '相邻两个图形的点数依次相差 2、3、4、5……，第 5 个图形有 10 + 5 = 15（个）点。第 n 个图形的点数是 1 + 2 + 3 + … + n = n(n + 1) ÷ 2。'
          },
          {
            label: '（2）',
            points: 6,
            answer: '55',
            solution: '当 n = 10 时，10 × (10 + 1) ÷ 2 = 110 ÷ 2 = 55（个）。'
          }
        ]
      },
      20: {
        kind: 'solve',
        points: 14,
        kp: '用字母表示数与规律',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              {
                label: '第 n 排座位数',
                answer: '2n+10',
                accept: ['12+2(n-1)', '2(n-1)+12', '10+2n'],
                placeholder: '式子'
              },
              { label: '第 10 排座位数', answer: '30', suffix: '个', placeholder: '座位数' }
            ],
            solution: '第 1 排 12 个，以后每排多 2 个，第 n 排有 12 + 2(n − 1) = 2n + 10（个）；当 n = 10 时，2 × 10 + 10 = 30（个）。'
          },
          {
            label: '（2）',
            points: 6,
            fields: [
              {
                label: '两天共看页数',
                answer: '3b-5',
                accept: ['b+2b-5'],
                placeholder: '式子'
              },
              { label: '还剩页数', answer: '45', suffix: '页', placeholder: '页数' }
            ],
            solution: '第二天看了 (2b − 5) 页，两天共看 b + (2b − 5) = 3b − 5（页）；当 b = 20 时，两天共看 3 × 20 − 5 = 55（页），还剩 100 − 55 = 45（页）。'
          }
        ]
      }
    }
  },

  /* ==========================================================
     13. 简易方程 · 经典/易错/高频卷（五年级上册 · 第 5 单元 · 20 题 · 100 分）
     ========================================================== */
  'primary-simple-equation': {
    name: '简易方程 经典/易错/高频卷',
    scope: '五年级上册 · 第 5 单元',
    questions: {
      1: {
        kind: 'choice',
        points: 3,
        kp: '方程的意义',
        answer: 'C',
        explain: '方程是含有未知数的等式。3x + 5 不是等式；6 + 4 = 10 是等式但不含未知数；2x − 8 = 12 既含未知数 x 又是等式，是方程；x ＞ 5 是不等式。'
      },
      2: {
        kind: 'choice',
        points: 3,
        kp: '等式的性质',
        answer: 'D',
        explain: '3x = 15，两边同时除以 3：3x ÷ 3 = 15 ÷ 3，得 x = 5。等式的两边同时乘或除以同一个不是 0 的数，等式仍然成立。'
      },
      3: {
        kind: 'choice',
        points: 3,
        kp: '方程的解',
        answer: 'A',
        explain: '把 x = 4 分别代入检验：2 × 4 + 3 = 11，成立；3 × 4 − 4 = 8 ≠ 5；5 × 4 = 20 ≠ 25；12 − 4 = 8 ≠ 6。所以 x = 4 是 2x + 3 = 11 的解。'
      },
      4: {
        kind: 'choice',
        points: 3,
        kp: '等式的性质',
        answer: 'A',
        explain: '等式两边同时加上同一个数，等式仍然成立，所以 a + 5 = b + 5 正确。B 左边减 5、右边加 5；C 左边乘 5、右边没乘；D 左边除以 5、右边乘 5，都不符合等式的性质。'
      },
      5: {
        kind: 'choice',
        points: 3,
        kp: '解方程',
        answer: 'A',
        explain: '先把 2x 看作一个整体，两边同时加 6：2x − 6 + 6 = 10 + 6，得 2x = 16，再两边同时除以 2，x = 8。'
      },
      6: {
        kind: 'choice',
        points: 3,
        kp: '解方程',
        answer: 'B',
        explain: '把 (x − 2) 看作一个整体，两边同时除以 3，得 x − 2 = 4，两边同时加 2，x = 6。检验：3 × (6 − 2) = 12，正确。'
      },
      7: {
        kind: 'choice',
        points: 3,
        kp: '等式的性质',
        answer: 'A',
        explain: '等式两边同时减 3：a = b + 5 − 3 = b + 2，所以 a 比 b 大 2，a ＞ b。也可以假设 a = 7，则 b + 5 = 10，b = 5，7 ＞ 5。'
      },
      8: {
        kind: 'choice',
        points: 3,
        kp: '列方程解决问题',
        answer: 'A',
        explain: '“一个数的 3 倍”是 3x，“加上 8 等于 26”就是 3x + 8 = 26。'
      },
      9: {
        kind: 'choice',
        points: 3,
        kp: '列方程解决问题',
        answer: 'A',
        explain: '汽车 3 小时行了 3x 千米，已行的路程 + 剩下的路程 = 全程，所以 3x + 15 = 240。'
      },
      10: {
        kind: 'choice',
        points: 3,
        kp: '方程的解',
        answer: 'A',
        explain: '把 x = 8 代入方程：2 × (8 + a) = 3 × 8 − 4，16 + 2a = 20，2a = 4，a = 2。'
      },
      11: {
        kind: 'fill',
        points: 3,
        kp: '解方程',
        blanks: [
          { answer: '4', placeholder: 'x' },
          { answer: '8', placeholder: 'x' },
          { answer: '18', placeholder: 'x' }
        ],
        explain: '5x = 20，两边同时除以 5，x = 4；x + 7 = 15，两边同时减 7，x = 8；x ÷ 3 = 6，两边同时乘 3，x = 18。'
      },
      12: {
        kind: 'fill',
        points: 3,
        kp: '等式的性质',
        blanks: [
          { answer: '8', placeholder: '数' },
          { answer: '12', placeholder: 'x' },
          { answer: '4', placeholder: '数' },
          { answer: '9', placeholder: 'x' }
        ],
        explain: 'x + 8 = 20，两边同时减 8，x = 12；4x = 36，两边同时除以 4，x = 9。'
      },
      13: {
        kind: 'fill',
        points: 3,
        kp: '解方程',
        blanks: [
          { answer: '7.5', placeholder: 'x' },
          { answer: '0.4', accept: ['0.40'], placeholder: 'x' },
          { answer: '4', placeholder: 'x' }
        ],
        explain: 'x = 12 − 4.5 = 7.5；x = 1.44 ÷ 3.6 = 0.4；x = 8 × 0.5 = 4。'
      },
      14: {
        kind: 'fill',
        points: 3,
        kp: '解方程',
        blanks: [
          { answer: '8', placeholder: 'x' },
          { answer: '6', placeholder: 'x' },
          { answer: '7', placeholder: 'x' }
        ],
        explain: '5x − 2x = 3x = 24，x = 8；8x = 60 − 12 = 48，x = 6；x + 2 = 63 ÷ 7 = 9，x = 7。'
      },
      15: {
        kind: 'fill',
        points: 3,
        kp: '方程的解',
        blanks: [
          { answer: '6', placeholder: 'a' },
          { answer: '4', placeholder: 'x' },
          { answer: '8', placeholder: 'y' }
        ],
        explain: '把 x = 6 代入 2x + a = 18：12 + a = 18，a = 6；5(x − 1) = 15，x − 1 = 3，x = 4；x + 7 = 15 得 x = 8，因为 x = y，所以 y = 8。'
      },
      16: {
        kind: 'fill',
        points: 3,
        kp: '方程的解',
        blanks: [
          { answer: '4', placeholder: 'a' },
          { answer: '2', placeholder: 'b' },
          { answer: '4.5', placeholder: 'x' }
        ],
        explain: '把 x = 8 代入 x + a = 12，得 a = 4；代入 x − b = 6，得 b = 2。所以 ax + b = 20 即 4x + 2 = 20，4x = 18，x = 4.5。'
      },
      17: {
        kind: 'solve',
        points: 12,
        kp: '解方程',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '8',
            solution: '3x = 36 − 12 = 24，x = 24 ÷ 3 = 8。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '10',
            solution: '把 (x − 2) 看作一个整体：x − 2 = 40 ÷ 5 = 8，x = 8 + 2 = 10。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '9',
            solution: '6x − 4x = 2x = 18，x = 18 ÷ 2 = 9。'
          }
        ]
      },
      18: {
        kind: 'solve',
        points: 12,
        kp: '解方程',
        items: [
          {
            label: '（1）',
            points: 4,
            answer: '6',
            solution: '2.5x = 19 − 4 = 15，x = 15 ÷ 2.5 = 6。'
          },
          {
            label: '（2）',
            points: 4,
            answer: '4',
            solution: '把 (x + 0.5) 看作一个整体：x + 0.5 = 18 ÷ 4 = 4.5，x = 4.5 − 0.5 = 4。'
          },
          {
            label: '（3）',
            points: 4,
            answer: '1.8',
            solution: '3x = 8.4 − 3 = 5.4，x = 5.4 ÷ 3 = 1.8。'
          }
        ]
      },
      19: {
        kind: 'solve',
        points: 14,
        kp: '列方程解决问题',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              { label: '天数', answer: '4', suffix: '天', placeholder: '天数' },
              { label: '每库存粮', answer: '60', suffix: '吨', placeholder: '吨数' }
            ],
            solution: '设 x 天后两仓库存粮同样多。120 − 15x = 96 − 9x，120 − 96 = 15x − 9x，24 = 6x，x = 4。4 天后甲仓：120 − 15 × 4 = 60（吨），乙仓：96 − 9 × 4 = 60（吨）。'
          },
          {
            label: '（2）',
            points: 6,
          answer: '9.4', accept: ['9.40'],
          suffix: '元',
            solution: '设每千克梨 x 元。3 × 7.5 + 2.5x = 46，22.5 + 2.5x = 46，2.5x = 23.5，x = 9.4。每千克梨 9.4 元。'
          }
        ]
      },
      20: {
        kind: 'solve',
        points: 14,
        kp: '列方程解决问题',
        items: [
          {
            label: '（1）',
            points: 8,
            fields: [
              { label: '宽', answer: '0.5', suffix: '米', placeholder: '宽度' },
              { label: '长', answer: '1.25', suffix: '米', placeholder: '长度' }
            ],
            solution: '设宽是 x 米，则长是 2.5x 米。2 × (x + 2.5x) = 3.5，7x = 3.5，x = 0.5；长是 2.5 × 0.5 = 1.25（米）。'
          },
          {
            label: '（2）',
            points: 6,
            fields: [
              { label: '小华', answer: '24', suffix: '张', placeholder: '张数' },
              { label: '小明', answer: '36', suffix: '张', placeholder: '张数' }
            ],
            solution: '设小华有 x 张，则小明有 1.5x 张。x + 1.5x = 60，2.5x = 60，x = 24；小明有 1.5 × 24 = 36（张）。'
          }
        ]
      }
    }
  },

  // [ratio-pages-start]
  'primary-ratio':   {
      name: '比 经典/易错/高频卷',
      scope: '六年级上册 · 第 4 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '比的意义',
          answer: 'B',
          explain: '男生人数∶女生人数 = 25∶20，前项和后项同时除以 5，得到最简整数比 5∶4。4∶5 是女生与男生人数的比，前后项的顺序不能颠倒。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '化简比与求比值',
          answer: 'A',
          explain: '求比值用前项除以后项：0.75 ÷ 3/8 = 3/4 × 8/3 = 2。比值是一个数，可以是整数、小数或分数。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '比的基本性质',
          answer: 'C',
          explain: '前项 3 + 9 = 12，相当于前项乘 4；根据比的基本性质，后项也应乘 4，5 × 4 = 20，20 − 5 = 15，所以后项应加上 15，不能直接把后项也加上 9。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '化简比与求比值',
          answer: 'A',
          explain: '先把小数化成分数：0.6 = 3/5，3/5∶1/4 = (3/5 × 20)∶(1/4 × 20) = 12∶5。化简比的结果仍要写成比的形式。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '比与分数、除法的关系',
          answer: 'C',
          explain: '根据比与除法的关系，5÷8 = 5∶8，后项由 8 变成 24 是乘 3，前项也应乘 3，5 × 3 = 15；也可以根据比值相等计算：5÷8 × 24 = 15。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '比的意义',
          answer: 'B',
          explain: '糖 10 克，水是 100 − 10 = 90（克），糖与水的比是 10∶90 = 1∶9。1∶10 是糖与糖水的比，不要和糖与水的比混淆。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '比与分数、除法的关系',
          answer: 'B',
          explain: '由甲 × 2/3 = 乙 × 3/4，得甲∶乙 = 3/4∶2/3 = (3/4 × 12)∶(2/3 × 12) = 9∶8。也可以设甲 × 2/3 = 乙 × 3/4 = 1，则甲 = 3/2、乙 = 4/3，甲∶乙 = 3/2∶4/3 = 9∶8。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '化简比与求比值',
          answer: 'A',
          explain: '先统一单位：1/4 时 = 15 分，15 分∶20 分 = 15∶20 = 3∶4。带单位的比要先化成相同单位再化简。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '比的基本性质',
          answer: 'A',
          explain: '前项扩大到原来的 3 倍，比值就扩大到原来的 3 倍；后项缩小到原来的 1/3，比值反而扩大到原来的 3 倍。两次变化合起来，比值扩大到原来的 3 × 3 = 9 倍。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '按比分配',
          answer: 'A',
          explain: '三角形内角和是 180°，最大角占 4/(2+3+4) = 4/9，180° × 4/9 = 80°。最大的角是锐角，所以这个三角形是锐角三角形。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '化简比与求比值',
          blanks: [
            {
              answer: '3:5',
              accept: ['3∶5'],
              placeholder: '最简比'
            },
            {
              answer: '3/5',
              accept: ['0.6'],
              placeholder: '比值'
            }
          ],
          explain: '15∶25 的前项和后项同时除以 5，得 3∶5；比值 = 15 ÷ 25 = 3/5（或 0.6）。化简比写成 3∶5，求比值写成 3/5。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '比的基本性质',
          blanks: [
            { answer: '12', placeholder: '数' },
            { answer: '12', placeholder: '数' },
            { answer: '0.8', placeholder: '数' }
          ],
          explain: '后项 4 × 4 = 16，前项 3 × 4 = 12；前项 3 × 3 = 9，后项 4 × 3 = 12；3∶4 = 0.6∶0.8（前项、后项同时乘 0.2）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '化简比与求比值',
          blanks: [
            {
              answer: '3:2',
              accept: ['3∶2'],
              placeholder: '最简比'
            },
            {
              answer: '3:4',
              accept: ['3∶4'],
              placeholder: '最简比'
            },
            {
              answer: '5:1',
              accept: ['5∶1'],
              placeholder: '最简比'
            }
          ],
          explain: '0.45∶0.3 = 45∶30 = 3∶2；1/6∶2/9 = (1/6 × 18)∶(2/9 × 18) = 3∶4；0.25 吨 = 250 千克，250∶50 = 5∶1。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '按比分配',
          blanks: [
            { answer: '160', placeholder: '本数' },
            { answer: '200', placeholder: '本数' }
          ],
          explain: '总份数 4 + 5 = 9，每份 360 ÷ 9 = 40（本）。五年级 40 × 4 = 160（本），六年级 40 × 5 = 200（本）。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '比与分数、除法的关系',
          blanks: [
            { answer: '5/3', placeholder: '分数' },
            {
              answer: '2/5',
              accept: ['0.4'],
              placeholder: '分数'
            },
            {
              answer: '5/8',
              accept: ['0.625'],
              placeholder: '分数'
            }
          ],
          explain: '甲数是乙数的 5 ÷ 3 = 5/3；乙数比甲数少 (5 − 3) ÷ 5 = 2/5；甲数占两数和的 5 ÷ (5 + 3) = 5/8。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '比的应用',
          blanks: [
            { answer: '42', placeholder: '本数' },
            { answer: '30', placeholder: '本数' },
            { answer: '72', placeholder: '本数' }
          ],
          explain: '故事书比科技书多 7 − 5 = 2（份），2 份是 12 本，每份 12 ÷ 2 = 6（本）。故事书 6 × 7 = 42（本），科技书 6 × 5 = 30（本），共有 42 + 30 = 72（本）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '化简比与求比值',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '2:1',
              accept: ['2∶1'],
              solution: '0.75∶3/8 = 3/4∶3/8 = (3/4 × 8)∶(3/8 × 8) = 6∶3 = 2∶1。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '5/4',
              accept: ['1.25'],
              solution: '5/6∶2/3 = 5/6 ÷ 2/3 = 5/6 × 3/2 = 5/4。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '2:3',
              accept: ['2∶3'],
              solution: '1/2 时 = 30 分，30 分∶45 分 = 30∶45 = 2∶3。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '按比分配',
          items: [
            {
              label: '（1）',
              points: 4,
              fields: [
                { label: '长', answer: '15', suffix: '厘米', placeholder: '长度' },
                { label: '宽', answer: '9', suffix: '厘米', placeholder: '宽度' }
              ],
              solution: '长与宽的和是 48 ÷ 2 = 24（厘米），总份数 5 + 3 = 8，每份 24 ÷ 8 = 3（厘米）。长 3 × 5 = 15（厘米），宽 3 × 3 = 9（厘米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '20',
              suffix: '人',
              solution: '总份数 7 + 5 = 12，每份 120 ÷ 12 = 10（人）。男生比女生多 7 − 5 = 2（份），多 10 × 2 = 20（人）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1000',
              suffix: '毫升',
              solution: '药液与水的比是 1∶50，药液 20 毫升是 1 份，水是 50 份，需加水 20 × 50 = 1000（毫升）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '比的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              answer: '2400',
              suffix: '米',
              solution: '已修的米数占全长的 3/(3+5) = 3/8；再修 60 米后，已修的占全长的 2/(2+3) = 2/5。60 米对应全长的 2/5 − 3/8 = 1/40，全长 60 ÷ 1/40 = 2400（米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '60',
              suffix: '个',
              solution: '总份数 2 + 3 + 4 = 9，每份 270 ÷ 9 = 30（个）。最多的是 4 份，最少的是 2 份，相差 (4 − 2) × 30 = 60（个）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '比的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '木炭', answer: '18', suffix: '千克', placeholder: '质量' },
                { label: '火硝比硫磺多', answer: '78', suffix: '千克', placeholder: '质量' }
              ],
              solution: '总份数 15 + 2 + 3 = 20，每份 120 ÷ 20 = 6（千克）。木炭 6 × 3 = 18（千克）；火硝比硫磺多 6 × (15 − 2) = 6 × 13 = 78（千克）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '108',
              suffix: '本',
              solution: '上、下两层书本数的和不变。原来上层占两层的 5/(5+4) = 5/9，后来上层占 4/(4+5) = 4/9，12 本对应总数的 5/9 − 4/9 = 1/9，总数 12 ÷ 1/9 = 108（本）。'
            }
          ]
        }
      }
    },

  'primary-proportion':   {
      name: '正比例和反比例 经典/易错/高频卷',
      scope: '六年级下册 · 第 4 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '正、反比例的判断',
          answer: 'B',
          explain: '单价一定时，总价 ÷ 数量 = 单价（一定），比值一定，总价和数量成正比例。路程一定时，速度 × 时间 = 路程（一定），速度和时间成反比例；身高和年龄、已看页数和未看页数都只是和一定，不成比例。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '正比例的意义',
          answer: 'A',
          explain: '圆的周长 ÷ 直径 = 圆周率 π（一定），比值一定，所以圆的周长与它的直径成正比例。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '正、反比例的判断',
          answer: 'B',
          explain: '总价一定时，单价 × 数量 = 总价（一定），乘积一定，单价和数量成反比例。路程 ÷ 时间 = 速度（一定），成正比例；圆的面积 ÷ 半径 = π × 半径，不是定值，不成比例；出勤人数 + 缺勤人数 = 全班人数（一定），是和一定，不成比例。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '正、反比例的判断',
          answer: 'A',
          explain: '由 3a = 4b 得 a/b = 4/3（一定），比值一定，所以 a 与 b 成正比例。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '正、反比例的判断',
          answer: 'B',
          explain: 'a 与 b 的乘积一定（都是 12），符合反比例的意义，所以 a 与 b 成反比例。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '用正比例解决问题',
          answer: 'B',
          explain: '单价一定，总价和数量成正比例。6 ÷ 3 = 2（元），2 × 8 = 16（元）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '正、反比例的判断',
          answer: 'B',
          explain: '车轮转一圈行的路程 = π × 直径，路程一定时，π × 直径 × 圈数 = 路程（一定），也就是直径 × 圈数 = 路程 ÷ π（一定），乘积一定，所以车轮的直径和转的圈数成反比例。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '反比例的意义',
          answer: 'B',
          explain: '长 × 宽 = 面积 24（一定），乘积一定，所以长和宽成反比例。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '正比例的意义',
          answer: 'A',
          explain: '成正比例的两种量，相对应的两个数的比值（也就是商）一定，A 正确；乘积一定是反比例的特征；正比例的图象是一条经过原点的直线；成正比例的两种量也可以同时减少，所以 D 错误。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '用反比例解决问题',
          answer: 'B',
          explain: '铺地总面积一定，每块方砖的面积和块数成反比例。边长 3 分米的方砖面积是 9 平方分米，边长 4 分米的方砖面积是 16 平方分米。设需要 x 块，16x = 9 × 160，16x = 1440，x = 90。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '正、反比例的判断',
          blanks: [
            {
              answer: '正',
              accept: ['正比例', '成正比例'],
              placeholder: '正/反'
            },
            {
              answer: '反',
              accept: ['反比例', '成反比例'],
              placeholder: '正/反'
            }
          ],
          explain: 'y ÷ x = 5，比值一定，y 与 x 成正比例；xy = 8，乘积一定，x 与 y 成反比例。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '用正比例解决问题',
          blanks: [
            { answer: '15', placeholder: '高度' },
            { answer: '64', placeholder: '钱数' }
          ],
          explain: '同一时刻、同一地点，物高与影长成正比例：设旗杆高 x 米，x∶12 = 2∶1.6，1.6x = 24，x = 15。钢笔单价一定：40 ÷ 5 = 8（元），8 × 8 = 64（元）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '反比例的意义',
          blanks: [
            {
              answer: '反',
              accept: ['反比例', '成反比例'],
              placeholder: '正/反'
            },
            { answer: '9', placeholder: '人数' }
          ],
          explain: '每人分得的个数 × 人数 = 苹果总数 36（一定），乘积一定，成反比例。36 ÷ 4 = 9（个小朋友）。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '正、反比例的判断',
          blanks: [
            { answer: '反', placeholder: '正/反/不成' },
            { answer: '正', placeholder: '正/反/不成' },
            { answer: '不成', placeholder: '正/反/不成' }
          ],
          explain: '底面积 × 高 = 圆柱的体积（一定），成反比例；圆的周长 ÷ 半径 = 2π（一定），成正比例；已看页数 + 剩下页数 = 总页数（一定），是和一定，不成比例。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '用反比例解决问题',
          blanks: [
            { answer: '400', placeholder: '块数' },
            {
              answer: '反',
              accept: ['反比例', '成反比例'],
              placeholder: '正/反'
            }
          ],
          explain: '边长 2 分米的方砖面积是 4 平方分米，边长 3 分米的方砖面积是 9 平方分米。设需要 x 块，9x = 4 × 900，9x = 3600，x = 400。总面积一定，每块方砖的面积 × 块数 = 总面积（一定），成反比例。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '正、反比例的判断',
          blanks: [
            { answer: '20', placeholder: 'y' },
            { answer: '5', placeholder: 'x' },
            {
              answer: '反',
              accept: ['反比例', '成反比例'],
              placeholder: '正/反'
            }
          ],
          explain: '成正比例的两种量比值一定：12 ÷ 3 = 4，即 y = 4x。当 x = 5 时，y = 4 × 5 = 20；当 y = 20 时，x = 20 ÷ 4 = 5。由 1/a = b 得 ab = 1（一定），乘积一定，a 与 b 成反比例。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '用正比例解决问题',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '300',
              suffix: '千米',
              solution: '速度一定，路程和时间成正比例。120 ÷ 2 = 60（千米/时），60 × 5 = 300（千米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '2000',
              suffix: '千克',
              solution: '每千克海水晒盐的重量一定，海水量与晒出的盐量成正比例。设需要海水 x 千克，x∶60 = 500∶15，15x = 30000，x = 2000。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '9',
              suffix: '小时',
              solution: '工作效率一定，工作总量和工作时间成正比例。54 ÷ 3 = 18（个/时），162 ÷ 18 = 9（小时）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '用反比例解决问题',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '225',
              suffix: '块',
              solution: '地面总面积一定，方砖面积和块数成反比例。设需要 x 块，16x = 9 × 400，16x = 3600，x = 225。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '20',
              suffix: '天',
              solution: '煤的总量一定，每天烧的吨数和烧的天数成反比例。设可以烧 x 天，0.3x = 0.4 × 15，0.3x = 6，x = 20。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '9',
              suffix: '天',
              solution: '工作总量一定，每天修的米数和天数成反比例。设 x 天可以完成，80x = 60 × 12，80x = 720，x = 9。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '用比例解决问题综合',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '速度', answer: '60', suffix: '千米/时', placeholder: '速度' },
                { label: '全程', answer: '300', suffix: '千米', placeholder: '路程' }
              ],
              solution: '速度一定，路程和时间成正比例。速度 180 ÷ 3 = 60（千米/时）；全程共行了 3 + 2 = 5（小时），60 × 5 = 300（千米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '135',
              suffix: '块',
              solution: '房间地面的面积一定，每块地砖的面积和块数成反比例。每块地砖的面积：0.3 × 0.3 = 0.09（平方米），0.4 × 0.4 = 0.16（平方米）。设需要 x 块，0.16x = 0.09 × 240，0.16x = 21.6，x = 135。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '用比例解决问题综合',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '实际每天修', answer: '50', suffix: '米', placeholder: '米数' },
                { label: '实际天数', answer: '18', suffix: '天', placeholder: '天数' }
              ],
              solution: '公路全长一定，每天修的米数和天数成反比例。公路全长 45 × 20 = 900（米）；实际每天修 45 + 5 = 50（米），设实际 x 天修完，50x = 900，x = 18。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '12',
              suffix: '米',
              solution: '同一时刻、同一地点，物体高度与影长成正比例。设这座塔高 x 米，x∶9.6 = 1.5∶1.2，1.2x = 14.4，x = 12。'
            }
          ]
        }
      }
    },
  // [ratio-pages-end]

  // [linear-eq-pages-start]
  'junior-linear-equation':   {
      name: '一元一次方程 经典/易错/高频卷',
      scope: '七年级上册 · 第 3 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '一元一次方程的概念',
          answer: 'C',
          explain: '一元一次方程必须同时满足：只含一个未知数，未知数的次数都是 1，且等号两边都是整式。A 中未知数最高次数是 2；B 含 x、y 两个未知数；D 中分母含未知数，不是整式方程；只有 C 符合。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '一元一次方程的概念',
          answer: 'A',
          explain: '由一元一次方程的定义，未知数的次数为 1，即 |m| − 1 = 1，得 |m| = 2，所以 m = ±2。又未知数的系数不能为 0，即 m − 2 ≠ 0，所以 m ≠ 2。综上，m = −2。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '等式的性质',
          answer: 'D',
          explain: '等式两边加（或减）同一个数（或式子），结果仍相等；等式两边乘同一个数、或除以同一个不为 0 的数，结果仍相等。A、B 正确；C 中分母 c 作为除数，隐含 c ≠ 0，两边乘 c 得 a = b，正确；D 中若 c = 0，则 ac = bc 恒成立，但 a 与 b 不一定相等，所以 D 错误。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '解一元一次方程',
          answer: 'B',
          explain: '移项要变号：把 5x 移到左边变为 −5x，把 −3 移到右边变为 +3，得 2x − 5x = 6 + 3。合并同类项得 −3x = 9，系数化为 1 得 x = −3。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '去分母解方程',
          answer: 'A',
          explain: '去分母时，方程两边同时乘各分母的最小公倍数 6。每一项都要乘 6，等号右边的 1 也要乘 6；分子是多项式时，去分母后要保留括号，即 3(x − 1) − 2(2x + 1) = 6。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '方程的解与含参',
          answer: 'A',
          explain: '把 x = 2 代入方程：3 × 2 − a = 5，即 6 − a = 5，解得 a = 1。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '去分母解方程',
          answer: 'A',
          explain: '方程两边同乘 6：2(2x − 1) − (5x + 1) = 6。去括号得 4x − 2 − 5x − 1 = 6，合并同类项得 −x − 3 = 6，移项得 −x = 9，所以 x = −9。注意第二个分式的分子 5x + 1 前面是减号，去分母后要加括号。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '方程的解与含参',
          answer: 'A',
          explain: '先解方程 3x − 1 = 5：3x = 6，x = 2。把 x = 2 代入 2x + a = 3：4 + a = 3，解得 a = −1。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '解一元一次方程',
          answer: 'A',
          explain: '去括号得 2x − 6 = 3 − 3x，移项得 2x + 3x = 3 + 6，合并同类项得 5x = 9，系数化为 1 得 x = 9/5。注意第二个括号前没有负号，去括号后各项不变号。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '实际问题与方程',
          answer: 'B',
          explain: '设每件标价为 x 元，则售价为 0.8x 元。获利 20% 指利润是进价的 20%，即售价 = 200 × (1 + 20%) = 240。所以 0.8x = 240，x = 300。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '等式的性质',
          blanks: [
            {
              answer: '1',
              accept: ['一'],
              placeholder: '填数字'
            },
            {
              answer: '−6',
              accept: ['-6'],
              placeholder: 'x'
            }
          ],
          explain: '等式两边同时减 2x，结果仍相等，根据等式的性质 1；等式两边同时乘 −3，得 x = −6，根据等式的性质 2。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '一元一次方程的概念',
          blanks: [
            {
              answer: '≠',
              accept: ['不等于', '!=', '不相等'],
              placeholder: '填符号'
            },
            {
              answer: '−1',
              accept: ['-1'],
              placeholder: 'x'
            }
          ],
          explain: '一元一次方程的未知数系数不为 0，所以 k − 1 ≠ 0，即 k ≠ 1。当 k = 3 时，方程为 2x + 2 = 0，移项得 2x = −2，x = −1。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '解一元一次方程',
          blanks: [
            { answer: '4', placeholder: 'x' },
            { answer: '2', placeholder: 'x' }
          ],
          explain: '5x − 2 = 3x + 6 移项得 5x − 3x = 6 + 2，即 2x = 8，x = 4；2(x + 3) = 10 去括号得 2x + 6 = 10，移项得 2x = 4，x = 2。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '去分母解方程',
          blanks: [
            { answer: '5', placeholder: 'x' },
            { answer: '10', placeholder: 'x' }
          ],
          explain: '第一个方程两边同乘 6：3(x + 1) = 2(2x − 1)，3x + 3 = 4x − 2，解得 x = 5。第二个方程两边同乘 6：2(x − 1) − (x + 2) = 6，2x − 2 − x − 2 = 6，x − 4 = 6，解得 x = 10。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '实际问题与方程',
          blanks: [
            { answer: '36', placeholder: '人数' }
          ],
          explain: '设原来有 x 条船，根据学生人数不变列方程：6(x + 1) = 9(x − 1)。去括号得 6x + 6 = 9x − 9，移项得 −3x = −15，x = 5。学生人数为 6 × (5 + 1) = 36（人）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '方程的解与含参',
          blanks: [
            {
              answer: '2或3',
              accept: ['2,3', '2、3', '3或2', '3,2'],
              placeholder: 'm 的值'
            },
            { answer: '5', placeholder: 'k' }
          ],
          explain: '由 (m − 1)x = 2 得 x = 2/(m − 1)。要使 x 为正整数，m − 1 必须是 2 的正因数，即 m − 1 = 1 或 2，所以 m = 2 或 3（此时 x 分别为 2 和 1）。把 x = −1 代入 2x − kx = 3：−2 + k = 3，解得 k = 5。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '解一元一次方程',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '5/2',
              accept: ['2.5'],
              solution: '去括号得 4x − 3 = 2x + 2，移项得 4x − 2x = 2 + 3，合并同类项得 2x = 5，系数化为 1 得 x = 5/2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '12',
              solution: '去括号得 3x − 6 − 2x − 2 = 4，合并同类项得 x − 8 = 4，移项得 x = 12。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '5/3',
              solution: '去括号得 6x − 2 − 6 + 3x = 7，合并同类项得 9x − 8 = 7，移项得 9x = 15，系数化为 1 得 x = 5/3。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '去分母解方程',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '−1',
              accept: ['-1'],
              solution: '去分母（两边同乘 6）得 3(x + 1) − 6 = 2(2x − 1)，去括号得 3x + 3 − 6 = 4x − 2，合并同类项得 3x − 3 = 4x − 2，移项得 −x = 1，所以 x = −1。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−2/5',
              accept: ['-0.4', '-2/5'],
              solution: '去分母（两边同乘 12）得 4(2x − 1) = 3(x + 2) − 12，去括号得 8x − 4 = 3x + 6 − 12，即 8x − 4 = 3x − 6，移项得 5x = −2，所以 x = −2/5。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '−17',
              accept: ['-17'],
              solution: '去分母（两边同乘 12）得 3(3x − 1) − 2(5x + 1) = 12，去括号得 9x − 3 − 10x − 2 = 12，合并同类项得 −x − 5 = 12，移项得 −x = 17，所以 x = −17。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '方程的解与含参',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '方程的解 x', answer: '3', placeholder: 'x' },
                {
                  label: 'a',
                  answer: '−1',
                  accept: ['-1'],
                  placeholder: 'a'
                }
              ],
              solution: '解方程 3x + 1 = 10：移项得 3x = 9，x = 3。把 x = 3 代入 2(x − 1) − a = 5：2 × (3 − 1) − a = 5，即 4 − a = 5，解得 a = −1。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '−3',
              accept: ['-3'],
              solution: '设 □ 处原来的数为 a，则看错后为 −a，方程变为 5x − 1 = −ax + 3。把 x = 2 代入：10 − 1 = −2a + 3，即 9 = −2a + 3，移项得 −2a = 6，所以 a = −3，即 □ 处原来的数是 −3。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '实际问题与方程',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '标价', answer: '150', suffix: '元', placeholder: '标价' },
                { label: '售价', answer: '120', suffix: '元', placeholder: '售价' }
              ],
              solution: '设每件商品的标价为 x 元，则售价为 0.8x 元。根据“售价 − 进价 = 利润”列方程：0.8x − 100 = 20，移项得 0.8x = 120，解得 x = 150；售价 0.8 × 150 = 120（元）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '12',
              suffix: '天',
              solution: '把总工程量看作 1，甲队每天完成 1/20，乙队每天完成 1/30。设两队合作 x 天完成，列方程 x/20 + x/30 = 1，两边同乘 60 得 3x + 2x = 60，5x = 60，解得 x = 12，即需要 12 天完成。'
            }
          ]
        }
      }
    },

  // [junior-rest-pages-start]
  'j-rational-know':   {
      name: '有理数的认识 经典/易错/高频卷',
      scope: '七年级上册 · 第 1 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '正数和负数',
          answer: 'B',
          explain: '向东和向西是相反意义的量，向东记为正，则向西记为负，向西走 3 m 记作 −3 m。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '有理数的分类',
          answer: 'C',
          explain: '−3、0 是整数，22/7、−1.5 是分数，它们都是有理数；π 是无限不循环小数，是无理数。所以有理数有 4 个。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '数轴',
          answer: 'B',
          explain: '在数轴上向右移动，数变大：−2 + 4 = 2，所以表示的数是 2。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '相反数',
          answer: 'A',
          explain: '只有符号不同的两个数互为相反数，所以 −2024 的相反数是 2024。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '绝对值',
          answer: 'B',
          explain: '负数的绝对值是它的相反数，所以 |−3/4| = 3/4。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '绝对值',
          answer: 'C',
          explain: '绝对值等于 5 的数在数轴上到原点的距离是 5，原点左右各有一个，即 5 和 −5，所以是 ±5。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '有理数的大小比较',
          answer: 'A',
          explain: '先化简：−(−2) = 2，|−1| = 1。四个数中 −3 在数轴上最靠左，所以最小的数是 −3。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '数轴',
          answer: 'C',
          explain: '在 −1 的右边 3 个单位是 −1 + 3 = 2；在 −1 的左边 3 个单位是 −1 − 3 = −4。所以是 2 或 −4。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '相反数',
          answer: 'A',
          explain: '互为相反数的两个数只有符号不同，它们的和是 0，即 a + b = 0；它们的绝对值相等，|a| = |b|，所以 D 错。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '绝对值',
          answer: 'B',
          explain: '几个非负数的和为 0，则每个非负数都等于 0：x − 2 = 0 得 x = 2，y + 3 = 0 得 y = −3，所以 x + y = 2 + (−3) = −1。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '正数和负数',
          blanks: [
            {
              answer: '−50',
              accept: ['-50'],
              placeholder: '元'
            },
            { answer: '负数', placeholder: '正数/负数' }
          ],
          explain: '收入和支出是相反意义的量，支出记为负，即 −50 元；−5 小于 0，是负数。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '有理数的分类',
          blanks: [
            { answer: '1', placeholder: '个数' },
            { answer: '2', placeholder: '个数' }
          ],
          explain: '正整数只有 10 这 1 个；负有理数有 −7 和 −2/3 共 2 个；0 既不是正数也不是负数。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '相反数',
          blanks: [
            { answer: '3', placeholder: '相反数' },
            { answer: '0', placeholder: '数' }
          ],
          explain: '−3 的相反数是 3；0 的相反数是 0，只有 0 的相反数等于它本身。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '绝对值',
          blanks: [
            { answer: '0', placeholder: '数' },
            {
              answer: '±3',
              accept: ['3或-3', '-3或3', '3 和 -3', '3, -3'],
              placeholder: '数'
            }
          ],
          explain: '任何数的绝对值都是非负数，最小为 0，且 |0| = 0；到原点距离为 3 的点有两个，即 3 和 −3，记作 ±3。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '数轴',
          blanks: [
            { answer: '左', placeholder: '左/右' },
            {
              answer: '0.5',
              accept: ['1/2'],
              placeholder: '距离'
            }
          ],
          explain: '−2.5 < −2，所以表示 −2.5 的点在表示 −2 的点的左边；距离为 |−2.5 − (−2)| = 0.5 个单位长度。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '有理数的大小比较',
          blanks: [
            {
              answer: '>',
              accept: ['大于', '＞'],
              placeholder: '符号'
            },
            {
              answer: '<',
              accept: ['小于', '＜'],
              placeholder: '符号'
            }
          ],
          explain: '两个负数比较，绝对值大的反而小：5/6 = 20/24，7/8 = 21/24，5/6 < 7/8，所以 −5/6 > −7/8。−|−3| = −3，−(−3) = 3，−3 < 3。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '数轴',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '3',
              solution: '到原点的距离就是 −3 的绝对值：|−3| = 3。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '6',
              solution: '两点间的距离等于右边点表示的数减去左边点表示的数：4 − (−2) = 4 + 2 = 6。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '2',
              solution: '在数轴上从 −1 向右移动 3 个单位：−1 + 3 = 2。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '绝对值',
          items: [
            { label: '（1）', points: 4, answer: '7', solution: '−7 的相反数是 7。' },
            {
              label: '（2）',
              points: 4,
              answer: '10',
              solution: '|−7| = 7，|3| = 3，所以 |−7| + |3| = 7 + 3 = 10。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '−4',
              accept: ['-4'],
              solution: '绝对值等于 4 的数有 4 和 −4，又 a < 0，所以 a = −4。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '有理数的大小比较',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '−5/6 与 −7/8',
                  answer: '>',
                  accept: ['大于', '＞'],
                  placeholder: '填符号'
                },
                {
                  label: '|−4| − |−9|',
                  answer: '−5',
                  accept: ['-5'],
                  placeholder: '结果'
                }
              ],
              solution: '5/6 = 20/24，7/8 = 21/24，因为 20/24 < 21/24，所以 −5/6 > −7/8；|−4| − |−9| = 4 − 9 = −5。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '0',
              solution: '绝对值小于 3 的整数有 −2、−1、0、1、2，它们的和是 (−2) + (−1) + 0 + 1 + 2 = 0。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '绝对值',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '同号时 a + b',
                  answer: '8 或 −8',
                  accept: ['±8', '-8或8', '8或-8', '8, -8'],
                  placeholder: '结果'
                },
                {
                  label: '异号时 a + b',
                  answer: '2 或 −2',
                  accept: ['±2', '-2或2', '2或-2', '2, -2'],
                  placeholder: '结果'
                }
              ],
              solution: '由 |a| = 3 得 a = ±3，由 |b| = 5 得 b = ±5。同号时：a = 3、b = 5 得和为 8；a = −3、b = −5 得和为 −8，即 ±8。异号时：a = 3、b = −5 得和为 −2；a = −3、b = 5 得和为 2，即 ±2。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '3',
              solution: '两个非负数的和为 0，则 x − 1 = 0 且 y + 2 = 0，得 x = 1，y = −2，所以 x − y = 1 − (−2) = 3。'
            }
          ]
        }
      }
    },

  'j-rational-calc':   {
      name: '有理数的运算 经典/易错/高频卷',
      scope: '七年级上册 · 第 1 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '有理数的加法',
          answer: 'A',
          explain: '异号两数相加，取绝对值较大的加数的符号，并用较大的绝对值减去较小的绝对值：5 − 3 = 2。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '有理数的减法',
          answer: 'C',
          explain: '减去一个数等于加上它的相反数：2 − (−3) = 2 + 3 = 5。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '有理数的乘法',
          answer: 'A',
          explain: '两数相乘，同号得正：4 × 2.5 = 10，所以 (−4) × (−2.5) = 10。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '有理数的除法',
          answer: 'B',
          explain: '两数相除，异号得负：12 ÷ 3 = 4，所以 (−12) ÷ 3 = −4。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '乘方与科学记数法',
          answer: 'B',
          explain: '(−2)<sup>3</sup> 表示 3 个 −2 相乘：(−2) × (−2) × (−2) = −8。负数的奇次方是负数。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '乘方与科学记数法',
          answer: 'B',
          explain: '科学记数法的形式是 a × 10<sup>n</sup>，其中 1 ≤ |a| < 10，n 等于整数位数减 1。36000 是 5 位整数，n = 4，a = 3.6，即 3.6 × 10<sup>4</sup>。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '有理数的乘法',
          answer: 'A',
          explain: '同号得正，并把绝对值相乘：1/2 × 2/3 = 1/3。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '有理数的混合运算',
          answer: 'A',
          explain: '−3<sup>2</sup> 表示 3 的平方的相反数，等于 −9；(−3)<sup>2</sup> 表示 −3 的平方，等于 9。所以原式 = −9 + 9 = 0。注意两式的区别。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '有理数的减法',
          answer: 'D',
          explain: 'A：3 + 2 = 5；B：2；C：6；D：(−2)<sup>3</sup> = −8，是负数。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '有理数的除法',
          answer: 'C',
          explain: 'ab < 0 说明 a、b 异号；a + b > 0 说明和的符号与绝对值较大的加数相同，是正数，即正数的绝对值较大。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '有理数的加法',
          blanks: [
            {
              answer: '−3',
              accept: ['-3'],
              placeholder: '结果'
            },
            {
              answer: '−5',
              accept: ['-5'],
              placeholder: '结果'
            }
          ],
          explain: '(−7) + 4 异号相加，取绝对值较大的 −7 的符号，7 − 4 = 3，得 −3；0 加任何数仍得这个数，得 −5。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '有理数的除法',
          blanks: [
            {
              answer: '−1/18',
              accept: ['-1/18'],
              placeholder: '倒数'
            },
            { answer: '2', placeholder: '结果' }
          ],
          explain: '乘积为 1 的两个数互为倒数，−18 × (−1/18) = 1，所以 −18 的倒数是 −1/18；同号相除得正，8 ÷ 4 = 2。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '乘方与科学记数法',
          blanks: [
            { answer: '65000', placeholder: '原数' },
            { answer: '5', placeholder: '指数' }
          ],
          explain: '6.5 × 10<sup>4</sup> 把 6.5 的小数点向右移动 4 位得 65000；−320000 是 6 位数，n = 6 − 1 = 5，即 −3.2 × 10<sup>5</sup>。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '有理数的乘法',
          blanks: [
            { answer: '2', placeholder: '结果' },
            { answer: '16', placeholder: '结果' }
          ],
          explain: '(−3) × (−1/3) = 1，再乘 2 得 2；(−2)<sup>4</sup> 表示 4 个 −2 相乘，负数的偶次方为正，等于 16。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '有理数的减法',
          blanks: [
            { answer: '7', placeholder: '距离' },
            { answer: '2', placeholder: '数' }
          ],
          explain: '两点间距离 = 3 − (−4) = 7；向右移动 6 个单位：−4 + 6 = 2。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '有理数的混合运算',
          blanks: [
            { answer: '0', placeholder: '结果' },
            { answer: '2', placeholder: '结果' }
          ],
          explain: '(−1) 的偶次方是 1，奇次方是 −1，所以原式 = 1 + (−1) = 0；−2<sup>2</sup> = −4，−4 × (−1/2) = 2。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '有理数的加法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '4',
              solution: '异号相加，取绝对值较大的 12 的符号，12 − 8 = 4，所以结果为 4。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−4',
              accept: ['-4'],
              solution: '减去一个数等于加上它的相反数：(−7) − (−3) = (−7) + 3 = −4。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '4',
              solution: '原式 = (−6) + 2 + 8 = −4 + 8 = 4。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '有理数的除法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '6',
              solution: '原式 = (−12) ÷ (−2) = 6。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−2',
              accept: ['-2'],
              solution: '原式 = 4 × (−1/2) = −2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1',
              solution: '(−3)<sup>2</sup> = 9，2<sup>3</sup> = 8，原式 = 9 − 8 = 1。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '有理数的混合运算',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '第一式', answer: '4', placeholder: '结果' },
                { label: '第二式', answer: '0', placeholder: '结果' }
              ],
              solution: '(−2)<sup>3</sup> = −8，(−3) × (−4) = 12，原式 = −8 + 12 = 4。−1<sup>4</sup> = −1，1/3 − 1/2 = −1/6，(−1/6) × 6 = −1，原式 = −1 − (−1) = 0。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '−5',
              accept: ['-5'],
              suffix: '℃',
              solution: '−3 + 8 − 10 = 5 − 10 = −5（℃），所以夜间气温是 −5℃。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '乘方与科学记数法',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'a', answer: '9.6', placeholder: 'a' },
                { label: 'n', answer: '6', placeholder: 'n' }
              ],
              solution: '9600000 是 7 位数，n = 7 − 1 = 6，a = 9.6，即 9.6 × 10<sup>6</sup> km<sup>2</sup>。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '−8',
              accept: ['-8'],
              solution: '由 |m| = 2 且 m < 0 得 m = −2，所以 m<sup>3</sup> = (−2)<sup>3</sup> = −8。'
            }
          ]
        }
      }
    },

  'j-root':   {
      name: '平方根与立方根 经典/易错/高频卷',
      scope: '七年级下册 · 第 6 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '算术平方根',
          answer: 'A',
          explain: '算术平方根是正的平方根，3<sup>2</sup> = 9，所以 9 的算术平方根是 3。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '平方根',
          answer: 'C',
          explain: '因为 (±4)<sup>2</sup> = 16，所以 16 的平方根有两个，是 ±4。注意“平方根”与“算术平方根”的区别。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '立方根',
          answer: 'A',
          explain: '因为 (−2)<sup>3</sup> = −8，所以 −8 的立方根是 −2。负数有立方根，且是负数。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '算术平方根',
          answer: 'C',
          explain: '只有非负数才有算术平方根，负数没有平方根也没有算术平方根，所以 −9 没有算术平方根。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '平方根',
          answer: 'D',
          explain: 'x 是 5 的平方根。5 的平方根是 ±√5，用符号表示为 x = ±√5。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '立方根',
          answer: 'B',
          explain: 'A：∛8 = 2，只有一个值；B：(−3)<sup>3</sup> = −27，正确；C：√16 表示算术平方根，等于 4；D：4<sup>3</sup> = 64，∛64 = 4。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '开平方',
          answer: 'A',
          explain: '平方根是 ±3 的数是 (±3)<sup>2</sup> = 9。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '平方根立方根性质',
          answer: 'C',
          explain: '由非负数的和为 0，得 x − 4 = 0，y + 3 = 0，x = 4，y = −3，x + y = 1。1 的平方根是 ±1。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '立方根',
          answer: 'B',
          explain: '由立方根的定义，x = (−2)<sup>3</sup> = −8。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '平方根立方根性质',
          answer: 'C',
          explain: 'A：0 的平方根只有一个，错误；B：负数有立方根，错误；C：(−2)<sup>3</sup> = −8，正确；D：√9 = 3，3 的平方根是 ±√3，错误。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '算术平方根',
          blanks: [
            { answer: '4', placeholder: '结果' },
            { answer: '0', placeholder: '结果' }
          ],
          explain: '4<sup>2</sup> = 16，16 的算术平方根是 4；0 的算术平方根是 0。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '平方根',
          blanks: [
            {
              answer: '±5',
              accept: ['5和-5', '5或-5', '±5', '-5和5'],
              placeholder: '平方根'
            },
            { answer: '0.09', placeholder: '这个数' }
          ],
          explain: '(±5)<sup>2</sup> = 25，所以 25 的平方根是 ±5；平方根是 ±0.3 的数是 (±0.3)<sup>2</sup> = 0.09。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '立方根',
          blanks: [
            {
              answer: '−3',
              accept: ['-3'],
              placeholder: '立方根'
            },
            { answer: '4', placeholder: '结果' }
          ],
          explain: '(−3)<sup>3</sup> = −27，所以 −27 的立方根是 −3；4<sup>3</sup> = 64，所以 ∛64 = 4。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '开立方',
          blanks: [
            {
              answer: '−1/2',
              accept: ['-1/2', '-0.5'],
              placeholder: 'x'
            },
            {
              answer: '±3',
              accept: ['3和-3', '3或-3', '-3和3'],
              placeholder: '平方根'
            }
          ],
          explain: '(−1/2)<sup>3</sup> = −1/8，所以 x = −1/2；√81 = 9，求的是 9 的平方根，为 ±3。注意不能写成 ±9。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '算术平方根',
          blanks: [
            { answer: '9', placeholder: 'a' },
            { answer: '3', placeholder: 'x' }
          ],
          explain: '√a = 3 表示 a 的算术平方根是 3，a = 3<sup>2</sup> = 9；x 是 9 的正的平方根，x = 3。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '平方根立方根性质',
          blanks: [
            { answer: '2', placeholder: 'a' },
            { answer: '9', placeholder: '这个数' }
          ],
          explain: '一个正数的两个平方根互为相反数，所以 (a + 1) + (2a − 7) = 0，3a − 6 = 0，a = 2。此时两个平方根是 3 和 −3，这个正数是 3<sup>2</sup> = 9。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '平方根',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '±7',
              accept: ['7和-7', '7或-7', '-7和7'],
              solution: '因为 (±7)<sup>2</sup> = 49，所以 49 的平方根是 ±7。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '4',
              solution: '因为 4<sup>3</sup> = 64，所以 64 的立方根是 4。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '5',
              solution: '(−5)<sup>2</sup> = 25，25 的算术平方根是 5。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '开平方',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '±4',
              accept: ['4和-4', '4或-4', '-4和4'],
              solution: '移项得 x<sup>2</sup> = 16，开平方得 x = ±4。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−3',
              accept: ['-3'],
              solution: '移项得 x<sup>3</sup> = −27，开立方得 x = −3。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '±3',
              accept: ['3和-3', '3或-3', '-3和3'],
              solution: '两边同除以 4 得 x<sup>2</sup> = 9，开平方得 x = ±3。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '平方根立方根性质',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'a', answer: '5', placeholder: 'a' },
                { label: 'b', answer: '2', placeholder: 'b' }
              ],
              solution: '2a − 1 的平方根是 ±3，则 2a − 1 = 9，2a = 10，a = 5；3b + 2 的立方根是 2，则 3b + 2 = 2<sup>3</sup> = 8，3b = 6，b = 2。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              solution: '两个平方根互为相反数：(a − 1) + (2a + 4) = 0，3a + 3 = 0，a = −1。两个平方根是 −2 和 2，所以 x = (±2)<sup>2</sup> = 4。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '算术平方根',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '第一式', answer: '7', placeholder: '结果' },
                { label: '第二式', answer: '6', placeholder: '结果' }
              ],
              solution: '√25 = 5，∛(−8) = −2，原式 = 5 − (−2) = 7；|−3| = 3，√9 = 3，原式 = 3 + 3 = 6。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '12',
              suffix: 'cm',
              solution: '设边长为 x cm（x > 0），则 x<sup>2</sup> = 144，x = √144 = 12，所以边长是 12 cm。'
            }
          ]
        }
      }
    },

  'j-real-calc':   {
      name: '实数及其运算 经典/易错/高频卷',
      scope: '七年级下册 · 第 6 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '无理数的认识',
          answer: 'C',
          explain: '22/7 是分数，√4 = 2 是整数，0.333… 是循环小数，它们都是有理数；π 是无限不循环小数，是无理数。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '无理数的认识',
          answer: 'A',
          explain: '√9 = 3 是整数，0、1/3、−0.5 都是有理数，只有 π 是无理数，共 1 个。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '实数的性质',
          answer: 'A',
          explain: '只有符号不同的两个数互为相反数，所以 −√2 的相反数是 √2。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '实数与数轴',
          answer: 'A',
          explain: '−√2 ≈ −1.414，在 −2 和 −1 之间；√2 ≈ 1.414；−2.5 < −2；0 > −1。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '实数的性质',
          answer: 'A',
          explain: '因为 √5 ≈ 2.236 > 2，所以 √5 − 2 > 0，负数的绝对值是它的相反数，正数的绝对值是它本身，结果为 √5 − 2。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '实数的运算',
          answer: 'B',
          explain: '√4 = 2，∛8 = 2，原式 = 2 + 2 = 4。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '实数的运算',
          answer: 'A',
          explain: '(√3)<sup>2</sup> = 3，√16 = 4，原式 = 3 − 4 = −1。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '实数的大小比较',
          answer: 'A',
          explain: '−√5 ≈ −2.236，−2.236 < −2 < 0 < 1/2，所以最小的数是 −√5。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '实数的估算',
          answer: 'B',
          explain: '因为 3<sup>2</sup> = 9，4<sup>2</sup> = 16，9 < 10 < 16，所以 3 < √10 < 4。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '实数的性质',
          answer: 'A',
          explain: 'A 正确；B：√4 = 2 是有理数；C：√2 + (−√2) = 0 是有理数；D：无限循环小数是有理数。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '无理数的认识',
          blanks: [
            { answer: '无理数', placeholder: '有理数/无理数' },
            { answer: '有理数', placeholder: '有理数/无理数' }
          ],
          explain: 'π 是无限不循环小数，是无理数；√9 = 3，是整数，是有理数。判断要看化简后的结果。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '实数的性质',
          blanks: [
            {
              answer: '−√7',
              accept: ['-√7', '-根号7', '负根号7'],
              placeholder: '相反数'
            },
            {
              answer: '√7',
              accept: ['根号7'],
              placeholder: '绝对值'
            }
          ],
          explain: '√7 的相反数是 −√7；正数的绝对值是它本身，|√7| = √7。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '实数与数轴',
          blanks: [
            { answer: '左', placeholder: '左/右' },
            {
              answer: '−√2',
              accept: ['-√2', '-根号2', '负根号2'],
              placeholder: '较大的数'
            }
          ],
          explain: '−√2 ≈ −1.414 < −1，所以表示 −√2 的点在表示 −1 的点的左边；−1.414 > −1.5，所以较大的数是 −√2。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '实数的运算',
          blanks: [
            {
              answer: '√2 − 1',
              accept: ['√2-1', '-1+√2', '根号2-1'],
              placeholder: '结果'
            },
            { answer: '2', placeholder: '结果' }
          ],
          explain: '1 − √2 < 0，其绝对值为 √2 − 1；√25 = 5，√9 = 3，5 − 3 = 2。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '实数的估算',
          blanks: [
            { answer: '4', placeholder: '整数部分' },
            {
              answer: '√17 − 4',
              accept: ['√17-4', '-4+√17', '根号17-4'],
              placeholder: '小数部分'
            }
          ],
          explain: '因为 4<sup>2</sup> = 16，5<sup>2</sup> = 25，所以 4 < √17 < 5，整数部分是 4；小数部分 = 原数 − 整数部分 = √17 − 4。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '实数的运算',
          blanks: [
            { answer: '5', placeholder: '结果' }
          ],
          explain: 'a + b = 0，cd = 1，m<sup>2</sup> = |m|<sup>2</sup> = 4，原式 = 0 + 1 + 4 = 5。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '实数的运算',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '6',
              solution: '6<sup>2</sup> = 36，所以 √36 = 6。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−5',
              accept: ['-5'],
              solution: '(−5)<sup>3</sup> = −125，所以 ∛(−125) = −5。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1/2',
              accept: ['0.5'],
              solution: '(1/2)<sup>2</sup> = 1/4，所以 √(1/4) = 1/2。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '实数的运算',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '5',
              solution: '|−2| = 2，√9 = 3，原式 = 2 + 3 = 5。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '7',
              solution: '√16 = 4，∛(−27) = −3，原式 = 4 − (−3) = 7。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '7',
              solution: '(√5)<sup>2</sup> = 5，√4 = 2，原式 = 5 + 2 = 7。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '实数的运算',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '第一式', answer: '5', placeholder: '结果' },
                {
                  label: '第二式',
                  answer: '2 − √3',
                  accept: ['2-√3', '-√3+2', '2-根号3'],
                  placeholder: '结果'
                }
              ],
              solution: '√81 = 9，∛(−64) = −4，原式 = 9 + (−4) = 5；因为 √3 ≈ 1.732 < 2，所以 √3 − 2 < 0，|√3 − 2| = 2 − √3。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '3',
              suffix: 'cm',
              solution: '设棱长为 x cm，则 x<sup>3</sup> = 27，x = ∛27 = 3，所以棱长是 3 cm。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '实数的估算',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '√5 的整数部分', answer: '2', placeholder: '整数' },
                {
                  label: '√5 − 2 的相反数',
                  answer: '2 − √5',
                  accept: ['2-√5', '-√5+2', '2-根号5'],
                  placeholder: '结果'
                }
              ],
              solution: '因为 2<sup>2</sup> = 4，3<sup>2</sup> = 9，所以 2 < √5 < 3，√5 的整数部分是 2；√5 − 2 的相反数是 −(√5 − 2) = 2 − √5。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '15',
              solution: '√a 的整数部分是 3，则 3 ≤ √a < 4，所以 9 ≤ a < 16。a 是整数，最大可取 15。'
            }
          ]
        }
      }
    },

  'j-integral-addsub':   {
      name: '整式的加减 经典/易错/高频卷',
      scope: '七年级上册 · 第 2 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '单项式',
          answer: 'A',
          explain: '单项式中的数字因数是系数，即 −3；所有字母的指数之和是次数，2 + 1 = 3，所以次数是 3。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '多项式',
          answer: 'B',
          explain: '多项式的次数是次数最高的项的次数，2x<sup>2</sup> 的次数是 2，所以是 2 次；共有 2x<sup>2</sup>、−3x、1 三项。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '同类项',
          answer: 'C',
          explain: '同类项要求所含字母相同，且相同字母的指数也相同。5m<sup>2</sup>n 与 −7nm<sup>2</sup> 都含 m、n，且 m 的指数都是 2、n 的指数都是 1，是同类项。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '合并同类项',
          answer: 'B',
          explain: '系数相加，字母和字母的指数不变：3 − 5 = −2，所以结果是 −2a。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '去括号',
          answer: 'B',
          explain: '括号前是负号，去括号后括号里各项都变号：a − (b − c) = a − b + c，B 正确、A 错误；括号前是正号，去括号后各项不变号，C 应为 a + b − c；D 应为 a − b − c。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '整式的加减运算',
          answer: 'A',
          explain: '所求多项式 = (5x<sup>2</sup> + x) − (3x<sup>2</sup> − 2x) = 5x<sup>2</sup> + x − 3x<sup>2</sup> + 2x = 2x<sup>2</sup> + 3x。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '同类项',
          answer: 'A',
          explain: '同类项中相同字母的指数相同，所以 m = 2，n = 3，m + n = 5。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '整式的加减运算',
          answer: 'A',
          explain: '去括号得 2a − 2b − 3a − 3b，合并同类项得 −a − 5b。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '整式的加减运算',
          answer: 'A',
          explain: '把 a − 2b 看作一个整体：6 − 2a + 4b = 6 − 2(a − 2b) = 6 − 2 × 3 = 0。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '整式的加减运算',
          answer: 'A',
          explain: '原两位数是 10a + b，新两位数是 10b + a，差为 (10a + b) − (10b + a) = 9a − 9b。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '单项式',
          blanks: [
            {
              answer: '−5',
              accept: ['-5'],
              placeholder: '系数'
            },
            { answer: '3', placeholder: '次数' }
          ],
          explain: '系数是数字因数 −5；次数是字母指数之和 2 + 1 = 3。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '多项式',
          blanks: [
            { answer: '3', placeholder: '次数' },
            {
              answer: '三',
              accept: ['3'],
              placeholder: '项数'
            },
            { answer: '1', placeholder: '常数项' }
          ],
          explain: '最高次项 3x<sup>2</sup>y 的次数是 2 + 1 = 3，所以是三次多项式；共有三项，不含字母的项 1 是常数项。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '合并同类项',
          blanks: [
            {
              answer: '−3x^2',
              accept: ['-3x^2', '-3x2'],
              placeholder: '结果'
            },
            {
              answer: '−2a + b',
              accept: ['-2a+b', 'b-2a'],
              placeholder: '结果'
            }
          ],
          explain: '4 − 7 = −3，得 −3x<sup>2</sup>；3a − 5a = −2a，2b − b = b，得 −2a + b。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '去括号',
          blanks: [
            {
              answer: 'a − 2b + c',
              accept: ['a-2b+c'],
              placeholder: '结果'
            },
            {
              answer: '−3x + y',
              accept: ['-3x+y', 'y-3x'],
              placeholder: '结果'
            }
          ],
          explain: '括号前是负号，去括号后括号里各项都变号：a − 2b + c；−3x + y。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '整式的加减运算',
          blanks: [
            { answer: '1', placeholder: '值' },
            { answer: '5', placeholder: '值' }
          ],
          explain: '3a − 3b − 5 = 3(a − b) − 5 = 3 × 2 − 5 = 1；2x + 4y − 1 = 2(x + 2y) − 1 = 2 × 3 − 1 = 5。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '同类项',
          blanks: [
            { answer: '3', placeholder: 'm' },
            { answer: '2', placeholder: 'n' },
            {
              answer: 'x^2y^3',
              accept: ['x2y3', 'x²y³'],
              placeholder: '和'
            }
          ],
          explain: '两项的和仍是单项式，说明它们是同类项：n = 2，m = 3。3x<sup>2</sup>y<sup>3</sup> + (−2x<sup>2</sup>y<sup>3</sup>) = x<sup>2</sup>y<sup>3</sup>。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '整式的加减运算',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '4x^2 + 2x − 2',
              accept: ['4x^2+2x-2', '4x2+2x-2'],
              solution: '去括号：3x<sup>2</sup> − 2x + 1 + x<sup>2</sup> + 4x − 3，合并同类项得 4x<sup>2</sup> + 2x − 2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: 'a + b',
              accept: ['a+b'],
              solution: '去括号得 3a − 2a + b，合并同类项得 a + b。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '3x − 4y',
              accept: ['3x-4y'],
              solution: '去括号得 5x − 10y − 2x + 6y，合并同类项得 3x − 4y。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '整式的加减运算',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '2',
              solution: '合并同类项得 −x，当 x = −2 时，原式 = −(−2) = 2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '9',
              solution: '去括号得 3a<sup>2</sup> − ab + 1 − 2a<sup>2</sup> + 2ab − 2，合并得 a<sup>2</sup> + ab − 1。当 a = 2，b = 3 时，原式 = 4 + 6 − 1 = 9。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '11',
              solution: '2x<sup>2</sup> − 4x + 5 = 2(x<sup>2</sup> − 2x) + 5 = 2 × 3 + 5 = 11。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '整式的加减运算',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '化简结果',
                  answer: '3a^2 + 3',
                  accept: ['3a^2+3', '3a2+3'],
                  placeholder: '结果'
                },
                { label: '当 a = −1 时的值', answer: '6', placeholder: '值' }
              ],
              solution: '去括号得 5a<sup>2</sup> + 2a − 1 − 2a<sup>2</sup> − 2a + 4，合并得 3a<sup>2</sup> + 3。当 a = −1 时，原式 = 3 × (−1)<sup>2</sup> + 3 = 6。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '3x^2 + 2x − 3',
              accept: ['3x^2+2x-3', '3x2+2x-3'],
              solution: '(5x<sup>2</sup> − x − 2) − (2x<sup>2</sup> − 3x + 1) = 5x<sup>2</sup> − x − 2 − 2x<sup>2</sup> + 3x − 1 = 3x<sup>2</sup> + 2x − 3。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '合并同类项',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '2a − 4b − 1', answer: '5', placeholder: '值' },
                { label: '6x − 3y − 5', answer: '7', placeholder: '值' }
              ],
              solution: '2a − 4b − 1 = 2(a − 2b) − 1 = 2 × 3 − 1 = 5；6x − 3y − 5 = 3(2x − y) − 5 = 3 × 4 − 5 = 7。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '−1',
              accept: ['-1'],
              solution: '两式之差为 (2 − b)x<sup>2</sup> + (a + 3)x − 6y + 7。与 x 的取值无关，则含 x 项的系数都为 0：2 − b = 0，b = 2；a + 3 = 0，a = −3。所以 a + b = −1。'
            }
          ]
        }
      }
    },

  'j-formula':   {
      name: '乘法公式 经典/易错/高频卷',
      scope: '八年级上册 · 第 14 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '平方差公式',
          answer: 'A',
          explain: '相同项是 x，相反项是 3 和 −3，用平方差公式得 x<sup>2</sup> − 3<sup>2</sup> = x<sup>2</sup> − 9。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '平方差公式',
          answer: 'C',
          explain: '平方差公式要求两项中一项完全相同、另一项互为相反数。(2x + y)(2x − y) 符合；A、B、D 中两项都互为相反数，结果都是完全平方的相反数。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '完全平方公式',
          answer: 'C',
          explain: '(x − 2)<sup>2</sup> = x<sup>2</sup> − 2 × x × 2 + 2<sup>2</sup> = x<sup>2</sup> − 4x + 4。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '完全平方公式',
          answer: 'C',
          explain: '(2a + 1)<sup>2</sup> = (2a)<sup>2</sup> + 2 × 2a × 1 + 1<sup>2</sup> = 4a<sup>2</sup> + 4a + 1。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '平方差公式的应用',
          answer: 'A',
          explain: '102 × 98 = (100 + 2)(100 − 2) = 100<sup>2</sup> − 2<sup>2</sup> = 10000 − 4 = 9996。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '完全平方公式的应用',
          answer: 'B',
          explain: '101<sup>2</sup> = (100 + 1)<sup>2</sup> = 10000 + 200 + 1 = 10201。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '添括号法则',
          answer: 'B',
          explain: '添括号后，括号前是负号，括到括号里的各项都要变号：a − b + c = a − (b − c)，B 正确；C 应为 a + (b − c)；D 应为 a + (b − c)。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '完全平方公式的应用',
          answer: 'A',
          explain: 'x<sup>2</sup> + y<sup>2</sup> = (x + y)<sup>2</sup> − 2xy = 25 − 12 = 13。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '平方差公式的应用',
          answer: 'A',
          explain: 'a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b)，所以 a − b = 12 ÷ 4 = 3。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '乘法公式的综合',
          answer: 'A',
          explain: '(x + m)(x − 3) = x<sup>2</sup> + (m − 3)x − 3m。不含 x 的一次项，则 m − 3 = 0，m = 3。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '平方差公式',
          blanks: [
            {
              answer: 'a^2 − b^2',
              accept: ['a^2-b^2', 'a2-b2', 'a²-b²'],
              placeholder: '公式'
            }
          ],
          explain: '两数和与这两数差的积，等于这两数的平方差，即 (a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '完全平方公式',
          blanks: [
            { answer: '2ab', placeholder: '所缺项' }
          ],
          explain: '(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>，中间项是两数积的 2 倍，不要漏掉。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '平方差公式的应用',
          blanks: [
            { answer: '1', placeholder: '结果' },
            {
              answer: 'x^2 − 9',
              accept: ['x^2-9', 'x2-9'],
              placeholder: '结果'
            }
          ],
          explain: '2023 × 2025 = (2024 − 1)(2024 + 1) = 2024<sup>2</sup> − 1，所以原式 = 1；(x + 3)(x − 3) = x<sup>2</sup> − 9。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '完全平方公式',
          blanks: [
            { answer: '13', placeholder: '值' },
            { answer: '1', placeholder: '值' }
          ],
          explain: 'x<sup>2</sup> + y<sup>2</sup> = (x + y)<sup>2</sup> − 2xy = 25 − 12 = 13；(x − y)<sup>2</sup> = x<sup>2</sup> + y<sup>2</sup> − 2xy = 13 − 12 = 1。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '平方差公式的应用',
          blanks: [
            { answer: '15', placeholder: '值' }
          ],
          explain: 'a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b) = 5 × 3 = 15。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '乘法公式的综合',
          blanks: [
            { answer: '7', placeholder: '值' }
          ],
          explain: '两边平方得 (x + 1/x)<sup>2</sup> = 9，展开得 x<sup>2</sup> + 2 + 1/x<sup>2</sup> = 9，所以 x<sup>2</sup> + 1/x<sup>2</sup> = 7。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '平方差公式',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '4x^2 − y^2',
              accept: ['4x^2-y^2', '4x2-y2'],
              solution: '用平方差公式：(2x)<sup>2</sup> − y<sup>2</sup> = 4x<sup>2</sup> − y<sup>2</sup>。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '9a^2 − 12a + 4',
              accept: ['9a^2-12a+4', '9a2-12a+4'],
              solution: '用完全平方公式：(3a)<sup>2</sup> − 2 × 3a × 2 + 2<sup>2</sup> = 9a<sup>2</sup> − 12a + 4。'
            },
            {
              label: '（3）',
              points: 4,
              answer: 'x^2 + 4xy + 4y^2',
              accept: ['x^2+4xy+4y^2', 'x2+4xy+4y2'],
              solution: '用完全平方公式：x<sup>2</sup> + 2 × x × 2y + (2y)<sup>2</sup> = x<sup>2</sup> + 4xy + 4y<sup>2</sup>。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '完全平方公式的应用',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '9999',
              solution: '99 × 101 = (100 − 1)(100 + 1) = 10000 − 1 = 9999。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '16',
              solution: 'a<sup>2</sup> − b<sup>2</sup> − 8b = (a + b)(a − b) − 8b = 4(a + b) − 8b = 4a + 4b − 8b = 4(a − b) = 16。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '20',
              solution: 'x<sup>2</sup> + y<sup>2</sup> = (x + y)<sup>2</sup> − 2xy = 36 − 16 = 20。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '乘法公式的综合',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '化简结果',
                  answer: '4x − 2',
                  accept: ['4x-2'],
                  placeholder: '结果'
                },
                {
                  label: '当 x = −1 时的值',
                  answer: '−6',
                  accept: ['-6'],
                  placeholder: '值'
                }
              ],
              solution: '原式 = (4x<sup>2</sup> − 1) − (4x<sup>2</sup> − 4x + 1) = 4x<sup>2</sup> − 1 − 4x<sup>2</sup> + 4x − 1 = 4x − 2。当 x = −1 时，原式 = −4 − 2 = −6。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '10',
              solution: '(x + y)<sup>2</sup> − (x − y)<sup>2</sup> = 4xy，所以 4xy = 49 − 9 = 40，xy = 10。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '完全平方公式的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '99<sup>2</sup>', answer: '9801', placeholder: '结果' },
                { label: '102<sup>2</sup>', answer: '10404', placeholder: '结果' }
              ],
              solution: '99<sup>2</sup> = (100 − 1)<sup>2</sup> = 10000 − 200 + 1 = 9801；102<sup>2</sup> = (100 + 2)<sup>2</sup> = 10000 + 400 + 4 = 10404。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              solution: '由 (a + b)<sup>2</sup> = 16 得 a<sup>2</sup> + b<sup>2</sup> + 2ab = 16，所以 2ab = 16 − 10 = 6。(a − b)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2ab = 10 − 6 = 4。'
            }
          ]
        }
      }
    },

  'j-integral-divide':   {
      name: '整式的除法 经典/易错/高频卷',
      scope: '八年级上册 · 第 14 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '同底数幂的除法',
          answer: 'B',
          explain: '同底数幂相除，底数不变，指数相减：a<sup>6 − 2</sup> = a<sup>4</sup>。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '同底数幂的除法',
          answer: 'A',
          explain: '先算幂的乘方：(x<sup>3</sup>)<sup>2</sup> = x<sup>6</sup>，再算除法：x<sup>6</sup> ÷ x<sup>4</sup> = x<sup>2</sup>。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '单项式除以单项式',
          answer: 'A',
          explain: '系数相除：12 ÷ 4 = 3；a<sup>3</sup> ÷ a = a<sup>2</sup>；b<sup>2</sup> ÷ b = b，所以结果是 3a<sup>2</sup>b。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '单项式除以单项式',
          answer: 'A',
          explain: '−8 ÷ 2 = −4；x<sup>4</sup> ÷ x<sup>2</sup> = x<sup>2</sup>；y<sup>3</sup> ÷ y = y<sup>2</sup>，结果为 −4x<sup>2</sup>y<sup>2</sup>。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '多项式除以单项式',
          answer: 'A',
          explain: '逐项相除：6a<sup>2</sup> ÷ 2a = 3a，4a ÷ 2a = 2，所以结果是 3a + 2。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '多项式除以单项式',
          answer: 'A',
          explain: '9x<sup>3</sup>y ÷ 3x<sup>2</sup>y = 3x，6x<sup>2</sup>y ÷ 3x<sup>2</sup>y = 2，所以结果是 3x − 2。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '整式的除法',
          answer: 'A',
          explain: '(x<sup>2</sup>y)<sup>3</sup> = x<sup>6</sup>y<sup>3</sup>，(xy)<sup>2</sup> = x<sup>2</sup>y<sup>2</sup>，相除得 x<sup>4</sup>y。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '同底数幂除法的逆用',
          answer: 'A',
          explain: 'a<sup>m − n</sup> = a<sup>m</sup> ÷ a<sup>n</sup> = 8 ÷ 2 = 4。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '整式的除法',
          answer: 'A',
          explain: '(a<sup>3</sup>)<sup>2</sup> = a<sup>6</sup>，按从左到右依次计算：a<sup>6</sup> ÷ a<sup>4</sup> = a<sup>2</sup>，a<sup>2</sup> × a = a<sup>3</sup>。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '整式除法的应用',
          answer: 'A',
          explain: '长 = 面积 ÷ 宽 = (6a<sup>2</sup> − 4a) ÷ 2a = 3a − 2（cm）。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '同底数幂的除法',
          blanks: [
            { answer: '相减', placeholder: '运算法则' },
            {
              answer: 'x^3',
              accept: ['x3'],
              placeholder: '结果'
            }
          ],
          explain: '同底数幂相除，指数相减：x<sup>5 − 2</sup> = x<sup>3</sup>。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '单项式除以单项式',
          blanks: [
            { answer: '3ab', placeholder: '结果' },
            {
              answer: '2x^2y',
              accept: ['2x2y'],
              placeholder: '结果'
            }
          ],
          explain: '15 ÷ 5 = 3，a<sup>2</sup> ÷ a = a，得 3ab；−6 ÷ (−3) = 2，x<sup>3</sup> ÷ x = x<sup>2</sup>，y<sup>2</sup> ÷ y = y，得 2x<sup>2</sup>y。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '多项式除以单项式',
          blanks: [
            {
              answer: '3x^2 − 2x',
              accept: ['3x^2-2x', '3x2-2x'],
              placeholder: '结果'
            },
            {
              answer: 'a + 1',
              accept: ['a+1'],
              placeholder: '结果'
            }
          ],
          explain: '12x<sup>3</sup> ÷ 4x = 3x<sup>2</sup>，−8x<sup>2</sup> ÷ 4x = −2x，得 3x<sup>2</sup> − 2x；a<sup>2</sup>b ÷ ab = a，ab ÷ ab = 1，得 a + 1。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '同底数幂除法的逆用',
          blanks: [
            { answer: '3', placeholder: '值' }
          ],
          explain: '3<sup>m − n</sup> = 3<sup>m</sup> ÷ 3<sup>n</sup> = 6 ÷ 2 = 3。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '整式的除法',
          blanks: [
            { answer: '1', placeholder: 'a' }
          ],
          explain: '8 ÷ 2 = 4；由 x<sup>3 − a</sup> = x<sup>2</sup> 得 a = 1，此时 y<sup>2 − 1</sup> = y，符合题意。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '整式除法的应用',
          blanks: [
            { answer: '6', placeholder: 'a' }
          ],
          explain: '(6x<sup>3</sup> − ax<sup>2</sup> + 3x) ÷ 3x = 2x<sup>2</sup> − (a/3)x + 1，与 2x<sup>2</sup> − 2x + 1 比较得 a/3 = 2，所以 a = 6。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '单项式除以单项式',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '−3ab',
              accept: ['-3ab'],
              solution: '−12 ÷ 4 = −3，a<sup>3</sup> ÷ a<sup>2</sup> = a，b<sup>2</sup> ÷ b = b，结果为 −3ab。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−4xy',
              accept: ['-4xy'],
              solution: '8 ÷ (−2) = −4，x<sup>2</sup> ÷ x = x，y<sup>3</sup> ÷ y<sup>2</sup> = y，结果为 −4xy。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '2a^2',
              accept: ['2a2'],
              solution: '(2a<sup>4</sup>)<sup>2</sup> = 4a<sup>8</sup>，4a<sup>8</sup> ÷ 2a<sup>6</sup> = 2a<sup>2</sup>。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '多项式除以单项式',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '3x^2 − 2x',
              accept: ['3x2-2x', '3x^2-2x'],
              solution: '18x<sup>3</sup> ÷ 6x = 3x<sup>2</sup>，−12x<sup>2</sup> ÷ 6x = −2x，结果为 3x<sup>2</sup> − 2x。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−4a + 2b',
              accept: ['-4a+2b', '2b-4a'],
              solution: '8a<sup>2</sup>b ÷ (−2ab) = −4a，−4ab<sup>2</sup> ÷ (−2ab) = 2b，结果为 −4a + 2b。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '2xy − 3',
              accept: ['2xy-3'],
              solution: '6x<sup>3</sup>y<sup>2</sup> ÷ 3x<sup>2</sup>y = 2xy，−9x<sup>2</sup>y ÷ 3x<sup>2</sup>y = −3，结果为 2xy − 3。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '整式除法的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '高（用含 a、b 的式子表示）',
                  answer: '3a − 2b',
                  accept: ['3a-2b'],
                  placeholder: '高'
                },
                {
                  label: '当 a = 2，b = 1 时高的值',
                  answer: '4',
                  suffix: 'cm',
                  placeholder: '值'
                }
              ],
              solution: '高 = 体积 ÷ 底面积 = (12a<sup>3</sup>b − 8a<sup>2</sup>b<sup>2</sup>) ÷ 4a<sup>2</sup>b = 3a − 2b（cm）。当 a = 2，b = 1 时，高 = 3 × 2 − 2 × 1 = 4（cm）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '6',
              solution: '2<sup>a − b + c</sup> = 2<sup>a</sup> ÷ 2<sup>b</sup> × 2<sup>c</sup> = 3 ÷ 6 × 12 = 6。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '整式的除法',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: 'x<sup>7</sup> ÷ x<sup>3</sup> × x<sup>2</sup>',
                  answer: 'x^6',
                  accept: ['x6'],
                  placeholder: '结果'
                },
                {
                  label: '(2x)<sup>3</sup> ÷ 4x<sup>2</sup>',
                  answer: '2x',
                  placeholder: '结果'
                }
              ],
              solution: 'x<sup>7</sup> ÷ x<sup>3</sup> = x<sup>4</sup>，x<sup>4</sup> × x<sup>2</sup> = x<sup>6</sup>；(2x)<sup>3</sup> = 8x<sup>3</sup>，8x<sup>3</sup> ÷ 4x<sup>2</sup> = 2x。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              solution: '(x<sup>2</sup>)<sup>n</sup> = x<sup>2n</sup>，x<sup>2n</sup> ÷ x<sup>3</sup> = x<sup>2n − 3</sup> = x<sup>5</sup>，所以 2n − 3 = 5，2n = 8，n = 4。'
            }
          ]
        }
      }
    },

  'j-factor-common':   {
      name: '提公因式法 经典/易错/高频卷',
      scope: '八年级上册 · 第 14 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '因式分解的意义',
          answer: 'B',
          explain: '因式分解是把一个多项式化成几个整式的积的形式。A 是整式乘法；C、D 的结果中仍含有加减，不是积的形式；只有 B 符合。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '公因式',
          answer: 'A',
          explain: '系数 6 和 3 的最大公因数是 3；都含字母 a、b，取最低次，所以公因式是 3ab。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '提公因式法',
          answer: 'A',
          explain: '公因式是 2x，提出后得 4x<sup>2</sup> ÷ 2x = 2x，−2x ÷ 2x = −1，所以 4x<sup>2</sup> − 2x = 2x(2x − 1)。C、D 没有提取完全。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '提公因式法',
          answer: 'A',
          explain: '首项是负的，先提出 −3a：−3a<sup>2</sup> ÷ (−3a) = a，6ab ÷ (−3a) = −2b，所以原式 = −3a(a − 2b)。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '公因式',
          answer: 'A',
          explain: '因为 (b − a) = −(a − b)，所以原式 = m(a − b) − n(a − b)，公因式是 a − b。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '注意事项',
          answer: 'B',
          explain: '−x ÷ x = −1，所以 x<sup>2</sup> − x = x(x − 1)。括号里的 −1 不能漏掉。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '提公因式法',
          answer: 'A',
          explain: 'y − x = −(x − y)，所以原式 = 2a(x − y) + 3b(x − y) = (x − y)(2a + 3b)。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '提公因式法的应用',
          answer: 'A',
          explain: '提公因式 2.4：原式 = 2.4 × (98 + 2) = 2.4 × 100 = 240。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '提公因式法的应用',
          answer: 'A',
          explain: '原式 = (a − b)(a − b) = (a − b)<sup>2</sup> = 3<sup>2</sup> = 9。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '因式分解综合',
          answer: 'A',
          explain: 'x<sup>2</sup> + 2x 各项都有公因式 x，得 x(x + 2)；x<sup>2</sup> − 4、x<sup>2</sup> + 2x + 1 用公式法，x<sup>2</sup> + 4 各项没有公因式。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '因式分解的意义',
          blanks: [
            {
              answer: '互逆',
              accept: ['互为逆运算', '相反'],
              placeholder: '关系'
            },
            {
              answer: '3(a + 2)',
              accept: ['3(a+2)'],
              placeholder: '结果'
            }
          ],
          explain: '因式分解与整式乘法互为逆变形；3a + 6 的公因式是 3，得 3(a + 2)。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '公因式',
          blanks: [
            {
              answer: '4a^2b',
              accept: ['4a2b', '4a²b'],
              placeholder: '公因式'
            }
          ],
          explain: '8 和 12 的最大公因数是 4；字母取 a、b，指数取最低次，得公因式 4a<sup>2</sup>b。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '提公因式法',
          blanks: [
            {
              answer: 'm(m − 3)',
              accept: ['m(m-3)'],
              placeholder: '结果'
            },
            {
              answer: '2xy(x + 2)',
              accept: ['2xy(x+2)'],
              placeholder: '结果'
            }
          ],
          explain: 'm<sup>2</sup> − 3m = m(m − 3)；2x<sup>2</sup>y + 4xy 的公因式是 2xy，得 2xy(x + 2)。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '注意事项',
          blanks: [
            {
              answer: '−3x(2x − 3)',
              accept: ['-3x(2x-3)', '3x(3-2x)'],
              placeholder: '结果'
            },
            {
              answer: '(a − b)(a + 1)',
              accept: ['(a-b)(a+1)', '(a+1)(a-b)'],
              placeholder: '结果'
            }
          ],
          explain: '首项为负，提 −3x：−6x<sup>2</sup> ÷ (−3x) = 2x，9x ÷ (−3x) = −3，得 −3x(2x − 3)。因为 b − a = −(a − b)，原式 = a(a − b) + (a − b) = (a − b)(a + 1)。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '提公因式法的应用',
          blanks: [
            { answer: '3900', placeholder: '结果' },
            { answer: '10', placeholder: '值' }
          ],
          explain: '39 × 37 + 39 × 63 = 39 × (37 + 63) = 39 × 100 = 3900；5a − 5b = 5(a − b) = 5 × 2 = 10。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '因式分解综合',
          blanks: [
            { answer: '6', placeholder: '值' }
          ],
          explain: 'a<sup>2</sup>b + ab<sup>2</sup> = ab(a + b) = 2 × 3 = 6。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '提公因式法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '5x(x − 2)',
              accept: ['5x(x-2)'],
              solution: '公因式是 5x，5x<sup>2</sup> ÷ 5x = x，−10x ÷ 5x = −2，所以 5x<sup>2</sup> − 10x = 5x(x − 2)。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '3a(a + 2b)',
              accept: ['3a(a+2b)'],
              solution: '公因式是 3a，得 3a(a + 2b)。'
            },
            {
              label: '（3）',
              points: 4,
              answer: 'x^2(x − 1)',
              accept: ['x^2(x-1)', 'x2(x-1)'],
              solution: '公因式是 x<sup>2</sup>，得 x<sup>2</sup>(x − 1)。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '提公因式法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '(x − y)(2m + 3n)',
              accept: ['(x-y)(2m+3n)', '(2m+3n)(x-y)'],
              solution: '公因式是 (x − y)，得 (x − y)(2m + 3n)。'
            },
            {
              label: '（2）',
              points: 4,
              answer: 'a(x − 2)(a + 1)',
              accept: ['a(x-2)(a+1)', '(x-2)a(a+1)'],
              solution: '因为 2 − x = −(x − 2)，原式 = a<sup>2</sup>(x − 2) + a(x − 2) = a(x − 2)(a + 1)。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '3ab(2a − 3b + 1)',
              accept: ['3ab(2a-3b+1)'],
              solution: '公因式是 3ab，括号内三项分别为 2a、−3b、+1，所以原式 = 3ab(2a − 3b + 1)。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '提公因式法的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '2.6 × 199 + 2.6', answer: '520', placeholder: '结果' },
                { label: '3.14 × 101 − 3.14', answer: '314', placeholder: '结果' }
              ],
              solution: '2.6 × 199 + 2.6 = 2.6 × (199 + 1) = 2.6 × 200 = 520；3.14 × 101 − 3.14 = 3.14 × (101 − 1) = 3.14 × 100 = 314。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '15',
              solution: 'a<sup>2</sup>b + ab<sup>2</sup> = ab(a + b) = 3 × 5 = 15。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '因式分解综合',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'a(a − b) + b(b − a)', answer: '1', placeholder: '值' },
                { label: '2x + 2y − 1', answer: '5', placeholder: '值' }
              ],
              solution: 'a(a − b) + b(b − a) = a(a − b) − b(a − b) = (a − b)<sup>2</sup> = (−1)<sup>2</sup> = 1；2x + 2y − 1 = 2(x + y) − 1 = 2 × 3 − 1 = 5。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '2025',
              solution: '由 m<sup>2</sup> + m − 1 = 0 得 m<sup>2</sup> = 1 − m，所以 m<sup>3</sup> = m(1 − m) = m − m<sup>2</sup> = m − (1 − m) = 2m − 1。原式 = (2m − 1) + 2(1 − m) + 2024 = 2m − 1 + 2 − 2m + 2024 = 2025。'
            }
          ]
        }
      }
    },

  'j-factor-formula':   {
      name: '公式法 经典/易错/高频卷',
      scope: '八年级上册 · 第 14 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '平方差公式分解',
          answer: 'B',
          explain: 'x<sup>2</sup> − 4 = x<sup>2</sup> − 2<sup>2</sup> = (x − 2)(x + 2)。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '完全平方公式分解',
          answer: 'A',
          explain: 'x<sup>2</sup> − 6x + 9 = x<sup>2</sup> − 2 × x × 3 + 3<sup>2</sup> = (x − 3)<sup>2</sup>。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '平方差公式分解',
          answer: 'A',
          explain: '9a<sup>2</sup> − 1 = (3a)<sup>2</sup> − 1<sup>2</sup> = (3a − 1)(3a + 1)。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '完全平方公式分解',
          answer: 'A',
          explain: '完全平方公式要求有两个平方项且同号，中间项是两数积的 2 倍。x<sup>2</sup> + 2x + 1 = (x + 1)<sup>2</sup>，符合。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '公式法分解',
          answer: 'A',
          explain: '4x<sup>2</sup> = (2x)<sup>2</sup>，9y<sup>2</sup> = (3y)<sup>2</sup>，中间项 −12xy = −2 × 2x × 3y，所以原式 = (2x − 3y)<sup>2</sup>。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '因式分解的步骤',
          answer: 'B',
          explain: '先提公因式 3 得 3(x<sup>2</sup> − 4)，再用平方差公式分解彻底：3(x − 2)(x + 2)。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '提公因式与公式',
          answer: 'B',
          explain: '先提公因式 2x 得 2x(x<sup>2</sup> − 4)，再分解 x<sup>2</sup> − 4 = (x − 2)(x + 2)，得 2x(x − 2)(x + 2)。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '因式分解的步骤',
          answer: 'B',
          explain: '先提公因式 x 得 x(x<sup>2</sup> − 2x + 1)，再用完全平方公式得 x(x − 1)<sup>2</sup>。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '因式分解的应用',
          answer: 'A',
          explain: 'a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b)，所以 a + b = 6 ÷ 2 = 3。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '因式分解的应用',
          answer: 'A',
          explain: '用平方差公式：101<sup>2</sup> − 99<sup>2</sup> = (101 + 99)(101 − 99) = 200 × 2 = 400。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '平方差公式分解',
          blanks: [
            {
              answer: '(a − 5)(a + 5)',
              accept: ['(a-5)(a+5)', '(a+5)(a-5)'],
              placeholder: '结果'
            },
            {
              answer: '(x − 1)(x + 1)',
              accept: ['(x-1)(x+1)', '(x+1)(x-1)'],
              placeholder: '结果'
            }
          ],
          explain: 'a<sup>2</sup> − 25 = a<sup>2</sup> − 5<sup>2</sup> = (a − 5)(a + 5)；x<sup>2</sup> − 1 = (x − 1)(x + 1)。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '完全平方公式分解',
          blanks: [
            {
              answer: '(x + 2)^2',
              accept: ['(x+2)^2', '(x+2)2', '(x+2)²'],
              placeholder: '结果'
            },
            {
              answer: '(a − 4)^2',
              accept: ['(a-4)^2', '(a-4)2', '(a-4)²'],
              placeholder: '结果'
            }
          ],
          explain: 'x<sup>2</sup> + 4x + 4 = (x + 2)<sup>2</sup>；a<sup>2</sup> − 8a + 16 = (a − 4)<sup>2</sup>。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '公式法分解',
          blanks: [
            {
              answer: '(4 − 3x)(4 + 3x)',
              accept: ['(4-3x)(4+3x)', '(4+3x)(4-3x)'],
              placeholder: '结果'
            },
            {
              answer: '(2a + 3b)^2',
              accept: ['(2a+3b)^2', '(2a+3b)2'],
              placeholder: '结果'
            }
          ],
          explain: '16 − 9x<sup>2</sup> = 4<sup>2</sup> − (3x)<sup>2</sup> = (4 − 3x)(4 + 3x)；4a<sup>2</sup> + 12ab + 9b<sup>2</sup> = (2a + 3b)<sup>2</sup>。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '提公因式与公式',
          blanks: [
            {
              answer: '3(a − 3)(a + 3)',
              accept: ['3(a-3)(a+3)', '3(a+3)(a-3)'],
              placeholder: '结果'
            },
            {
              answer: '2(x − 1)^2',
              accept: ['2(x-1)^2', '2(x-1)2'],
              placeholder: '结果'
            }
          ],
          explain: '3a<sup>2</sup> − 27 = 3(a<sup>2</sup> − 9) = 3(a − 3)(a + 3)；2x<sup>2</sup> − 4x + 2 = 2(x<sup>2</sup> − 2x + 1) = 2(x − 1)<sup>2</sup>。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '因式分解的应用',
          blanks: [
            { answer: '240', placeholder: '结果' },
            { answer: '10', placeholder: '值' }
          ],
          explain: '23<sup>2</sup> − 17<sup>2</sup> = (23 + 17)(23 − 17) = 40 × 6 = 240；m<sup>2</sup> − n<sup>2</sup> = (m + n)(m − n) = 5 × 2 = 10。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '因式分解的步骤',
          blanks: [
            {
              answer: '(x − 2)(x + 2)(x^2 + 4)',
              accept: [
                '(x-2)(x+2)(x^2+4)',
                '(x+2)(x-2)(x^2+4)',
                '(x^2+4)(x-2)(x+2)'
              ],
              placeholder: '结果'
            }
          ],
          explain: 'x<sup>4</sup> − 16 = (x<sup>2</sup> − 4)(x<sup>2</sup> + 4) = (x − 2)(x + 2)(x<sup>2</sup> + 4)。x<sup>2</sup> + 4 在有理数范围内不能再分解。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '公式法分解',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '(x − 3)(x + 3)',
              accept: ['(x-3)(x+3)', '(x+3)(x-3)'],
              solution: 'x<sup>2</sup> − 9 = x<sup>2</sup> − 3<sup>2</sup> = (x − 3)(x + 3)。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '(2x − y)(2x + y)',
              accept: ['(2x-y)(2x+y)', '(2x+y)(2x-y)'],
              solution: '4x<sup>2</sup> − y<sup>2</sup> = (2x)<sup>2</sup> − y<sup>2</sup> = (2x − y)(2x + y)。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '(x + 1)^2',
              accept: ['(x+1)^2', '(x+1)2', '(x+1)²'],
              solution: 'x<sup>2</sup> + 2x + 1 = (x + 1)<sup>2</sup>。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '公式法分解',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '(3a + 1)^2',
              accept: ['(3a+1)^2', '(3a+1)2'],
              solution: '9a<sup>2</sup> = (3a)<sup>2</sup>，1 = 1<sup>2</sup>，6a = 2 × 3a × 1，所以原式 = (3a + 1)<sup>2</sup>。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '(5 − 4x)(5 + 4x)',
              accept: ['(5-4x)(5+4x)', '(5+4x)(5-4x)'],
              solution: '25 − 16x<sup>2</sup> = 5<sup>2</sup> − (4x)<sup>2</sup> = (5 − 4x)(5 + 4x)。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '(a − 5)^2',
              accept: ['(a-5)^2', '(a-5)2'],
              solution: 'a<sup>2</sup> − 10a + 25 = a<sup>2</sup> − 2 × a × 5 + 5<sup>2</sup> = (a − 5)<sup>2</sup>。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '因式分解的步骤',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '2a<sup>2</sup> − 8b<sup>2</sup>',
                  answer: '2(a − 2b)(a + 2b)',
                  accept: ['2(a-2b)(a+2b)', '2(a+2b)(a-2b)'],
                  placeholder: '结果'
                },
                {
                  label: '3x<sup>2</sup> − 6xy + 3y<sup>2</sup>',
                  answer: '3(x − y)^2',
                  accept: ['3(x-y)^2', '3(x-y)2'],
                  placeholder: '结果'
                }
              ],
              solution: '先提公因式 2：2(a<sup>2</sup> − 4b<sup>2</sup>) = 2(a − 2b)(a + 2b)。先提公因式 3：3(x<sup>2</sup> − 2xy + y<sup>2</sup>) = 3(x − y)<sup>2</sup>。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              solution: 'x<sup>2</sup> − y<sup>2</sup> = (x + y)(x − y)，所以 x − y = 15 ÷ 5 = 3。联立 x + y = 5 与 x − y = 3，两式相加得 2x = 8，x = 4。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '因式分解的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '99<sup>2</sup> + 2 × 99 + 1',
                  answer: '10000',
                  placeholder: '结果'
                },
                {
                  label: '2024<sup>2</sup> − 2023<sup>2</sup>',
                  answer: '4047',
                  placeholder: '结果'
                }
              ],
              solution: '99<sup>2</sup> + 2 × 99 + 1 = (99 + 1)<sup>2</sup> = 100<sup>2</sup> = 10000；2024<sup>2</sup> − 2023<sup>2</sup> = (2024 + 2023)(2024 − 2023) = 4047。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '1',
              solution: '由非负数的和为 0 得 a − 3 = 0，b + 2 = 0，所以 a = 3，b = −2，a + b = 1。'
            }
          ]
        }
      }
    },

  'j-fraction-calc':   {
      name: '分式的运算 经典/易错/高频卷',
      scope: '八年级上册 · 第 15 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '分式的概念',
          answer: 'B',
          explain: '分式的分母中必须含有字母。x/2、3/4、(a + b)/3 的分母都是常数，是整式；只有 1/(x − 1) 的分母含字母，是分式。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '分式的概念',
          answer: 'A',
          explain: '分式的值为 0，则分子为 0 且分母不为 0：x − 1 = 0 得 x = 1，此时 x + 2 = 3 ≠ 0，所以 x = 1。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '分式的基本性质',
          answer: 'B',
          explain: 'x、y 都扩大 2 倍后为 <span class="frac"><em>2 × 2x</em><em>2x + 2y</em></span> = <span class="frac"><em>4x</em><em>2(x + y)</em></span> = <span class="frac"><em>2x</em><em>x + y</em></span>，分式的值不变。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '分式的基本性质',
          answer: 'B',
          explain: '分式的基本性质强调分子、分母同乘（或除以）同一个不为 0 的整式。B 中 c ≠ 0，正确；A、D 是加减同一个数，C 是乘方，都不成立。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '分式的约分与通分',
          answer: 'B',
          explain: '分子分解因式：x<sup>2</sup> − 4 = (x − 2)(x + 2)，约去公因式 (x − 2)，得 x + 2。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '分式的乘除',
          answer: 'A',
          explain: '分式相乘，分子乘分子、分母乘分母，再约分：<span class="frac"><em>ab<sup>2</sup></em><em>a<sup>2</sup>b</em></span> = <span class="frac"><em>b</em><em>a</em></span>。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '分式的加减',
          answer: 'A',
          explain: '最简公分母是 2x：<span class="frac"><em>1</em><em>x</em></span> = <span class="frac"><em>2</em><em>2x</em></span>，所以原式 = <span class="frac"><em>2</em><em>2x</em></span> + <span class="frac"><em>1</em><em>2x</em></span> = <span class="frac"><em>3</em><em>2x</em></span>。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '分式的乘除',
          answer: 'A',
          explain: '分子 (x − 1)(x + 1)，分母 (x + 1)<sup>2</sup>，约去公因式 (x + 1)，得 <span class="frac"><em>x − 1</em><em>x + 1</em></span>。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '分式的加减',
          answer: 'A',
          explain: '同分母分式相减，分母不变、分子相减：<span class="frac"><em>x − 2</em><em>x − 2</em></span> = 1（x ≠ 2）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '分式的混合运算',
          answer: 'A',
          explain: '括号内通分：1 + <span class="frac"><em>1</em><em>x</em></span> = <span class="frac"><em>x + 1</em><em>x</em></span>，再把除法化为乘法：<span class="frac"><em>x + 1</em><em>x</em></span> · <span class="frac"><em>x</em><em>x + 1</em></span> = 1。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '分式的概念',
          blanks: [
            {
              answer: '≠',
              accept: ['不等于', '!='],
              placeholder: '符号'
            },
            { answer: '3', placeholder: 'x' }
          ],
          explain: '分母不为 0 时分式有意义：x − 2 ≠ 0，即 x ≠ 2；分式值为 0 要求分子为 0 且分母不为 0：x − 3 = 0 且 x ≠ 0，得 x = 3。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '分式的基本性质',
          blanks: [
            { answer: '4', placeholder: '值' },
            {
              answer: '2x/(3y)',
              accept: ['2x/3y'],
              placeholder: '结果'
            }
          ],
          explain: '(x + y)/y = x/y + 1 = 3 + 1 = 4；分子分母同除以公因式 3xy，得 2x/(3y)。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '分式的约分与通分',
          blanks: [
            {
              answer: '6x^2',
              accept: ['6x2'],
              placeholder: '公分母'
            },
            {
              answer: 'x − 3',
              accept: ['x-3'],
              placeholder: '结果'
            }
          ],
          explain: '系数 2、3 的最小公倍数是 6，字母取最高次幂 x<sup>2</sup>，最简公分母是 6x<sup>2</sup>；x<sup>2</sup> − 9 = (x − 3)(x + 3)，约去 (x + 3) 得 x − 3。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '分式的乘除',
          blanks: [
            {
              answer: 'y/(2x)',
              accept: ['y/2x'],
              placeholder: '结果'
            },
            {
              answer: '4a^2/b^2',
              accept: ['4a2/b2', '4a<sup>2</sup>/b<sup>2</sup>'],
              placeholder: '结果'
            }
          ],
          explain: '除法变乘法：<span class="frac"><em>2x</em><em>y</em></span> · <span class="frac"><em>y<sup>2</sup></em><em>4x<sup>2</sup></em></span> = <span class="frac"><em>y</em><em>2x</em></span>；分式的乘方，分子分母分别乘方：<span class="frac"><em>4a<sup>2</sup></em><em>b<sup>2</sup></em></span>。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '分式的加减',
          blanks: [
            {
              answer: '2/(x^2 − 1)',
              accept: ['2/(x^2-1)', '2/(x2-1)'],
              placeholder: '结果'
            },
            {
              answer: '7/(2x)',
              accept: ['7/2x'],
              placeholder: '结果'
            }
          ],
          explain: '公分母 (x − 1)(x + 1)：<span class="frac"><em>x + 1 − (x − 1)</em><em>x<sup>2</sup> − 1</em></span> = <span class="frac"><em>2</em><em>x<sup>2</sup> − 1</em></span>；公分母 2x：<span class="frac"><em>4</em><em>2x</em></span> + <span class="frac"><em>3</em><em>2x</em></span> = <span class="frac"><em>7</em><em>2x</em></span>。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '分式的混合运算',
          blanks: [
            { answer: '7', placeholder: '值' },
            { answer: '6', placeholder: '值' }
          ],
          explain: '(x + 1/x)<sup>2</sup> = x<sup>2</sup> + 2 + 1/x<sup>2</sup> = 9，所以 x<sup>2</sup> + 1/x<sup>2</sup> = 7；(x − 1/x)<sup>2</sup> = x<sup>2</sup> − 2 + 1/x<sup>2</sup> = 4，所以 x<sup>2</sup> + 1/x<sup>2</sup> = 6。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '分式的乘除',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '4a',
              solution: '<span class="frac"><em>6a<sup>2</sup>b</em><em>5c</em></span> · <span class="frac"><em>10c</em><em>3ab</em></span> = <span class="frac"><em>60a<sup>2</sup>bc</em><em>15abc</em></span> = 4a。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '(x − 3)/(x + 3)',
              accept: ['(x-3)/(x+3)'],
              solution: '分子 (x − 3)(x + 3)，分母 (x + 3)<sup>2</sup>，约分得 <span class="frac"><em>x − 3</em><em>x + 3</em></span>。'
            },
            {
              label: '（3）',
              points: 4,
              answer: 'b',
              solution: '约去公因式 (a − b) 和 a<sup>2</sup>b，得 b。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '分式的加减',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '1',
              solution: '同分母相减：<span class="frac"><em>x − 1</em><em>x − 1</em></span> = 1（x ≠ 1）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '5/(6x)',
              accept: ['5/6x'],
              solution: '最简公分母 6x：<span class="frac"><em>3</em><em>6x</em></span> + <span class="frac"><em>2</em><em>6x</em></span> = <span class="frac"><em>5</em><em>6x</em></span>。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1/(x + 2)',
              accept: ['1/(x+2)'],
              solution: '2 − x = −(x − 2)，原式 = <span class="frac"><em>2x</em><em>(x − 2)(x + 2)</em></span> − <span class="frac"><em>x + 2</em><em>(x − 2)(x + 2)</em></span> = <span class="frac"><em>x − 2</em><em>(x − 2)(x + 2)</em></span> = <span class="frac"><em>1</em><em>x + 2</em></span>。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '分式的混合运算',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '化简结果',
                  answer: '2x/(x + 1)',
                  accept: ['2x/(x+1)'],
                  placeholder: '结果'
                },
                { label: '当 x = 2 时的值', answer: '4/3', placeholder: '值' }
              ],
              solution: '<span class="frac"><em>2x</em><em>(x − 1)(x + 1)</em></span> · (x − 1) = <span class="frac"><em>2x</em><em>x + 1</em></span>。当 x = 2 时，原式 = <span class="frac"><em>4</em><em>3</em></span>。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '3',
              solution: '1/a + 1/b = <span class="frac"><em>a + b</em><em>ab</em></span> = <span class="frac"><em>3ab</em><em>ab</em></span> = 3。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '分式的混合运算',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '化简结果',
                  answer: 'x − 1',
                  accept: ['x-1'],
                  placeholder: '结果'
                },
                { label: '当 x = 3 时的值', answer: '2', placeholder: '值' }
              ],
              solution: '括号内：1 − <span class="frac"><em>1</em><em>x + 1</em></span> = <span class="frac"><em>x</em><em>x + 1</em></span>；原式 = <span class="frac"><em>x</em><em>x + 1</em></span> · <span class="frac"><em>(x − 1)(x + 1)</em><em>x</em></span> = x − 1。当 x = 3 时，原式 = 2。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '5',
              solution: '由 (a − 2b)/b = 3 得 a/b − 2 = 3，所以 a/b = 5。'
            }
          ]
        }
      }
    },

  'j-fraction-eq':   {
      name: '分式方程 经典/易错/高频卷',
      scope: '八年级上册 · 第 15 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '分式方程的概念',
          answer: 'B',
          explain: '分式方程的分母中含有未知数。A、C、D 的分母都是常数，是整式方程；只有 B 的分母 x − 1 含未知数。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '解分式方程',
          answer: 'B',
          explain: '去分母乘 x(x − 1)：2(x − 1) = x，解得 x = 2。检验：x(x − 1) = 2 × 1 = 2 ≠ 0，所以 x = 2 是原方程的解。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '解分式方程',
          answer: 'A',
          explain: '去分母得 x + 1 = 2x，解得 x = 1。检验：分母 x = 1 ≠ 0，所以 x = 1 是原方程的解。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '增根',
          answer: 'B',
          explain: '分式的值不可能为 0 当分子是 1 时；去分母得 1 = 0 不成立，所以原方程无解。若解得 x = 2，也会因分母为 0 而舍去。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '解分式方程',
          answer: 'A',
          explain: '去分母得 1 = 2(x − 1)，即 2x − 2 = 1，x = 3/2。检验：x − 1 = 1/2 ≠ 0，是原方程的解。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '分式方程的解法步骤',
          answer: 'C',
          explain: '两个分母 x 与 x + 1 没有公因式，最简公分母是它们的积 x(x + 1)。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '增根',
          answer: 'A',
          explain: '去分母乘 (x − 3)：x = 2(x − 3) + m，解得 x = 6 − m。增根是使分母为 0 的 x = 3，所以 6 − m = 3，m = 3。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '含参分式方程',
          answer: 'A',
          explain: '把 x = 2 代入：1/(2 − 1) = m/(2 + 1)，即 1 = m/3，所以 m = 3。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '分式方程的应用',
          answer: 'A',
          explain: '顺水速度 = x + 2，逆水速度 = x − 2；时间 = 路程 ÷ 速度，且两段时间相等，所以 60/(x + 2) = 40/(x − 2)。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '分式方程的应用',
          answer: 'A',
          explain: '把总工作量看作 1，甲的工作效率是 1/x，乙的工作效率是 1/(x + 5)，合作 6 天完成，所以 6/x + 6/(x + 5) = 1。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '分式方程的概念',
          blanks: [
            {
              answer: '未知数',
              accept: ['字母'],
              placeholder: '概念'
            },
            { answer: '1/3', placeholder: '解' }
          ],
          explain: '分式方程的分母中含有未知数；1/x = 3 去分母得 1 = 3x，x = 1/3，检验分母不为 0，成立。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '解分式方程',
          blanks: [
            { answer: '3', placeholder: '解' },
            { answer: '1', placeholder: '解' }
          ],
          explain: '3/x = 1/(x − 2) 去分母：3(x − 2) = x，3x − 6 = x，x = 3，检验 x(x − 2) ≠ 0；(x + 1)/x = 2 得 x + 1 = 2x，x = 1，检验 x ≠ 0。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '增根',
          blanks: [
            { answer: '0', placeholder: '数' },
            { answer: '增根', placeholder: '名称' }
          ],
          explain: '使最简公分母为 0 的解不是原方程的解，叫做增根，必须舍去。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '分式方程的解法步骤',
          blanks: [
            { answer: '3', placeholder: '解' },
            { answer: '2', placeholder: '解' }
          ],
          explain: '2/(x − 1) = 3/x 去分母：2x = 3(x − 1)，2x = 3x − 3，x = 3，检验 x(x − 1) = 6 ≠ 0；(x − 1)/x = 1/2 去分母：2(x − 1) = x，x = 2，检验 x ≠ 0。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '含参分式方程',
          blanks: [
            { answer: '6', placeholder: 'a' },
            { answer: '4', placeholder: 'k' }
          ],
          explain: '把 x = 2 代入 a/x = 3 得 a/2 = 3，a = 6；把 x = 3 代入 k/(x − 1) = 2 得 k/2 = 2，k = 4。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '增根',
          blanks: [
            { answer: '4', placeholder: 'm' }
          ],
          explain: '两边同乘 (x − 1)(x + 1)：2(x + 1) = m。增根 x = 1 使分母为 0，代入整式方程得 m = 2 × (1 + 1) = 4。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '解分式方程',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '2',
              solution: '去分母乘 x(x + 1)：2(x + 1) = 3x，2x + 2 = 3x，x = 2。检验：x(x + 1) = 6 ≠ 0，所以 x = 2 是原方程的解。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '7/2',
              accept: ['3.5'],
              solution: '去分母乘 (x − 2)(x + 1)：x + 1 = 3(x − 2)，x + 1 = 3x − 6，2x = 7，x = 7/2。检验：(x − 2)(x + 1) ≠ 0，成立。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1',
              solution: '去分母得 2x = x + 1，x = 1。检验：x + 1 = 2 ≠ 0，所以 x = 1 是原方程的解。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '增根',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '无解',
              accept: ['无实数解', '没有解'],
              solution: '去分母乘 (x − 1)：x<sup>2</sup> − x(x − 1) = 1，x<sup>2</sup> − x<sup>2</sup> + x = 1，x = 1。检验：x − 1 = 0，x = 1 是增根，舍去，所以原方程无解。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '0',
              solution: '两边同乘 (x − 1)(x + 1)：(x + 1)<sup>2</sup> − 2 = x<sup>2</sup> − 1，x<sup>2</sup> + 2x + 1 − 2 = x<sup>2</sup> − 1，2x = 0，x = 0。检验：(x − 1)(x + 1) = −1 ≠ 0，所以 x = 0 是原方程的解。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '5',
              solution: '去分母乘 (x + 1)(x − 1)：3(x − 1) = 2(x + 1)，3x − 3 = 2x + 2，x = 5。检验：(x + 1)(x − 1) = 24 ≠ 0，成立。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '分式方程的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '原计划速度', answer: '20', suffix: 'km/h', placeholder: '速度' },
                { label: '实际所用时间', answer: '5', suffix: '小时', placeholder: '时间' }
              ],
              solution: '设原计划速度为 x km/h，则实际速度为 1.2x km/h。根据提前 1 小时列方程：120/x − 120/(1.2x) = 1，即 120/x − 100/x = 1，20/x = 1，x = 20。经检验 x = 20 是原方程的解。实际速度 24 km/h，实际时间 120 ÷ 24 = 5（小时）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '12',
              suffix: '天',
              solution: '设合作需 x 天完成，把总工作量看作 1，则 x/20 + x/30 = 1。两边同乘 60：3x + 2x = 60，5x = 60，x = 12。经检验符合题意，合作需 12 天。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '分式方程的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '静水中的速度', answer: '10', suffix: 'km/h', placeholder: '速度' },
                { label: '顺水航行时间', answer: '5', suffix: '小时', placeholder: '时间' }
              ],
              solution: '设船在静水中的速度为 x km/h，则顺水速度为 x + 2，逆水速度为 x − 2。列方程：60/(x + 2) = 40/(x − 2)。去分母：60(x − 2) = 40(x + 2)，60x − 120 = 40x + 80，20x = 200，x = 10。经检验 x = 10 是原方程的解。顺水速度 12 km/h，顺水时间 60 ÷ 12 = 5（小时）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '1',
              solution: '去分母乘 (x − 2)：x − 1 = m，解得 x = m + 1。方程无解，说明这个解是增根，即 x = 2：m + 1 = 2，所以 m = 1。'
            }
          ]
        }
      }
    },

  'j-radical-prop':   {
      name: '二次根式的性质 经典/易错/高频卷',
      scope: '八年级下册 · 第 16 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的概念',
          answer: 'C',
          explain: '二次根式必须形如 √a 且 a ≥ 0。x<sup>2</sup> + 1 ≥ 1 > 0，所以 √(x<sup>2</sup> + 1) 是二次根式；A、D 被开方数为负，B 是立方根。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '有意义的条件',
          answer: 'B',
          explain: '有意义的条件是被开方数非负：x − 2 ≥ 0，所以 x ≥ 2。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的性质',
          answer: 'A',
          explain: '由 (√a)<sup>2</sup> = a（a ≥ 0），得 (√5)<sup>2</sup> = 5。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的性质',
          answer: 'B',
          explain: '√(a<sup>2</sup>) = |a|，所以 √((−3)<sup>2</sup>) = |−3| = 3。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的化简',
          answer: 'B',
          explain: '√8 = √(4 × 2) = √4 × √2 = 2√2。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '最简二次根式',
          answer: 'C',
          explain: '最简二次根式：被开方数不含能开得尽方的因数，也不含分母。√12 = 2√3，√(1/2) = √2/2，√0.3 = √30/10，只有 √15 符合。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的性质',
          answer: 'C',
          explain: '√((a − 3)<sup>2</sup>) = |a − 3|。当 a − 3 ≤ 0，即 a ≤ 3 时，|a − 3| = 3 − a。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '有意义的条件',
          answer: 'A',
          explain: '需同时满足：x + 1 ≥ 0 得 x ≥ −1；x − 1 ≠ 0 得 x ≠ 1。所以 x ≥ −1 且 x ≠ 1。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的非负性',
          answer: 'A',
          explain: '几个非负数的和为 0，则每个都为 0：a − 2 = 0，b + 1 = 0，得 a = 2，b = −1，a + b = 1。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的化简',
          answer: 'A',
          explain: '因为 1 < x < 3，所以 x − 1 > 0，x − 3 < 0。原式 = |x − 1| + |x − 3| = (x − 1) + (3 − x) = 2。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '有意义的条件',
          blanks: [
            {
              answer: '≥',
              accept: ['>=', '大于等于'],
              placeholder: '符号'
            },
            {
              answer: '≥',
              accept: ['>=', '大于等于'],
              placeholder: '符号'
            }
          ],
          explain: '被开方数非负：x + 3 ≥ 0 得 x ≥ −3；x ≥ 0。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的性质',
          blanks: [
            { answer: '7', placeholder: '结果' },
            {
              answer: '1/2',
              accept: ['0.5'],
              placeholder: '结果'
            }
          ],
          explain: '(√a)<sup>2</sup> = a，得 7；因为 (1/2)<sup>2</sup> = 1/4，所以 √(1/4) = 1/2。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的化简',
          blanks: [
            {
              answer: '2√6',
              accept: ['2根号6'],
              placeholder: '结果'
            },
            { answer: '5', placeholder: '结果' }
          ],
          explain: '√24 = √(4 × 6) = 2√6；√((−5)<sup>2</sup>) = |−5| = 5。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的性质',
          blanks: [
            {
              answer: '≥',
              accept: ['>=', '大于等于'],
              placeholder: '符号'
            },
            {
              answer: '≤',
              accept: ['<=', '小于等于'],
              placeholder: '符号'
            }
          ],
          explain: '√((x − 1)<sup>2</sup>) = |x − 1|。|x − 1| = x − 1 要求 x − 1 ≥ 0，即 x ≥ 1；|x − 1| = 1 − x 要求 x − 1 ≤ 0，即 x ≤ 1。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '最简二次根式',
          blanks: [
            {
              answer: '3/2',
              accept: ['1.5'],
              placeholder: '结果'
            },
            {
              answer: '3√2',
              accept: ['3根号2'],
              placeholder: '结果'
            }
          ],
          explain: '√(9/4) = √9/√4 = 3/2；√18 = √(9 × 2) = 3√2。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的非负性',
          blanks: [
            { answer: '4', placeholder: 'x' },
            {
              answer: '−2',
              accept: ['-2'],
              placeholder: 'y'
            }
          ],
          explain: '√(x − 4) ≥ 0，(y + 2)<sup>2</sup> ≥ 0，它们的和为 0，则 x − 4 = 0，y + 2 = 0，所以 x = 4，y = −2。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '二次根式的性质',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '0.2',
              accept: ['1/5'],
              solution: '因为 0.2<sup>2</sup> = 0.04，所以 √0.04 = 0.2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '13',
              solution: '由 (√a)<sup>2</sup> = a（a ≥ 0），得 (√13)<sup>2</sup> = 13。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1/3',
              solution: '因为 (1/3)<sup>2</sup> = 1/9，所以 √(1/9) = 1/3。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '二次根式的化简',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '5√2',
              accept: ['5根号2'],
              solution: '√50 = √(25 × 2) = 5√2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '7',
              solution: '√((−7)<sup>2</sup>) = |−7| = 7。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '√2/3',
              accept: ['(√2)/3'],
              solution: '√(2/9) = √2/√9 = √2/3。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '二次根式的性质',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '1 ≤ a ≤ 4 时的化简结果', answer: '3', placeholder: '结果' },
                {
                  label: 'a < 1 时的化简结果',
                  answer: '1 − a',
                  accept: ['1-a'],
                  placeholder: '结果'
                }
              ],
              solution: '1 ≤ a ≤ 4 时，a − 4 ≤ 0，a − 1 ≥ 0，原式 = (4 − a) + (a − 1) = 3；a < 1 时，a − 1 < 0，√((a − 1)<sup>2</sup>) = |a − 1| = 1 − a。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '9',
              solution: '由有意义的条件：x − 3 ≥ 0 且 3 − x ≥ 0，所以 x = 3。此时 y = 0 + 0 + 2 = 2，x<sup>y</sup> = 3<sup>2</sup> = 9。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '有意义的条件',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '√(x − 5)', answer: '5', placeholder: '最小整数' },
                { label: '1/√(x − 2)', answer: '3', placeholder: '最小整数' }
              ],
              solution: '√(x − 5) 有意义，x − 5 ≥ 0，x ≥ 5，最小整数是 5；1/√(x − 2) 有意义，需 x − 2 > 0 且根式有意义，x > 2，最小整数是 3。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '7',
              solution: '需 x − 3 ≥ 0 且 3 − x ≥ 0，所以 x = 3，y = 4，x + y = 7。'
            }
          ]
        }
      }
    },

  'j-radical-calc':   {
      name: '二次根式的运算 经典/易错/高频卷',
      scope: '八年级下册 · 第 16 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的乘法',
          answer: 'B',
          explain: '二次根式相乘，被开方数相乘：√2 × √3 = √(2 × 3) = √6。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的除法',
          answer: 'A',
          explain: '√12 ÷ √3 = √(12 ÷ 3) = √4 = 2。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的乘法',
          answer: 'A',
          explain: '系数相乘，被开方数相乘：3 × 2 × √(2 × 3) = 6√6。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的加减',
          answer: 'B',
          explain: '先化简：√8 = 2√2，再合并：2√2 + √2 = 3√2。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的加减',
          answer: 'A',
          explain: '√27 = 3√3，√12 = 2√3，所以原式 = 3√3 − 2√3 = √3。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '分母有理化',
          answer: 'A',
          explain: '分子、分母同乘 √2：<span class="frac"><em>2√2</em><em>2</em></span> = √2。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '分母有理化',
          answer: 'C',
          explain: '分母有理化，分子分母同乘 (√5 − √3)：<span class="frac"><em>√5 − √3</em><em>5 − 3</em></span> = <span class="frac"><em>√5 − √3</em><em>2</em></span>。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的混合运算',
          answer: 'A',
          explain: '用平方差公式：(√5)<sup>2</sup> − 1<sup>2</sup> = 5 − 1 = 4。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的混合运算',
          answer: 'A',
          explain: '用完全平方公式：(√3)<sup>2</sup> − 2√3 + 1 = 3 − 2√3 + 1 = 4 − 2√3。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '二次根式的化简求值',
          answer: 'B',
          explain: 'x<sup>2</sup> − 2x = (x − 1)<sup>2</sup> − 1 = (√2)<sup>2</sup> − 1 = 2 − 1 = 1。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的乘法',
          blanks: [
            {
              answer: '√15',
              accept: ['根号15'],
              placeholder: '结果'
            },
            { answer: '2', placeholder: '结果' }
          ],
          explain: '√3 × √5 = √15；√(1/4) = 1/2，√16 = 4，1/2 × 4 = 2。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的除法',
          blanks: [
            { answer: '2', placeholder: '结果' },
            { answer: '4', placeholder: '结果' }
          ],
          explain: '√24 ÷ √6 = √(24 ÷ 6) = √4 = 2；√48 ÷ √3 = √16 = 4。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的加减',
          blanks: [
            {
              answer: '2√5',
              accept: ['2根号5'],
              placeholder: '结果'
            },
            {
              answer: '5√3',
              accept: ['5根号3'],
              placeholder: '结果'
            }
          ],
          explain: '3√5 − √5 = 2√5；√12 = 2√3，√27 = 3√3，相加得 5√3。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的混合运算',
          blanks: [
            { answer: '6', placeholder: '结果' },
            { answer: '3', placeholder: '结果' }
          ],
          explain: '√2 × √2 + √2 × √8 = 2 + √16 = 2 + 4 = 6；5 − 2 = 3。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '分母有理化',
          blanks: [
            {
              answer: '=',
              accept: ['等于', '＝'],
              placeholder: '符号'
            },
            { answer: '1', placeholder: '结果' }
          ],
          explain: '1/(√6 − √5) 分子分母同乘 (√6 + √5)：<span class="frac"><em>√6 + √5</em><em>6 − 5</em></span> = √6 + √5，所以填“=”；(√3 − √2)(√3 + √2) = 3 − 2 = 1。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '二次根式的化简求值',
          blanks: [
            { answer: '5', placeholder: '值' }
          ],
          explain: 'x<sup>2</sup> − 2x + 3 = (x − 1)<sup>2</sup> + 2 = (√3)<sup>2</sup> + 2 = 3 + 2 = 5。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '二次根式的乘法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '6',
              solution: '√12 × √3 = √(12 × 3) = √36 = 6。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '5',
              solution: '√50 ÷ √2 = √(50 ÷ 2) = √25 = 5。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '6√6',
              accept: ['6根号6'],
              solution: '2 × 3 × √(3 × 2) = 6√6。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '二次根式的加减',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '√3',
              accept: ['根号3'],
              solution: '2√12 = 4√3，√27 = 3√3，原式 = 4√3 − 3√3 = √3。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '5√2',
              accept: ['5根号2'],
              solution: '√8 = 2√2，√18 = 3√2，相加得 5√2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '√5',
              accept: ['根号5'],
              solution: '√20 = 2√5，原式 = 2√5 − √5 = √5。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '二次根式的混合运算',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '√18 − 2√(1/2)',
                  answer: '2√2',
                  accept: ['2根号2'],
                  placeholder: '结果'
                },
                { label: '(√7 + √3)(√7 − √3)', answer: '4', placeholder: '结果' }
              ],
              solution: '√18 = 3√2，2√(1/2) = 2 × √2/2 = √2，原式 = 3√2 − √2 = 2√2；用平方差公式：(√7)<sup>2</sup> − (√3)<sup>2</sup> = 7 − 3 = 4。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '5',
              solution: '展开得 (√2)<sup>2</sup> + 2√6 + (√3)<sup>2</sup> = 2 + 2√6 + 3 = 5 + 2√6，再减 2√6 得 5。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '二次根式的化简求值',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: 'x<sup>2</sup> + 2x + 1',
                  answer: '3 + 2√2',
                  accept: ['3+2√2', '2√2+3'],
                  placeholder: '值'
                },
                {
                  label: '1/(√3 − √2)',
                  answer: '√3 + √2',
                  accept: ['√3+√2', '√2+√3'],
                  placeholder: '结果'
                }
              ],
              solution: 'x<sup>2</sup> + 2x + 1 = (x + 1)<sup>2</sup> = (√2 + 1)<sup>2</sup> = 2 + 2√2 + 1 = 3 + 2√2；1/(√3 − √2) 分子分母同乘 (√3 + √2) 得 (√3 + √2)/(3 − 2) = √3 + √2。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4 − √5',
              accept: ['4-√5'],
              solution: '因为 2 < √5 < 3，所以整数部分 a = 2，小数部分 b = √5 − 2。a − b = 2 − (√5 − 2) = 4 − √5。'
            }
          ]
        }
      }
    },

  'j-eq-system':   {
      name: '二元一次方程组 经典/易错/高频卷',
      scope: '七年级下册 · 第 8 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '二元一次方程的概念',
          answer: 'B',
          explain: '二元一次方程：只含两个未知数，且含未知数的项的次数都是 1。B 符合；A 中 x 的次数是 2；C 分母含未知数；D 中 xy 次数是 2。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '二元一次方程的概念',
          answer: 'B',
          explain: '二元一次方程中未知数的次数都是 1：m = 1，n − 1 = 1 得 n = 2，所以 m + n = 3。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '方程组的解',
          answer: 'A',
          explain: '把各组数分别代入两个方程。x = 3，y = 2 时：3 + 2 = 5，3 − 2 = 1，两个方程都成立，所以是方程组的解。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '代入消元法',
          answer: 'B',
          explain: '移项得 x = y + 3。移项要变号：−y 移到等号右边变成 +y，3 不动。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '加减消元法',
          answer: 'A',
          explain: '两个方程中 y 的系数都是 1，两式相减：(2x + y) − (x + y) = 7 − 4，得 x = 3。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '方程组的解',
          answer: 'B',
          explain: '把 x = 2，y = 1 代入：2a − 1 = 3，2a = 4，a = 2。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '加减消元法',
          answer: 'A',
          explain: '把 x = 2，y = 3 代入检验：3 × 2 + 2 × 3 = 12，2 × 2 + 3 × 3 = 13，都成立。也可两式相加得 5x + 5y = 25，两式相减得 x − y = −1，联立求解。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '代入消元法',
          answer: 'A',
          explain: '把 x = 2y 代入 3x − 2y = 8：6y − 2y = 8，4y = 8，y = 2，所以 x = 2 × 2 = 4。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '方程组的应用',
          answer: 'A',
          explain: '头共 20 个，所以 x + y = 20；鸡有 2 只脚、兔有 4 只脚，脚共 56 只，所以 2x + 4y = 56。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '含参方程与方程组',
          answer: 'A',
          explain: '把 x = 2，y = 1 代入 ax + y = 3：2a + 1 = 3，2a = 2，a = 1。同时代入 x − y = 1：2 − 1 = 1，成立。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '二元一次方程的概念',
          blanks: [
            {
              answer: '两',
              accept: ['2', '二'],
              placeholder: '个数'
            },
            { answer: '1', placeholder: '次数' }
          ],
          explain: '二元一次方程的定义：含有两个未知数，含未知数的项的次数都是 1，且是整式方程。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '方程组的解',
          blanks: [
            {
              answer: '−1',
              accept: ['-1'],
              placeholder: 'k'
            }
          ],
          explain: '代入得 2 × 3 + k × (−1) = 7，即 6 − k = 7，所以 k = −1。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '代入消元法',
          blanks: [
            { answer: '2', placeholder: 'x' },
            { answer: '3', placeholder: 'y' }
          ],
          explain: '5x = 10，x = 2；把 x = 2 代入 y = 2x − 1 得 y = 3。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '加减消元法',
          blanks: [
            { answer: '1', placeholder: 'y' },
            { answer: '2', placeholder: 'x' }
          ],
          explain: '两式相减：(2x + 3y) − (2x − y) = 7 − 3，4y = 4，y = 1；代入 2x − y = 3 得 2x − 1 = 3，x = 2。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '方程组的解',
          blanks: [
            { answer: '2', placeholder: 'x' },
            { answer: '4', placeholder: 'y' }
          ],
          explain: '两式相加得 3x + 3y = 18，即 x + y = 6。用第一个方程减它得 x = 2，所以 y = 4。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '方程组的应用',
          blanks: [
            { answer: '22', placeholder: '男生' },
            { answer: '18', placeholder: '女生' }
          ],
          explain: '两式相加得 2x = 44，x = 22；代入 x + y = 40 得 y = 18。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '代入消元法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '2',
              solution: '把 y = x + 1 代入 2x + y = 7：2x + x + 1 = 7，3x = 6，x = 2（此时 y = 3）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '1',
              solution: '把 x = 2y 代入：6y + 2y = 8，8y = 8，y = 1（此时 x = 2）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '3',
              solution: '把 x = 2y 代入：6y + 2y = 12，y = 3/2，所以 x = 2 × 3/2 = 3。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '加减消元法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '3',
              solution: '两式相减得 3y = 6，y = 2；代入 3x + 2y = 13 得 3x + 4 = 13，x = 3。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '2',
              solution: '两式相减得 8y = 16，y = 2（此时 2x + 10 = 12，x = 1）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1',
              solution: '由第二个方程得 y = 3x − 1，代入第一个方程：2x + 3(3x − 1) = 8，11x = 11，x = 1（此时 y = 2）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '方程组的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '鸡', answer: '16', suffix: '只', placeholder: '只数' },
                { label: '兔', answer: '14', suffix: '只', placeholder: '只数' }
              ],
              solution: '设鸡有 x 只，兔有 y 只，则 x + y = 30，2x + 4y = 88。第二个方程除以 2 得 x + 2y = 44，减去 x + y = 30 得 y = 14，所以 x = 16。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '9',
              suffix: 'cm',
              solution: '设长为 x cm，宽为 y cm，则 x + y = 15，x − y = 3。两式相加得 2x = 18，x = 9，所以长是 9 cm（宽为 6 cm）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '含参方程与方程组',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '甲种', answer: '20', suffix: '本', placeholder: '本数' },
                { label: '乙种', answer: '10', suffix: '本', placeholder: '本数' }
              ],
              solution: '设甲种买 x 本，乙种买 y 本，则 x + y = 30，3x + 4y = 100。由第一个方程得 x = 30 − y，代入第二个方程：90 − 3y + 4y = 100，y = 10，所以 x = 20。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '3',
              solution: '把 x = 2，y = 1 代入两个方程得 2a + b = 4，2b + a = 5。两式相加得 3a + 3b = 9，所以 a + b = 3。'
            }
          ]
        }
      }
    },

  'j-eq-quadratic':   {
      name: '一元二次方程 经典/易错/高频卷',
      scope: '九年级上册 · 第 21 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '一元二次方程的概念',
          answer: 'B',
          explain: '一元二次方程必须是整式方程、只含一个未知数、未知数最高次数是 2，且二次项系数不为 0。D 中未说明 a ≠ 0，不一定是一元二次方程；只有 B 符合。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '一元二次方程的概念',
          answer: 'A',
          explain: '一般形式中系数要带符号：二次项系数 3，一次项系数 −2，常数项 −1。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '一元二次方程解法',
          answer: 'C',
          explain: '直接开平方：x = ±√9 = ±3，即 x<sub>1</sub> = 3，x<sub>2</sub> = −3。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '一元二次方程解法',
          answer: 'C',
          explain: '提公因式 x：x(x − 3) = 0，所以 x = 0 或 x − 3 = 0，得 x<sub>1</sub> = 0，x<sub>2</sub> = 3。不能两边同除以 x，否则会漏掉 x = 0。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '配方法',
          answer: 'A',
          explain: '移项得 x<sup>2</sup> − 4x = −1，两边同加一次项系数一半的平方 2<sup>2</sup> = 4：x<sup>2</sup> − 4x + 4 = 3，即 (x − 2)<sup>2</sup> = 3。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '公式法与判别式',
          answer: 'A',
          explain: 'Δ = b<sup>2</sup> − 4ac = (−2)<sup>2</sup> − 4 × 1 × (−3) = 4 + 12 = 16 > 0，所以有两个不相等的实数根。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '公式法与判别式',
          answer: 'A',
          explain: '有两个相等实根，则 Δ = 0：(−2)<sup>2</sup> − 4 × 1 × m = 0，4 − 4m = 0，m = 1。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '根与系数的关系',
          answer: 'A',
          explain: '由根与系数的关系，x<sub>1</sub> + x<sub>2</sub> = −b/a = −(−5)/1 = 5。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '根与系数的关系',
          answer: 'A',
          explain: '由根与系数的关系，x<sub>1</sub>x<sub>2</sub> = c/a = −1/1 = −1。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '一元二次方程的应用',
          answer: 'A',
          explain: '第一次降价后售价为 100(1 − x) 元，第二次降价后在它的基础上再乘 (1 − x)，得 100(1 − x)<sup>2</sup> = 81。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '一元二次方程的概念',
          blanks: [
            {
              answer: '一',
              accept: ['1'],
              placeholder: '个数'
            },
            { answer: '2', placeholder: '次数' }
          ],
          explain: '一元二次方程的定义：一个未知数、最高次数是 2、整式方程，且二次项系数不为 0。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '一元二次方程解法',
          blanks: [
            { answer: '2', placeholder: '根' },
            { answer: '3', placeholder: '根' }
          ],
          explain: '因式分解：(x − 2)(x − 3) = 0，所以 x<sub>1</sub> = 2，x<sub>2</sub> = 3。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '配方法',
          blanks: [
            { answer: '9', placeholder: '所加的数' },
            { answer: '16', placeholder: '右边' }
          ],
          explain: '一次项系数 6 的一半是 3，平方是 9：x<sup>2</sup> + 6x + 9 = 7 + 9，即 (x + 3)<sup>2</sup> = 16。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '公式法与判别式',
          blanks: [
            {
              answer: 'b^2 − 4ac',
              accept: ['b^2-4ac', 'b2-4ac'],
              placeholder: '判别式'
            },
            {
              answer: '没有实数根',
              accept: ['无实数根', '没有实根'],
              placeholder: '根的情况'
            }
          ],
          explain: '判别式 Δ = b<sup>2</sup> − 4ac；对于 x<sup>2</sup> + 2x + 3 = 0，Δ = 4 − 12 = −8 < 0，所以没有实数根。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '根与系数的关系',
          blanks: [
            { answer: '4', placeholder: '和' },
            {
              answer: '−3',
              accept: ['-3'],
              placeholder: '积'
            }
          ],
          explain: 'x<sub>1</sub> + x<sub>2</sub> = −b/a = 4，x<sub>1</sub>x<sub>2</sub> = c/a = −3。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '根与系数的关系',
          blanks: [
            { answer: '7', placeholder: '值' }
          ],
          explain: 'x<sub>1</sub> + x<sub>2</sub> = 3，x<sub>1</sub>x<sub>2</sub> = 1，所以 x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = 9 − 2 = 7。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '一元二次方程解法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '0或2',
              accept: ['0,2', '2,0', '0和2', '2和0', '2或0'],
              solution: '提公因式 x：x(x − 2) = 0，所以 x = 0 或 x − 2 = 0，得 x<sub>1</sub> = 0，x<sub>2</sub> = 2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '±2',
              accept: ['2或-2', '-2或2', '2和-2', '2,-2', '-2,2'],
              solution: '移项得 x<sup>2</sup> = 4，开平方得 x = ±2，即 x<sub>1</sub> = 2，x<sub>2</sub> = −2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '2或−3',
              accept: ['2或-3', '-3或2', '2,-3', '-3,2', '2和-3', '-3和2'],
              solution: '因式分解：(x + 3)(x − 2) = 0，所以 x + 3 = 0 或 x − 2 = 0，得 x<sub>1</sub> = −3，x<sub>2</sub> = 2。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '公式法与判别式',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '1或5',
              accept: ['1,5', '5,1', '1和5', '5和1', '5或1'],
              solution: '因式分解：(x − 1)(x − 5) = 0，所以 x<sub>1</sub> = 1，x<sub>2</sub> = 5。也可用公式法：Δ = 36 − 20 = 16，x = (6 ± 4)/2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '2或−4',
              accept: ['2或-4', '-4或2', '2,-4', '-4,2', '2和-4', '-4和2'],
              solution: '因式分解：(x + 4)(x − 2) = 0，所以 x<sub>1</sub> = −4，x<sub>2</sub> = 2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '2',
              solution: '因式分解得 (x − 2)<sup>2</sup> = 0，所以 x<sub>1</sub> = x<sub>2</sub> = 2（Δ = 16 − 16 = 0，有两个相等的实数根）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '根与系数的关系',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: 'x<sub>1</sub> + x<sub>2</sub>',
                  answer: '4',
                  placeholder: '值'
                },
                {
                  label: 'x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup>',
                  answer: '12',
                  placeholder: '值'
                }
              ],
              solution: '由根与系数的关系，x<sub>1</sub> + x<sub>2</sub> = 4，x<sub>1</sub>x<sub>2</sub> = 2。所以 x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = 16 − 4 = 12。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              solution: '把 x = 2 代入：4 − 2(k + 1) + 6 = 0，10 − 2k − 2 = 0，2k = 8，k = 4。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '一元二次方程的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '每次降价的百分率', answer: '10%', placeholder: '百分率' },
                { label: '再降价一次的售价', answer: '72.9', suffix: '元', placeholder: '售价' }
              ],
              solution: '设每次降价的百分率为 x，则 100(1 − x)<sup>2</sup> = 81，(1 − x)<sup>2</sup> = 0.81，1 − x = ±0.9。x<sub>1</sub> = 0.1 = 10%，x<sub>2</sub> = 1.9（不合题意，舍去）。再降价一次：81 × 0.9 = 72.9（元）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              suffix: 'cm',
              solution: '设宽为 x cm，则长为 (x + 2) cm，x(x + 2) = 24，x<sup>2</sup> + 2x − 24 = 0，(x + 6)(x − 4) = 0，x<sub>1</sub> = 4，x<sub>2</sub> = −6（舍去）。所以宽是 4 cm。'
            }
          ]
        }
      }
    },

  'j-inequality':   {
      name: '不等式与不等式组 经典/易错/高频卷',
      scope: '七年级下册 · 第 9 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '不等式的性质',
          answer: 'C',
          explain: 'A 两边减 2 方向不变，应为 a − 2 > b − 2；B 两边乘 −2，方向改变，应为 −2a < −2b；C 两边除以正数 2，方向不变，正确；D 可化为 −a > −b 即 a < b，错误。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '不等式的性质',
          answer: 'B',
          explain: 'x > y 两边同乘 −3，不等号方向改变：−3x < −3y；两边再加 1：−3x + 1 < −3y + 1。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '不等式的解法',
          answer: 'B',
          explain: '两边同除以 −2，不等号方向改变：x < 6 ÷ (−2) = −3。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '不等式的解法',
          answer: 'B',
          explain: '3x ≤ 6，x ≤ 2。正整数解是 1 和 2，共 2 个。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '解集在数轴上的表示',
          answer: 'B',
          explain: '“≥”包含等于，端点是实心圆点；大于号方向向右，所以从 −1 处的实心圆点向右画。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '不等式组的解集',
          answer: 'C',
          explain: '两个解集都取大于 2 且小于 5 的部分，公共部分是 2 < x < 5（大小小大中间找）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '不等式组的解集',
          answer: 'B',
          explain: '同大取大：x > 2 与 x > 5 的公共部分是 x > 5。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '一元一次不等式组',
          answer: 'C',
          explain: '第一个不等式：2x > 4，x > 2；第二个不等式：x ≤ 3。取公共部分得 2 < x ≤ 3。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '不等式组的解集',
          answer: 'D',
          explain: '大大小小找不到：既小于 2 又大于 3 的数不存在，所以无解。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '不等式的应用',
          answer: 'A',
          explain: '设答对 x 道，则答错或不答 (20 − x) 道，得分 10x − 5(20 − x) ≥ 80，即 15x − 100 ≥ 80，15x ≥ 180，x ≥ 12。所以至少要答对 12 道。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '不等式的性质',
          blanks: [
            {
              answer: '>',
              accept: ['大于', '＞'],
              placeholder: '符号'
            },
            {
              answer: '<',
              accept: ['小于', '＜'],
              placeholder: '符号'
            }
          ],
          explain: '两边同加 3，不等号方向不变，得 a + 3 > b + 3；两边同乘 −2，方向改变，得 −2a < −2b。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '不等式的解法',
          blanks: [
            {
              answer: '>',
              accept: ['大于', '＞'],
              placeholder: '符号'
            }
          ],
          explain: '移项得 3x − 2x > 1 + 2，合并得 x > 3。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '解集在数轴上的表示',
          blanks: [
            {
              answer: '实心',
              accept: ['实', '实心的'],
              placeholder: '圆点'
            },
            { answer: '左', placeholder: '方向' }
          ],
          explain: '“≤”包含等于，画实心圆点；小于号方向向左。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '一元一次不等式组',
          blanks: [
            {
              answer: '1 < x < 3',
              accept: ['1<x<3'],
              placeholder: '解集'
            },
            { answer: '2', placeholder: '整数解' }
          ],
          explain: '由 x − 1 > 0 得 x > 1，由 x − 3 < 0 得 x < 3，所以解集是 1 < x < 3；其中的整数只有 2。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '一元一次不等式组',
          blanks: [
            {
              answer: '1 ≤ x < 2',
              accept: ['1≤x<2'],
              placeholder: '解集'
            },
            { answer: '1', placeholder: '整数解' }
          ],
          explain: '3x − 1 ≥ 2 得 x ≥ 1，x − 2 < 0 得 x < 2，解集为 1 ≤ x < 2；整数解只有 x = 1。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '不等式的应用',
          blanks: [
            { answer: '7.5', placeholder: '折数' }
          ],
          explain: '利润不低于 10 元，则售价 ≥ 80 + 10 = 90（元），即 120 × x/10 ≥ 90，12x ≥ 90，x ≥ 7.5。所以最多可打 7.5 折。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '不等式的解法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: 'x < 4',
              accept: ['x<4'],
              solution: '移项得 2x < 8，两边同除以 2 得 x < 4。'
            },
            {
              label: '（2）',
              points: 4,
              answer: 'x ≥ 2',
              accept: ['x≥2', 'x>=2'],
              solution: '移项得 3x ≥ 6，两边同除以 3 得 x ≥ 2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: 'x < 1',
              accept: ['x<1'],
              solution: '移项得 −2x > −2，两边同除以 −2，不等号方向改变，得 x < 1。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '一元一次不等式组',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '1 < x < 3',
              accept: ['1<x<3'],
              solution: '由 x − 1 > 0 得 x > 1，与 x < 3 取公共部分，得 1 < x < 3。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−1 ≤ x < 3',
              accept: ['-1≤x<3', 'x≥-1且x<3'],
              solution: '由 2x + 1 < 7 得 x < 3，由 x + 2 ≥ 1 得 x ≥ −1，取公共部分得 −1 ≤ x < 3。'
            },
            {
              label: '（3）',
              points: 4,
              answer: 'x > 5',
              accept: ['x>5'],
              solution: '由 x − 2 > 0 得 x > 2，由 x − 5 > 0 得 x > 5，同大取大得 x > 5。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '一元一次不等式组',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '解集',
                  answer: '1 < x ≤ 2',
                  accept: ['1<x≤2'],
                  placeholder: '解集'
                },
                { label: '整数解', answer: '2', placeholder: '整数' }
              ],
              solution: '由 2x − 1 > 1 得 2x > 2，x > 1；由 3x − 6 ≤ 0 得 x ≤ 2。解集是 1 < x ≤ 2，其中的整数解是 x = 2。'
            },
            {
              label: '（2）',
              points: 6,
              answer: 'a ≥ 3',
              accept: ['a≥3', 'a>=3'],
              solution: '不等式组无解，说明不存在同时大于 a 且小于 3 的数，所以 a ≥ 3（当 a = 3 时，x > 3 且 x < 3 也无解）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '不等式的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '最多能买', answer: '8', suffix: '本', placeholder: '本数' },
                { label: '还剩', answer: '4', suffix: '元', placeholder: '钱数' }
              ],
              solution: '设买 x 本，则 12x ≤ 100，x ≤ 8.33。x 取最大整数为 8，所以最多买 8 本，还剩 100 − 12 × 8 = 4（元）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '20',
              solution: '设答对 x 道，则得分 4x − (25 − x) > 70，即 5x − 25 > 70，5x > 95，x > 19。x 为整数，所以至少要答对 20 道。'
            }
          ]
        }
      }
    },

  'j-coordinate':   {
      name: '平面直角坐标系 经典/易错/高频卷',
      scope: '七年级下册 · 第 7 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '有序数对',
          answer: 'B',
          explain: '有序数对中第一个数表示排、第二个数表示号，所以 5 排 3 号记作 (5, 3)。顺序不能颠倒。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '点的坐标与象限',
          answer: 'B',
          explain: '第二象限的点横坐标为负、纵坐标为正。−3 < 0，2 > 0，所以点 P 在第二象限。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '点的坐标与象限',
          answer: 'D',
          explain: '横坐标 2 > 0，纵坐标 −5 < 0，符号为 (+, −)，在第四象限。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '坐标轴上点的坐标',
          answer: 'B',
          explain: '纵坐标为 0 的点在 x 轴上；横坐标 −4 < 0，所以在 x 轴负半轴上。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '点到坐标轴的距离',
          answer: 'C',
          explain: '点到 x 轴的距离等于纵坐标的绝对值：|−4| = 4。到 y 轴的距离才是 |3| = 3。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '坐标的平移与应用',
          answer: 'A',
          explain: '左右平移改变横坐标：向左减，2 − 4 = −2；纵坐标不变。所以得到 (−2, 3)。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '坐标的平移与应用',
          answer: 'A',
          explain: '向上平移纵坐标加 2，得 (a, b + 2)；向右平移横坐标加 3，得 (a + 3, b + 2)。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '点的坐标与象限',
          answer: 'B',
          explain: '第二象限的点横坐标为负、纵坐标为正；到 y 轴距离为 2 得横坐标 −2，到 x 轴距离为 3 得纵坐标 3，所以 P(−2, 3)。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '点的坐标与象限',
          answer: 'C',
          explain: 'x 轴上点的纵坐标为 0：a + 1 = 0，a = −1。此时横坐标 a − 2 = −3，点 A(−3, 0) 在 x 轴上。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '坐标的平移与应用',
          answer: 'C',
          explain: 'AB ∥ x 轴，说明 A、B 纵坐标相同，都是 2；AB = 3，点 B 可能在 A 的右边 1 + 3 = 4，也可能在左边 1 − 3 = −2，所以 B(4, 2) 或 (−2, 2)。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '平面直角坐标系',
          blanks: [
            { answer: 'x', placeholder: '字母' },
            { answer: '原点', placeholder: '名称' }
          ],
          explain: '水平方向的轴叫 x 轴（横轴），竖直方向的轴叫 y 轴（纵轴），两轴交点叫原点 (0, 0)。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '点的坐标与象限',
          blanks: [
            {
              answer: '二',
              accept: ['2', '第二'],
              placeholder: '象限'
            },
            { answer: 'x', placeholder: '坐标轴' }
          ],
          explain: '(−2, 5) 符号为 (−, +)，在第二象限；(3, 0) 纵坐标为 0，在 x 轴上。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '坐标轴上点的坐标',
          blanks: [
            {
              answer: '−2',
              accept: ['-2'],
              placeholder: 'a'
            },
            { answer: '1', placeholder: 'b' }
          ],
          explain: 'y 轴上点的横坐标为 0：a + 2 = 0，a = −2；x 轴上点的纵坐标为 0：b − 1 = 0，b = 1。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '点到坐标轴的距离',
          blanks: [
            { answer: '3', placeholder: '距离' },
            { answer: '5', placeholder: '距离' }
          ],
          explain: '到 x 轴的距离 = |纵坐标| = |3| = 3；到 y 轴的距离 = |横坐标| = |−5| = 5。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '坐标的平移与应用',
          blanks: [
            { answer: '2', placeholder: '横坐标' },
            { answer: '2', placeholder: '纵坐标' }
          ],
          explain: '向右平移横坐标加 3：−1 + 3 = 2；向下平移纵坐标减 2：4 − 2 = 2。得到的点是 (2, 2)。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '点的坐标与象限',
          blanks: [
            {
              answer: '三',
              accept: ['3', '第三'],
              placeholder: '象限'
            }
          ],
          explain: 'P 在第四象限，则 a > 0，b < 0。所以 Q 的横坐标 b < 0，纵坐标 −a < 0，符号为 (−, −)，在第三象限。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '点的坐标与象限',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '二',
              accept: ['2', '第二', '第二象限'],
              solution: '−3 < 0，4 > 0，符号为 (−, +)，所以在第二象限。'
            },
            {
              label: '（2）',
              points: 4,
              answer: 'y 轴',
              accept: ['y', 'y轴', 'y 轴', '纵轴'],
              solution: '横坐标为 0 的点在 y 轴上，所以点 B 在 y 轴上。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1',
              solution: '到 x 轴的距离等于纵坐标的绝对值：|−1| = 1。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '坐标的平移与应用',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '1',
              solution: '向右平移横坐标加 3：−2 + 3 = 1，所以 A′(1, 1)，横坐标是 1。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−2',
              accept: ['-2'],
              solution: '向下平移纵坐标减 5：3 − 5 = −2，所以 B′(1, −2)，纵坐标是 −2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '(−1, 3)',
              accept: ['(-1,3)', '(-1，3)'],
              solution: '向左平移：横坐标 3 − 4 = −1；向上平移：纵坐标 −2 + 5 = 3。所得点的坐标是 (−1, 3)。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '坐标的平移与应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'B′ 的横坐标', answer: '5', placeholder: '横坐标' },
                { label: 'B′ 的纵坐标', answer: '1', placeholder: '纵坐标' }
              ],
              solution: '由 A(−2, 3) 到 A′(1, −1)：横坐标加 3，纵坐标减 4。所以 B′(2 + 3, 5 − 4)，即 B′(5, 1)。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '(0, 3)',
              accept: ['(0,3)', '(0，3)'],
              solution: 'y 轴上点的横坐标为 0：2m − 4 = 0，m = 2。纵坐标 m + 1 = 3，所以 P(0, 3)。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '平面直角坐标系',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: 'a',
                  answer: '−4',
                  accept: ['-4'],
                  placeholder: 'a'
                },
                {
                  label: '点 A 的坐标',
                  answer: '(−4, 3)',
                  accept: ['(-4,3)'],
                  placeholder: '坐标'
                }
              ],
              solution: '点 A 到 y 轴的距离等于 |a| = 4，所以 a = ±4。又 a < 0，所以 a = −4，点 A 的坐标为 (−4, 3)。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '(−8, 0)',
              accept: ['(-8,0)'],
              solution: 'x 轴上点的纵坐标为 0：x + 1 = 0，x = −1。此时横坐标 2 × (−1) − 6 = −8，所以 P(−8, 0)。'
            }
          ]
        }
      }
    },

  'j-linear-fn':   {
      name: '一次函数 经典/易错/高频卷',
      scope: '八年级下册 · 第 19 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '变量与函数',
          answer: 'B',
          explain: '在一个变化过程中，数值发生变化的量叫变量。半径 r 变化时周长 C 随之变化，所以 C、r 是变量；2 和 π 是常量。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '一次函数的概念',
          answer: 'C',
          explain: '一次函数形如 y = kx + b（k ≠ 0），自变量次数为 1。A 是反比例型，B 是二次，D 中自变量在根号内，只有 C 符合。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '一次函数的概念',
          answer: 'C',
          explain: '一次函数要求一次项系数不为 0：m − 2 ≠ 0，所以 m ≠ 2。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '图象与性质',
          answer: 'B',
          explain: 'k = −2 < 0，b = 3 > 0：图象从左上到右下，且与 y 轴正半轴相交，经过第一、二、四象限。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '图象与性质',
          answer: 'A',
          explain: 'k = 3 > 0，所以 y 随 x 的增大而增大。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '待定系数法',
          answer: 'A',
          explain: '把 x = 1，y = 5 代入：5 = k + 2，所以 k = 3。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '一次函数与方程',
          answer: 'A',
          explain: '与 x 轴相交时 y = 0：2x − 4 = 0，x = 2，交点坐标为 (2, 0)。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '图象与性质',
          answer: 'B',
          explain: 'y 随 x 增大而减小，则一次项系数小于 0：k − 1 < 0，所以 k < 1。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '一次函数的应用',
          answer: 'A',
          explain: '路程 = 速度 × 时间，所以 s = 60t，它是正比例函数。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '一次函数与方程',
          answer: 'B',
          explain: '一次函数图象与 x 轴交点的横坐标就是方程 kx + b = 0 的解，所以 x = 2。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '变量与函数',
          blanks: [
            { answer: '变量', placeholder: '名称' },
            { answer: '常量', placeholder: '名称' }
          ],
          explain: '变量：在变化过程中数值发生变化的量；常量：数值始终不变的量。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '一次函数的概念',
          blanks: [
            { answer: '一次', placeholder: '名称' },
            { answer: '正比例', placeholder: '名称' }
          ],
          explain: '一次函数 y = kx + b（k ≠ 0）；当 b = 0 时变为 y = kx，是正比例函数。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '图象与性质',
          blanks: [
            { answer: '4', placeholder: '纵坐标' },
            { answer: '减小', placeholder: '增大/减小' }
          ],
          explain: '与 y 轴相交时 x = 0，y = 4，交点为 (0, 4)；k = −1 < 0，y 随 x 增大而减小。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '待定系数法',
          blanks: [
            {
              answer: '−3x',
              accept: ['-3x', 'y=-3x'],
              placeholder: '解析式'
            }
          ],
          explain: '设 y = kx，把 x = 2，y = −6 代入得 −6 = 2k，k = −3，所以 y = −3x。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '一次函数与方程',
          blanks: [
            { answer: '2', placeholder: '横坐标' },
            { answer: '2', placeholder: '解集' }
          ],
          explain: '令 y = 0：3x − 6 = 0，x = 2，交点为 (2, 0)；3x − 6 > 0 得 x > 2。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '一次函数的应用',
          blanks: [
            {
              answer: '50 − 5t',
              accept: ['50-5t', '-5t+50', 'Q=50-5t'],
              placeholder: '关系式'
            },
            {
              answer: '0 ≤ t ≤ 10',
              accept: ['0≤t≤10', '0<=t<=10'],
              placeholder: '取值范围'
            }
          ],
          explain: '剩余油量 = 原有油量 − 已耗油量，Q = 50 − 5t；油量不能为负，且时间不能为负：50 − 5t ≥ 0 得 t ≤ 10，所以 0 ≤ t ≤ 10。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '待定系数法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '3',
              solution: '把 (0, 2) 代入得 b = 2；把 (1, 5) 代入 y = kx + 2 得 k + 2 = 5，k = 3。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−3',
              accept: ['-3'],
              solution: '把 x = −2，y = 6 代入：6 = −2k，k = −3。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '−5',
              accept: ['-5'],
              solution: '把 x = 3，y = 1 代入：1 = 2 × 3 + b，b = 1 − 6 = −5。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '图象与性质',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '4',
              solution: '令 x = 0，得 y = 4，所以与 y 轴交点为 (0, 4)，纵坐标是 4。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '2',
              solution: '令 y = 0，得 3x − 6 = 0，x = 2，交点为 (2, 0)，横坐标是 2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: 'm < 2',
              accept: ['m<2'],
              solution: 'y 随 x 增大而减小，则 2m − 4 < 0，2m < 4，m < 2。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '一次函数与方程',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: 'k',
                  answer: '−2',
                  accept: ['-2'],
                  placeholder: 'k'
                },
                { label: 'b', answer: '4', placeholder: 'b' }
              ],
              solution: '把 B(0, 4) 代入得 b = 4；把 A(2, 0) 代入 y = kx + 4 得 2k + 4 = 0，k = −2。所以 y = −2x + 4。'
            },
            {
              label: '（2）',
              points: 6,
              answer: 'x < 2',
              accept: ['x<2'],
              solution: 'kx + b > 0 即函数值 y > 0。由图象经过 (2, 0) 且 k < 0，y 随 x 增大而减小，当 x < 2 时 y > 0，所以解集是 x < 2。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '一次函数的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: 'y 与 x 的关系式',
                  answer: 'y = 2x + 2',
                  accept: ['y=2x+2', '2x+2'],
                  placeholder: '关系式'
                },
                {
                  label: '行驶 10 km 的车费',
                  answer: '22',
                  suffix: '元',
                  placeholder: '车费'
                }
              ],
              solution: '超过 3 km 的部分为 (x − 3) km，收费 2(x − 3) 元，所以 y = 8 + 2(x − 3) = 2x + 2（x > 3）。当 x = 10 时，y = 2 × 10 + 2 = 22（元）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '2',
              solution: '代入得 k + b = 3，−k + b = 5。两式相加得 2b = 8，b = 4；代回得 k = −1。所以 y = −x + 4，当 x = 2 时 y = 2。'
            }
          ]
        }
      }
    },

  'j-inverse-fn':   {
      name: '反比例函数 经典/易错/高频卷',
      scope: '九年级下册 · 第 26 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '反比例函数的概念',
          answer: 'B',
          explain: '反比例函数形如 y = k/x（k ≠ 0）。A、C 是一次函数，D 是二次函数，只有 B 符合。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '反比例函数的概念',
          answer: 'B',
          explain: '反比例函数的比例系数不为 0：m − 1 ≠ 0，所以 m ≠ 1。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '反比例函数的图象',
          answer: 'A',
          explain: 'k = 6 > 0，图象在第一、三象限。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '反比例函数的性质',
          answer: 'B',
          explain: 'k = −4 < 0，图象在第二、四象限，在每个象限内 y 随 x 增大而增大。D 中 2 × 2 = 4 ≠ −4，不经过 (2, 2)。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: 'k 的几何意义',
          answer: 'B',
          explain: '把 x = 2，y = 3 代入 y = k/x 得 k = xy = 2 × 3 = 6。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '反比例与一次函数',
          answer: 'B',
          explain: 'k = xy = (−2) × 3 = −6，图象上点的横、纵坐标之积都等于 −6。只有 (2, −3) 满足 2 × (−3) = −6。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '反比例函数的性质',
          answer: 'A',
          explain: 'y<sub>1</sub> = 6/1 = 6，y<sub>2</sub> = 6/2 = 3，所以 y<sub>1</sub> > y<sub>2</sub>。也可由 k > 0、两点都在第一象限，y 随 x 增大而减小得出。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '反比例函数的图象',
          answer: 'B',
          explain: '图象在第二、四象限，则比例系数 k − 2 < 0，所以 k < 2。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: 'k 的几何意义',
          answer: 'B',
          explain: '由 k 的几何意义，矩形 OAPB 的面积等于 |k|。面积 4 且 k > 0，所以 k = 4。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '反比例函数的应用',
          answer: 'B',
          explain: '长 × 宽 = 面积，所以 xy = 12，得 y = 12/x（x > 0），是反比例函数。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '反比例函数的概念',
          blanks: [
            { answer: '反比例', placeholder: '名称' },
            { answer: '0', placeholder: '数' }
          ],
          explain: '反比例函数的定义：y = k/x（k ≠ 0）；分母不能为 0，所以 x ≠ 0。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: 'k 的几何意义',
          blanks: [
            {
              answer: '|k|',
              accept: ['k的绝对值', 'k 的绝对值', '∣k∣'],
              placeholder: '面积'
            },
            { answer: '5', placeholder: 'k' }
          ],
          explain: '矩形两邻边长分别是该点横、纵坐标的绝对值，面积 = |x| · |y| = |xy| = |k|；面积为 5 且 k > 0，所以 k = 5。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '反比例函数的图象',
          blanks: [
            {
              answer: '二、四',
              accept: ['二四', '二,四', '第二、四象限', '第二、四', '二四象限'],
              placeholder: '象限'
            },
            { answer: '增大', placeholder: '增大/减小' }
          ],
          explain: 'k = −8 < 0，图象在第二、四象限；k < 0 时，在每个象限内 y 随 x 增大而增大，x > 0 的部分在第四象限，同样随之增大。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '反比例函数的性质',
          blanks: [
            {
              answer: '−3',
              accept: ['-3'],
              placeholder: 'k'
            },
            { answer: '增大', placeholder: '增大/减小' }
          ],
          explain: 'k = xy = (−1) × 3 = −3；k < 0，在每个象限内 y 随 x 增大而增大，x > 0 时图象位于第四象限，y 随 x 增大而增大。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '反比例与一次函数',
          blanks: [
            { answer: '2', placeholder: '纵坐标' },
            {
              answer: '−1',
              accept: ['-1'],
              placeholder: '纵坐标'
            }
          ],
          explain: '联立 y = 2/x 与 y = x + 1：x + 1 = 2/x，x<sup>2</sup> + x − 2 = 0，(x − 1)(x + 2) = 0，x<sub>1</sub> = 1，x<sub>2</sub> = −2。代入 y = x + 1 得 y<sub>1</sub> = 2，y<sub>2</sub> = −1，交点为 (1, 2) 和 (−2, −1)。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '反比例函数的图象',
          blanks: [
            {
              answer: 'y2 < y1 < y3',
              accept: ['y2<y1<y3', 'y₂<y₁<y₃'],
              placeholder: '大小关系'
            }
          ],
          explain: '分别代入：y<sub>1</sub> = −2，y<sub>2</sub> = −6，y<sub>3</sub> = 3，所以 y<sub>2</sub> < y<sub>1</sub> < y<sub>3</sub>。A、B 在第二象限，k > 0 时 y 随 x 增大而减小，且都在 x 轴下方。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '反比例函数的概念',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '6',
              solution: '把 x = 3，y = 2 代入 y = k/x，得 k = xy = 3 × 2 = 6。'
            },
            {
              label: '（2）',
              points: 4,
              answer: 'y = −8/x',
              accept: ['y=-8/x', '-8/x'],
              solution: '设 y = k/x，把 x = −2，y = 4 代入得 k = (−2) × 4 = −8，所以 y = −8/x。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '−4',
              accept: ['-4'],
              solution: '把 (1, −3) 代入：m + 1 = 1 × (−3) = −3，所以 m = −4。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '反比例函数的性质',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '第一、三象限',
              accept: ['一三', '一、三', '第一、三', '一三象限', '一、三象限', '一,三'],
              solution: 'k = 12 > 0，所以图象在第一、三象限。'
            },
            {
              label: '（2）',
              points: 4,
              answer: 'k < 1/2',
              accept: ['k<1/2', 'k<0.5'],
              solution: '图象在第二、四象限，则 2k − 1 < 0，2k < 1，k < 1/2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '5',
              solution: '把 x = 2，y = m 代入：m = 10/2 = 5。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '反比例与一次函数',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'm', answer: '4', placeholder: 'm' },
                { label: 'k', answer: '1', placeholder: 'k' }
              ],
              solution: '把 A(1, 4) 代入 y = m/x 得 m = 1 × 4 = 4；把 A(1, 4)、B(−4, −1) 代入 y = kx + b：k + b = 4，−4k + b = −1。两式相减得 5k = 5，k = 1（此时 b = 3）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '−4 < x < 0 或 x > 1',
              accept: ['-4<x<0或x>1', 'x>1或-4<x<0', '-4<x<0或x>1'],
              solution: 'kx + b > m/x 即直线在双曲线上方。由图象：在第二象限内当 −4 < x < 0 时直线在双曲线上方；在第一象限内当 x > 1 时直线在双曲线上方。所以解集为 −4 < x < 0 或 x > 1。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '反比例函数的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: 'y 关于 x 的解析式',
                  answer: 'y = 1200/x',
                  accept: ['y=1200/x', '1200/x'],
                  placeholder: '解析式'
                },
                {
                  label: '每天铺设 80 m 所需天数',
                  answer: '15',
                  suffix: '天',
                  placeholder: '天数'
                }
              ],
              solution: '工作总量 = 工作效率 × 时间，所以 xy = 1200，y = 1200/x（x > 0）。当 x = 80 时，y = 1200 ÷ 80 = 15（天）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '−6',
              accept: ['-6'],
              solution: 'k = 2 × 3 = 6，所以 y = 6/x。把 x = −1 代入得 m = 6 ÷ (−1) = −6。'
            }
          ]
        }
      }
    },

  'j-quadratic-fn':   {
      name: '二次函数 经典/易错/高频卷',
      scope: '九年级上册 · 第 22 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '二次函数的概念',
          answer: 'C',
          explain: '二次函数形如 y = ax<sup>2</sup> + bx + c（a ≠ 0），自变量最高次数是 2 且是整式。A 是一次函数，B 分母含 x，D 是三次，只有 C 符合。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '二次函数的概念',
          answer: 'B',
          explain: '二次项系数不能为 0：m − 1 ≠ 0，所以 m ≠ 1。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '二次函数的图象',
          answer: 'A',
          explain: 'a = 2 > 0，抛物线开口向上。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '二次函数的性质',
          answer: 'A',
          explain: '顶点式 y = a(x − h)<sup>2</sup> + k 的顶点是 (h, k)，所以顶点为 (2, 3)。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '二次函数的性质',
          answer: 'A',
          explain: '对称轴 x = −b/(2a) = −4/(2 × (−1)) = 2。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '顶点式与一般式',
          answer: 'A',
          explain: '左加右减：向左平移 2 得 y = (x + 2)<sup>2</sup>；上加下减：再向上平移 1 得 y = (x + 2)<sup>2</sup> + 1。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '二次函数的性质',
          answer: 'A',
          explain: '配方得 y = (x − 2)<sup>2</sup> + 1。a = 1 > 0，开口向上，当 x = 2 时取得最小值 1。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '二次函数与方程',
          answer: 'A',
          explain: '令 y = 0：x<sup>2</sup> − 2x − 3 = 0，(x − 3)(x + 1) = 0，x<sub>1</sub> = 3，x<sub>2</sub> = −1。交点为 (3, 0) 和 (−1, 0)。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '二次函数与方程',
          answer: 'C',
          explain: '抛物线与 x 轴的交点横坐标就是对应方程的根。没有交点，说明方程没有实数根（Δ < 0）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '二次函数的应用',
          answer: 'B',
          explain: '周长 20 m，则相邻两边之和为 10 m，另一边长为 (10 − x) m，所以 S = x(10 − x)。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '二次函数的概念',
          blanks: [
            { answer: '0', placeholder: '数' },
            { answer: '2', placeholder: '次数' }
          ],
          explain: '二次函数的定义要求 a ≠ 0，自变量的最高次数是 2。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '二次函数的图象',
          blanks: [
            { answer: '下', placeholder: '方向' },
            {
              answer: '−1',
              accept: ['-1'],
              placeholder: '横坐标'
            },
            {
              answer: '−2',
              accept: ['-2'],
              placeholder: '纵坐标'
            }
          ],
          explain: 'a = −3 < 0，开口向下；顶点式 y = a(x − h)<sup>2</sup> + k 中 h = −1，k = −2，顶点为 (−1, −2)。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '二次函数的性质',
          blanks: [
            { answer: '3', placeholder: '对称轴' },
            { answer: '3', placeholder: 'x' }
          ],
          explain: '配方得 y = (x − 3)<sup>2</sup> − 4，所以对称轴是直线 x = 3，当 x = 3 时取得最小值 −4。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '顶点式与一般式',
          blanks: [
            { answer: '2', placeholder: '括号内' },
            { answer: '3', placeholder: '常数' }
          ],
          explain: 'y = x<sup>2</sup> + 4x + 4 − 4 + 1 = (x + 2)<sup>2</sup> − 3。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '二次函数与方程',
          blanks: [
            { answer: '1', placeholder: '根' },
            { answer: '2', placeholder: '根' },
            {
              answer: '1 < x < 2',
              accept: ['1<x<2'],
              placeholder: '范围'
            }
          ],
          explain: '令 y = 0：x<sup>2</sup> − 3x + 2 = 0，(x − 1)(x − 2) = 0，x<sub>1</sub> = 1，x<sub>2</sub> = 2。a > 0 开口向上，两根之间图象在 x 轴下方，所以 y < 0 时 1 < x < 2。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '二次函数的图象',
          blanks: [
            {
              answer: '−1',
              accept: ['-1'],
              placeholder: '横坐标'
            }
          ],
          explain: '抛物线与 x 轴的两个交点关于对称轴对称。设另一个交点横坐标为 x，则 (x + 3)/2 = 1，x = −1。所以另一个交点是 (−1, 0)。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '顶点式与一般式',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '1',
              solution: '配方：y = (x − 1)<sup>2</sup> + 2，顶点为 (1, 2)，横坐标是 1。也可用 x = −b/(2a) = 2/2 = 1。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '2',
              solution: '由 y = (x − 1)<sup>2</sup> + 2 得顶点 (1, 2)，纵坐标是 2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: 'y = 2(x − 3)^2',
              accept: [
                'y=2(x-3)^2',
                '2(x-3)^2',
                'y=2(x-3)2',
                'y = 2(x - 3)^2'
              ],
              solution: '右减：向右平移 3 个单位，把 x 换成 (x − 3)，得 y = 2(x − 3)<sup>2</sup>。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '二次函数的性质',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '2',
              solution: 'x = −b/(2a) = 4/2 = 2，对称轴是直线 x = 2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '−1',
              accept: ['-1'],
              solution: '配方得 y = (x + 1)<sup>2</sup> − 1，a = 1 > 0，当 x = −1 时取得最小值 −1。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '5',
              solution: 'a = −2 < 0，开口向下，顶点为 (1, 5)，所以最大值为 5。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '二次函数与方程',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '较小的横坐标',
                  answer: '−1',
                  accept: ['-1'],
                  placeholder: '横坐标'
                },
                { label: '较大的横坐标', answer: '3', placeholder: '横坐标' }
              ],
              solution: '令 y = 0：x<sup>2</sup> − 2x − 3 = 0，(x − 3)(x + 1) = 0，x<sub>1</sub> = −1，x<sub>2</sub> = 3。'
            },
            {
              label: '（2）',
              points: 6,
              answer: 'x < −1 或 x > 3',
              accept: ['x<-1或x>3', 'x>3或x<-1'],
              solution: 'a = 1 > 0，抛物线开口向上，与 x 轴交于 (−1, 0) 和 (3, 0)。函数值大于 0 的部分在 x 轴上方，即 x < −1 或 x > 3。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '二次函数的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: 'S 与 x 的关系式',
                  answer: 'S = x(20 − x)',
                  accept: ['S=x(20-x)', 's=x(20-x)', 'x(20-x)', 'S=-x^2+20x'],
                  placeholder: '关系式'
                },
                {
                  label: '当 x = 10 时 S 的值',
                  answer: '100',
                  suffix: 'm<sup>2</sup>',
                  placeholder: '面积'
                }
              ],
              solution: '矩形周长 40 m，则相邻两边之和为 20 m，另一边长为 (20 − x) m，所以 S = x(20 − x) = −x<sup>2</sup> + 20x（0 < x < 20）。当 x = 10 时，S = 10 × 10 = 100（m<sup>2</sup>）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '5',
              solution: '把 x = 4 代入：y = 4<sup>2</sup> − 2 × 4 − 3 = 16 − 8 − 3 = 5。'
            }
          ]
        }
      }
    },

  'j-triangle':   {
      name: '三角形与全等 经典/易错/高频卷',
      scope: '八年级上册 · 第 11、12 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '三角形的三边关系',
          answer: 'B',
          explain: '判定标准：两条较短边之和大于最长边。A：1 + 2 = 3，不能；B：2 + 3 > 4，能；C：2 + 2 < 5，不能；D：3 + 4 < 8，不能。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '三角形的三边关系',
          answer: 'C',
          explain: '设第三边为 x，则 7 − 3 < x < 7 + 3，即 4 < x < 10，选项中只有 8 符合。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '三角形的内角和',
          answer: 'C',
          explain: '三角形内角和是 180°：∠C = 180° − 50° − 60° = 70°。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '三角形的内角和',
          answer: 'C',
          explain: '三角形的一个外角等于与它不相邻的两个内角之和，所以另一个内角是 110° − 45° = 65°。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '全等三角形的性质',
          answer: 'B',
          explain: '∠C = 180° − 40° − 70° = 70°，全等三角形对应角相等，∠F = ∠C = 70°。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '全等三角形的判定',
          answer: 'C',
          explain: '三边对应相等是 SSS，两边及夹角是 SAS，两角及夹边是 ASA，都能判定全等；三个角对应相等只能说明形状相同、大小不一定相同，不能判定全等。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '全等三角形的判定',
          answer: 'D',
          explain: 'BC = EF 得 SAS；∠A = ∠D 得 ASA；∠C = ∠F 得 AAS，都能判定。AC = DF 是两边及其中一边的对角（SSA），不能判定。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '角平分线的性质',
          answer: 'B',
          explain: '角平分线上的点到角两边的距离相等，所以点 P 到 OB 的距离也是 3。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '全等三角形的性质',
          answer: 'A',
          explain: '全等三角形的对应边相等，所以 △DEF 的三边和等于 △ABC 的三边和，周长也是 15。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '角平分线的性质',
          answer: 'B',
          explain: '点 D 在 ∠BAC 的平分线上，到 AB 的距离等于它到 AC 的距离；而 DC ⊥ AC，所以距离等于 CD = 3。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '三角形的三边关系',
          blanks: [
            { answer: '大于', placeholder: '关系' },
            { answer: '小于', placeholder: '关系' }
          ],
          explain: '三角形三边关系定理：三角形任意两边之和大于第三边，任意两边之差小于第三边。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '三角形的内角和',
          blanks: [
            { answer: '180', placeholder: '度数' },
            { answer: '70', placeholder: '度数' }
          ],
          explain: '内角和定理：三角形三个内角的和等于 180°；第三个内角 = 180° − 35° − 75° = 70°。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '全等三角形的性质',
          blanks: [
            { answer: '相等', placeholder: '关系' },
            { answer: '相等', placeholder: '关系' }
          ],
          explain: '全等三角形的性质：对应边相等，对应角相等；全等三角形的周长相等、面积也相等。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '全等三角形的判定',
          blanks: [
            { answer: 'ASA', placeholder: '方法' },
            { answer: 'AAS', placeholder: '方法' }
          ],
          explain: '全等三角形的判定方法：三边 SSS、两边及夹角 SAS、两角及夹边 ASA、两角及其中一角的对边 AAS；直角三角形斜边和一条直角边对应相等可用 HL。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '角平分线的性质',
          blanks: [
            { answer: '距离', placeholder: '名称' },
            { answer: '平分线', placeholder: '名称' }
          ],
          explain: '角平分线的性质：角平分线上的点到角两边的距离相等。角平分线的判定：角的内部到角两边距离相等的点在角的平分线上。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '全等三角形的判定',
          blanks: [
            {
              answer: 'ASA',
              accept: ['asa'],
              placeholder: '方法'
            },
            {
              answer: '不能',
              accept: ['不能判定'],
              placeholder: '能否'
            }
          ],
          explain: '∠B = ∠E 时，两角及它们的夹边 AB 对应相等，依据 ASA；BC = EF 时，条件是两边及其中一边的对角（SSA），不能判定全等。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '三角形的三边关系',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '2 < x < 10',
              accept: ['2<x<10'],
              solution: '两边之差 < 第三边 < 两边之和：6 − 4 < x < 6 + 4，即 2 < x < 10。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '17',
              solution: '若腰长为 3，则三边为 3、3、7，因为 3 + 3 < 7，不能组成三角形；所以腰长为 7，三边为 7、7、3，周长 = 7 + 7 + 3 = 17。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '4',
              solution: '8 − 5 < x < 8 + 5，即 3 < x < 13。x 为整数，最小可取 4（此时 5 + 4 > 8，能组成三角形）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '全等三角形的判定',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: 'SAS',
              accept: ['sas'],
              solution: 'AB、AC 的夹角是 ∠A，DE、DF 的夹角是 ∠D，两边和它们的夹角对应相等，依据 SAS。'
            },
            {
              label: '（2）',
              points: 4,
              answer: 'ASA',
              accept: ['asa'],
              solution: 'AB 是 ∠A 与 ∠B 的夹边，DE 是 ∠D 与 ∠E 的夹边，两角和它们的夹边对应相等，依据 ASA。'
            },
            {
              label: '（3）',
              points: 4,
              answer: 'SSS',
              accept: ['sss'],
              solution: '三边分别对应相等，依据 SSS。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '全等三角形的性质',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '∠F', answer: '70', suffix: '°', placeholder: '度数' },
                { label: 'EF', answer: '5', placeholder: '长度' }
              ],
              solution: '∠C = 180° − 50° − 60° = 70°，全等三角形对应角相等，∠F = ∠C = 70°；EF 与 BC 是对应边，EF = BC = 5。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              solution: '角平分线上的点到角两边的距离相等，所以 PE = PD = 4。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '全等三角形的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'BD', answer: '3', placeholder: '长度' },
                { label: '∠BAD', answer: '25', suffix: '°', placeholder: '度数' }
              ],
              solution: '在 △ABD 和 △ACD 中，AB = AC，∠BAD = ∠CAD，AD = AD，所以 △ABD ≌ △ACD（SAS），BD = CD = BC ÷ 2 = 3，∠C = ∠B = 65°。∠BAC = 180° − 65° − 65° = 50°，所以 ∠BAD = 50° ÷ 2 = 25°。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '7',
              solution: 'AC = 18 − 5 − 6 = 7。全等三角形对应边相等，DF = AC = 7。'
            }
          ]
        }
      }
    },

  'j-quadrilateral':   {
      name: '四边形 经典/易错/高频卷',
      scope: '八年级下册 · 第 18 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '平行四边形的性质',
          answer: 'A',
          explain: '平行四边形的对角相等，∠C 与 ∠A 是对角，所以 ∠C = ∠A = 70°。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '平行四边形的性质',
          answer: 'B',
          explain: '平行四边形对边相等：CD = AB = 5，AD = BC = 8，周长 = 2 × (5 + 8) = 26。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '平行四边形的性质',
          answer: 'B',
          explain: '平行四边形的对角线互相平分；对角线互相垂直是菱形的性质，对角线相等是矩形的性质。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '平行四边形的判定',
          answer: 'D',
          explain: 'A 是两组对边分别平行；B 是两组对边分别相等；C 是一组对边平行且相等；D 中 AB ∥ CD、AD = BC，可能是一组对边平行、另一组对边相等的等腰梯形，不能判定。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '三角形中位线',
          answer: 'C',
          explain: 'DE 是 △ABC 的中位线，等于第三边的一半，所以 BC = 2DE = 8。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '矩形',
          answer: 'C',
          explain: '矩形的四个角都是直角，对角线相等且互相平分；一般平行四边形的对角线不一定相等。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '菱形',
          answer: 'A',
          explain: '菱形的对角线互相垂直平分，半对角线为 3 和 4，边长 = √(3<sup>2</sup> + 4<sup>2</sup>) = 5。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '矩形',
          answer: 'A',
          explain: '矩形的对角线相等且互相平分，OA = OB = AC ÷ 2 = 4，又 ∠AOB = 60°，所以 △AOB 是等边三角形，AB = OA = 4。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '菱形',
          answer: 'B',
          explain: '对角线互相垂直的平行四边形是菱形；对角线相等的平行四边形是矩形；有一个角是直角的平行四边形是矩形；对角线互相平分是一切平行四边形的性质。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '正方形',
          answer: 'B',
          explain: '正方形面积等于对角线乘积的一半：4 × 4 ÷ 2 = 8。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '平行四边形的性质',
          blanks: [
            { answer: '相等', placeholder: '关系' },
            { answer: '相等', placeholder: '关系' }
          ],
          explain: '平行四边形的性质：对边平行且相等，对角相等，邻角互补，对角线互相平分。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '平行四边形的判定',
          blanks: [
            {
              answer: '平行',
              accept: ['平行', '相等', '互相平行'],
              placeholder: '关系'
            },
            {
              answer: '互相平分',
              accept: ['平分'],
              placeholder: '关系'
            }
          ],
          explain: '平行四边形的判定：两组对边分别平行的四边形是平行四边形；对角线互相平分的四边形是平行四边形。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '三角形中位线',
          blanks: [
            {
              answer: '一半',
              accept: ['1/2', '0.5'],
              placeholder: '关系'
            }
          ],
          explain: '三角形中位线定理：三角形的中位线平行于第三边，并且等于第三边的一半。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '矩形',
          blanks: [
            {
              answer: '直角',
              accept: ['90°', '90度'],
              placeholder: '角'
            },
            { answer: '5', placeholder: '边长' }
          ],
          explain: '矩形的四个角都是直角；面积 = 长 × 宽，另一边长 = 30 ÷ 6 = 5。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '菱形',
          blanks: [
            { answer: '相等', placeholder: '关系' },
            { answer: '4', placeholder: '长度' }
          ],
          explain: '菱形的四条边都相等；有一个角是 60° 的菱形，较短对角线把菱形分成两个等边三角形，长等于边长 4。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '正方形',
          blanks: [
            {
              answer: '垂直',
              accept: ['垂直平分'],
              placeholder: '关系'
            },
            { answer: '9', placeholder: '面积' },
            {
              answer: '3√2',
              accept: ['3根号2'],
              placeholder: '对角线'
            }
          ],
          explain: '正方形的对角线互相垂直平分且相等；面积 = 3<sup>2</sup> = 9；对角线 = √(3<sup>2</sup> + 3<sup>2</sup>) = 3√2。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '平行四边形的性质',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '120',
              solution: '平行四边形的对角相等，∠D 与 ∠B 是对角，所以 ∠D = ∠B = 120°。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '70',
              solution: '∠A 与 ∠C 是对角且相等，所以 ∠A = 140° ÷ 2 = 70°。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '8',
              solution: '平行四边形对边相等，周长 = 2(AB + BC)，所以 AB + BC = 14，BC = 14 − 6 = 8。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '平行四边形的判定',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '65',
              solution: '两组对边分别相等的四边形是平行四边形，所以 ABCD 是平行四边形，对角相等，∠C = ∠A = 65°。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '5',
              solution: '一组对边平行且相等的四边形是平行四边形，所以 BC = AD = 5。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '2',
              solution: '对角线互相平分的四边形是平行四边形，需 OB = OD，所以 OD = 2。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '矩形',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'BC', answer: '8', placeholder: '长度' },
                { label: '矩形面积', answer: '48', placeholder: '面积' }
              ],
              solution: '矩形的四个角都是直角，在 Rt△ABC 中，BC = √(AC<sup>2</sup> − AB<sup>2</sup>) = √(100 − 36) = 8。面积 = AB × BC = 6 × 8 = 48。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '24',
              solution: '菱形的对角线互相垂直，面积等于对角线乘积的一半：6 × 8 ÷ 2 = 24。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '三角形中位线',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'DE', answer: '4', placeholder: '长度' },
                { label: 'EF', answer: '5', placeholder: '长度' }
              ],
              solution: 'DE 是 △ABC 的中位线，DE = BC ÷ 2 = 4；EF 也是中位线，EF = AB ÷ 2 = 5。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '10',
              solution: '△DEF 的三边分别是 △ABC 三边的一半，所以周长也是 △ABC 周长的一半：20 ÷ 2 = 10。'
            }
          ]
        }
      }
    },

  'j-transform':   {
      name: '图形的变换 经典/易错/高频卷',
      scope: '七年级下册 · 第五章；八年级上册 · 第 13 章；九年级上册 · 第 23 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '轴对称与轴对称图形',
          answer: 'B',
          explain: '等边三角形有三条对称轴，但绕中心旋转 180° 不能与自身重合，不是中心对称图形；圆、矩形既是轴对称又是中心对称图形；平行四边形只是中心对称图形。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '轴对称与轴对称图形',
          answer: 'A',
          explain: '关于 x 轴对称的点横坐标相同、纵坐标互为相反数，所以对应点是 (3, 2)。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '中心对称与对称图形',
          answer: 'C',
          explain: '菱形既是轴对称图形（两条对角线所在直线是对称轴），又是中心对称图形（对角线交点是对称中心）。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '关于原点对称的坐标',
          answer: 'A',
          explain: '关于原点对称的点横、纵坐标都互为相反数，所以 (−2, 5) 的对应点是 (2, −5)。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '平移',
          answer: 'A',
          explain: '右加左减：横坐标 2 + 3 = 5；上加下减：纵坐标 −1 + 2 = 1。所得点为 (5, 1)。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '旋转',
          answer: 'A',
          explain: '绕原点逆时针旋转 90°：(x, y) → (−y, x)，所以 (1, 2) → (−2, 1)。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '旋转',
          answer: 'B',
          explain: '旋转是绕某一点转动一定角度的图形运动。钟表指针绕表盘中心转动是旋转；电梯、火车、推拉窗户都是平移。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '中心对称与对称图形',
          answer: 'A',
          explain: '关于原点对称，横、纵坐标分别互为相反数：a = 2，b = −3，所以 a + b = −1。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '中心对称与对称图形',
          answer: 'A',
          explain: '平行四边形绕对角线交点旋转 180° 后能与自身重合，所以对称中心是对角线的交点。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '旋转',
          answer: 'B',
          explain: '绕某一点旋转 180° 后能与自身重合的图形是中心对称图形，该点是对称中心。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '轴对称与轴对称图形',
          blanks: [
            { answer: '垂直平分', placeholder: '关系' },
            { answer: '直线', placeholder: '名称' }
          ],
          explain: '轴对称的性质：成轴对称的两个图形全等，对应点的连线被对称轴垂直平分；对称轴是一条直线，不是线段。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '中心对称与对称图形',
          blanks: [
            { answer: '对称中心', placeholder: '名称' },
            { answer: '平分', placeholder: '关系' }
          ],
          explain: '中心对称的性质：成中心对称的两个图形全等，对应点所连线段都经过对称中心，并且被对称中心平分。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '平移',
          blanks: [
            { answer: '形状', placeholder: '性质' },
            { answer: '大小', placeholder: '性质' }
          ],
          explain: '平移的性质：平移前后图形的形状、大小都不变，对应线段平行（或在同一直线上）且相等，对应点所连线段平行且相等。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '旋转',
          blanks: [
            { answer: '方向', placeholder: '要素' },
            {
              answer: '−x，−y',
              accept: ['-x,-y', '(-x,-y)', '−x，−y', '-x，-y'],
              placeholder: '坐标'
            }
          ],
          explain: '旋转三要素：旋转中心、旋转方向、旋转角；绕原点旋转 180° 就是关于原点对称，坐标变为 (−x, −y)。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '关于原点对称的坐标',
          blanks: [
            {
              answer: '−2',
              accept: ['-2'],
              placeholder: '横坐标'
            },
            { answer: '3', placeholder: '纵坐标' },
            { answer: '4', placeholder: '横坐标' },
            { answer: '1', placeholder: '纵坐标' }
          ],
          explain: '关于原点对称：横、纵坐标都变号，(2, −3) → (−2, 3)；关于 y 轴对称：横坐标变号、纵坐标不变，(−4, 1) → (4, 1)。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '关于原点对称的坐标',
          blanks: [
            {
              answer: '−3',
              accept: ['-3'],
              placeholder: 'a'
            },
            { answer: '2', placeholder: 'b' },
            {
              answer: '−1',
              accept: ['-1'],
              placeholder: '和'
            }
          ],
          explain: '关于原点对称，横、纵坐标都互为相反数：a = −3，b = 2，a + b = −1。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '轴对称与轴对称图形',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '2',
              solution: '关于 x 轴对称，横坐标不变、纵坐标互为相反数，对应点为 (2, 5)，横坐标是 2。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '(−2, −5)',
              accept: ['(-2,-5)'],
              solution: '关于 y 轴对称，横坐标变号、纵坐标不变，对应点为 (−2, −5)。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '(−2, 5)',
              accept: ['(-2,5)'],
              solution: '关于原点对称，横、纵坐标都互为相反数，对应点为 (−2, 5)。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '平移',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '3',
              solution: '向右平移横坐标加：−1 + 4 = 3，所得点为 (3, 3)，横坐标是 3。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '(−1, −2)',
              accept: ['(-1,-2)'],
              solution: '向下平移纵坐标减：3 − 5 = −2，横坐标不变，所得点为 (−1, −2)。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '(−3, −1)',
              accept: ['(-3,-1)'],
              solution: '绕原点旋转 180° 即关于原点对称，横、纵坐标都变号，所得点为 (−3, −1)。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '利用变换求面积与证明',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'AB', answer: '3', placeholder: '长度' },
                {
                  label: '△ABC 的面积',
                  answer: '4.5',
                  accept: ['9/2'],
                  placeholder: '面积'
                }
              ],
              solution: 'AB 在 x 轴上，AB = 4 − 1 = 3；点 C 到 x 轴的距离（即 AB 边上的高）是 3，所以 S<sub>△ABC</sub> = 1/2 × 3 × 3 = 4.5。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4.5',
              accept: ['9/2'],
              solution: '平移不改变图形的形状和大小，所得三角形与 △ABC 全等，面积不变，仍是 4.5。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '旋转',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '横坐标', answer: '3', placeholder: '横坐标' },
                { label: '纵坐标', answer: '2', placeholder: '纵坐标' }
              ],
              solution: '绕原点逆时针旋转 90°：(x, y) → (−y, x)，所以 (2, −3) → (3, 2)，即 A′ 的横坐标是 3，纵坐标是 2。可画图验证：点 A 在第四象限，逆时针转 90° 后到第一象限。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '120',
              suffix: '°',
              solution: '正三角形绕中心旋转 360° ÷ 3 = 120° 能与自身重合，所以最小旋转角是 120°。'
            }
          ]
        }
      }
    },

  'j-circle':   {
      name: '圆 经典/易错/高频卷',
      scope: '九年级上册 · 第 24 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '圆的有关概念',
          answer: 'C',
          explain: '经过圆心的弦是直径，C 正确；连接圆上任意两点的线段叫弦，不一定是直径；长度相等的弧不一定是等弧，等弧必须能完全重合。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '垂径定理',
          answer: 'B',
          explain: '由垂径定理，半弦长为 4，半径 = √(4<sup>2</sup> + 3<sup>2</sup>) = 5。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '圆心角与圆周角',
          answer: 'A',
          explain: '同弧所对的圆周角等于它所对圆心角的一半，∠ACB = 1/2 ∠AOB = 50°。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '圆心角与圆周角',
          answer: 'A',
          explain: '圆周角定理的推论：同弧或等弧所对的圆周角相等。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '点与圆的位置关系',
          answer: 'C',
          explain: 'd = 6 > r = 5，所以点 P 在圆外。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '圆的有关概念',
          answer: 'C',
          explain: '三角形外接圆的圆心叫外心，它是三边垂直平分线的交点，到三个顶点的距离相等。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '垂径定理',
          answer: 'B',
          explain: '过 O 作 OC ⊥ AB 于 C，由垂径定理 AC = 8，OC = √(10<sup>2</sup> − 8<sup>2</sup>) = 6。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '切线的判定与性质',
          answer: 'B',
          explain: '直线 l 过半径 OD 的外端 D 且垂直于 OD，所以 l 是 ⊙O 的切线，位置关系是相切。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '切线的判定与性质',
          answer: 'A',
          explain: '切线垂直于过切点的半径，∠OAP = 90°，OP = √(PA<sup>2</sup> + OA<sup>2</sup>) = √(16 + 9) = 5。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '弧长与扇形面积',
          answer: 'B',
          explain: 'S = nπr<sup>2</sup>/360 = 120 × π × 9 ÷ 360 = 3π。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '圆的有关概念',
          blanks: [
            { answer: '弦', placeholder: '名称' },
            { answer: '直径', placeholder: '名称' }
          ],
          explain: '连接圆上任意两点的线段叫弦；经过圆心的弦叫直径，直径是圆中最长的弦。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '垂径定理',
          blanks: [
            { answer: '弦', placeholder: '名称' },
            { answer: '弧', placeholder: '名称' }
          ],
          explain: '垂径定理：垂直于弦的直径平分这条弦，并且平分弦所对的两条弧。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '圆心角与圆周角',
          blanks: [
            {
              answer: '一半',
              accept: ['1/2', '0.5'],
              placeholder: '关系'
            },
            { answer: '90', placeholder: '度数' }
          ],
          explain: '圆周角定理：同弧所对的圆周角等于它所对圆心角的一半；直径所对的圆周角是直角，即 90°。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '点与圆的位置关系',
          blanks: [
            {
              answer: '<',
              accept: ['小于', '＜'],
              placeholder: '符号'
            },
            {
              answer: '圆',
              accept: ['圆', '⊙O'],
              placeholder: '名称'
            }
          ],
          explain: '点与圆的位置关系：d < r 在圆内；d = r 在圆上；d > r 在圆外。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '弧长与扇形面积',
          blanks: [
            { answer: '2π', placeholder: '弧长' },
            { answer: '16π', placeholder: '面积' }
          ],
          explain: '弧长 l = nπr/180 = 60 × π × 6 ÷ 180 = 2π；圆面积 S = πr<sup>2</sup> = 16π。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '切线的判定与性质',
          blanks: [
            { answer: '垂直', placeholder: '关系' },
            { answer: '半径', placeholder: '名称' }
          ],
          explain: '切线的判定定理：经过半径的外端并且垂直于这条半径的直线是圆的切线；切线的性质：圆的切线垂直于过切点的半径。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '垂径定理',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '3',
              solution: '过 O 作 OC ⊥ AB 于 C，则 AC = 1/2 AB = 4，OC = √(5<sup>2</sup> − 4<sup>2</sup>) = 3。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '5',
              solution: '半弦长为 12，距离 = √(13<sup>2</sup> − 12<sup>2</sup>) = √(169 − 144) = 5。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '16',
              solution: '半弦长 = √(10<sup>2</sup> − 6<sup>2</sup>) = 8，由垂径定理，弦长 = 2 × 8 = 16。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '圆心角与圆周角',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '30',
              solution: '同弧所对的圆周角等于圆心角的一半：∠ACB = 1/2 × 60° = 30°。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '55',
              solution: '直径所对的圆周角是直角，∠ACB = 90°，所以 ∠B = 90° − 35° = 55°。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '4√2',
              accept: ['4根号2'],
              solution: '△AOB 是等腰直角三角形，OA = OB = 4，AB = √(4<sup>2</sup> + 4<sup>2</sup>) = 4√2。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '切线的判定与性质',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: 'AB', answer: '10', placeholder: '长度' },
                {
                  label: 'r',
                  answer: '4.8',
                  accept: ['24/5'],
                  placeholder: '半径'
                }
              ],
              solution: '由勾股定理，AB = √(6<sup>2</sup> + 8<sup>2</sup>) = 10。设 AB 与 ⊙C 相切于 D，则 CD ⊥ AB，CD = r。由面积关系：1/2 × AC × BC = 1/2 × AB × CD，即 6 × 8 = 10 × r，r = 4.8。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              solution: '连接 OA，则 OA ⊥ PA，OA = 3，OP = 5，在 Rt△OAP 中，PA = √(OP<sup>2</sup> − OA<sup>2</sup>) = √(25 − 9) = 4。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '弧长与扇形面积',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '弧长', answer: '4π', placeholder: '弧长' },
                { label: '面积', answer: '12π', placeholder: '面积' }
              ],
              solution: '弧长 l = nπr/180 = 120 × π × 6 ÷ 180 = 4π；面积 S = nπr<sup>2</sup>/360 = 120 × π × 36 ÷ 360 = 12π。'
            },
            {
              label: '（2）',
              points: 6,
              answer: 'π',
              accept: ['π'],
              solution: 'S = nπr<sup>2</sup>/360 = 90 × π × 4 ÷ 360 = π。'
            }
          ]
        }
      }
    },

  'j-data-analysis':   {
      name: '数据的分析 经典/易错/高频卷',
      scope: '八年级下册 · 第 20 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '平均数',
          answer: 'C',
          explain: '平均数 = (2 + 4 + 6 + 8 + 10) ÷ 5 = 30 ÷ 5 = 6。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '加权平均数',
          answer: 'B',
          explain: '总评 = (90 × 3 + 80 × 3 + 85 × 4) ÷ (3 + 3 + 4) = (270 + 240 + 340) ÷ 10 = 85（分）。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '中位数',
          answer: 'B',
          explain: '先排序：1，2，3，4，5。共 5 个数，处在中间位置（第 3 个）的数是 3，所以中位数是 3。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '众数',
          answer: 'B',
          explain: '在这组数据中 3 出现了 3 次，次数最多，所以众数是 3。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '方差',
          answer: 'B',
          explain: '平均数是 3，s<sup>2</sup> = [(1 − 3)<sup>2</sup> + (2 − 3)<sup>2</sup> + 0 + (4 − 3)<sup>2</sup> + (5 − 3)<sup>2</sup>] ÷ 5 = (4 + 1 + 0 + 1 + 4) ÷ 5 = 2。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '中位数',
          answer: 'B',
          explain: '共 6 个数（偶数个），中位数是中间两个数 155 和 160 的平均数：(155 + 160) ÷ 2 = 157.5（cm）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '方差',
          answer: 'A',
          explain: '平均数相同时，方差越小成绩越稳定。0.6 < 1.2，甲的方差小，所以甲的成绩更稳定。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '平均数',
          answer: 'C',
          explain: '由平均数公式：(2 + 3 + x + 5) ÷ 4 = 4，10 + x = 16，x = 6。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '众数',
          answer: 'B',
          explain: '这组数据中 4 已出现 2 次。要使众数唯一是 4，x 必须等于 4，此时 4 出现 3 次，次数最多。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '用样本估计总体',
          answer: 'C',
          explain: '样本中喜欢篮球的比例为 75 ÷ 100 = 75%，估计全校有 1200 × 75% = 900（人）。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '平均数',
          blanks: [
            { answer: '和', placeholder: '名称' },
            { answer: '5', placeholder: '平均数' }
          ],
          explain: '平均数的定义：n 个数的和除以 n；(3 + 5 + 7) ÷ 3 = 5。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '加权平均数',
          blanks: [
            { answer: '158', placeholder: '身高' }
          ],
          explain: '全班总身高 = 40 × 160 = 6400（cm），男生总身高 = 20 × 162 = 3240（cm），女生总身高 = 6400 − 3240 = 3160（cm），女生平均身高 = 3160 ÷ 20 = 158（cm）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '中位数',
          blanks: [
            { answer: '3', placeholder: '中位数' },
            { answer: '3', placeholder: '众数' }
          ],
          explain: '数据已按从小到大排列，共 5 个，中间的第 3 个数是 3，所以中位数是 3；3 出现 2 次最多，众数也是 3。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '方差',
          blanks: [
            { answer: '6', placeholder: '平均数' },
            { answer: '8', placeholder: '方差' }
          ],
          explain: '平均数 = 30 ÷ 5 = 6；s<sup>2</sup> = (16 + 4 + 0 + 4 + 16) ÷ 5 = 8。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '众数',
          blanks: [
            { answer: '5', placeholder: '众数' },
            {
              answer: '5.5',
              accept: ['11/2'],
              placeholder: '中位数'
            }
          ],
          explain: '5 出现 2 次，次数最多，众数是 5；共 6 个数，中间两个是 5 和 6，中位数 = (5 + 6) ÷ 2 = 5.5。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '用样本估计总体',
          blanks: [
            { answer: '4000', placeholder: '条数' }
          ],
          explain: '样本中带标记的鱼占 5 ÷ 200 = 2.5%；设鱼塘中约有 x 条鱼，则 100 ÷ x ≈ 2.5%，x ≈ 4000。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '平均数',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '10',
              solution: '(4 + 6 + 8 + x) ÷ 4 = 7，18 + x = 28，x = 10。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '90',
              solution: '(80 + 85 + 90 + 95 + 100) ÷ 5 = 450 ÷ 5 = 90（分）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '86',
              solution: '综合成绩 = 80 × 40% + 90 × 60% = 32 + 54 = 86（分）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '方差',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '5',
              solution: '排序：2，3，5，7，8。共 5 个数，处在中间的 5 是中位数。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '2',
              solution: '平均数 = 6，s<sup>2</sup> = [(4 − 6)<sup>2</sup> + (5 − 6)<sup>2</sup> + 0 + (7 − 6)<sup>2</sup> + (8 − 6)<sup>2</sup>] ÷ 5 = (4 + 1 + 0 + 1 + 4) ÷ 5 = 2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '3',
              solution: '3 出现了 2 次，次数最多，所以众数是 3。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '方差',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '甲的平均数', answer: '90', placeholder: '平均数' },
                { label: '甲的方差', answer: '40', placeholder: '方差' }
              ],
              solution: '甲的平均数 = (80 + 90 + 90 + 90 + 100) ÷ 5 = 450 ÷ 5 = 90。s<sub>甲</sub><sup>2</sup> = [(80 − 90)<sup>2</sup> + 0 + 0 + 0 + (100 − 90)<sup>2</sup>] ÷ 5 = (100 + 100) ÷ 5 = 40。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '乙',
              accept: ['乙同学', '乙的成绩更稳定', '乙更稳定'],
              solution: '乙的平均数也是 90，s<sub>乙</sub><sup>2</sup> = [(85 − 90)<sup>2</sup> + 0 + 0 + 0 + (95 − 90)<sup>2</sup>] ÷ 5 = 10。平均数相同，乙的方差 10 小于甲的方差 40，所以乙的成绩更稳定。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '用样本估计总体',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '样本中所占百分比',
                  answer: '60%',
                  accept: ['60%', '0.6', '3/5'],
                  placeholder: '百分比'
                },
                { label: '全校估计人数', answer: '720', suffix: '人', placeholder: '人数' }
              ],
              solution: '30 ÷ 50 = 60%；用样本估计总体：1200 × 60% = 720（人）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '5400',
              suffix: '小时',
              solution: '用样本平均数估计总体平均数：1200 × 4.5 = 5400（小时）。'
            }
          ]
        }
      }
    },

  'j-probability':   {
      name: '概率初步 经典/易错/高频卷',
      scope: '九年级上册 · 第 25 章',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '随机事件与必然事件',
          answer: 'C',
          explain: '太阳东升西落是确定发生的，是必然事件；明天下雨、抛硬币正面朝上是随机事件；骰子只有 1~6 点，出现 7 点是不可能事件。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '随机事件与必然事件',
          answer: 'C',
          explain: '袋中全是红球，没有白球，不可能摸出白球，是不可能事件；其余都是必然事件或随机事件。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '概率的意义',
          answer: 'C',
          explain: '骰子有 6 个等可能的结果，偶数点有 2、4、6 共 3 个，概率 = 3 ÷ 6 = 1/2。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '用列举法求概率',
          answer: 'B',
          explain: '球共 5 个，红球 3 个，概率 = 3 ÷ 5 = 3/5。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '用列举法求概率',
          answer: 'C',
          explain: '奇数有 1、3、5 共 3 个，概率 = 3 ÷ 5 = 3/5。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '用列表或树状图求概率',
          answer: 'C',
          explain: '所有等可能的结果是（正，正）、（正，反）、（反，正）、（反，反）共 4 种，都正面朝上只有 1 种，概率 = 1/4。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '用列表或树状图求概率',
          answer: 'A',
          explain: '所有等可能结果共 6 × 6 = 36 种，和为 7 的有 (1,6)、(2,5)、(3,4)、(4,3)、(5,2)、(6,1) 共 6 种，概率 = 6/36 = 1/6。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '用频率估计概率',
          answer: 'B',
          explain: '用频率估计概率：920 ÷ 1000 = 0.92，所以估计中靶概率约为 0.92。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '概率的应用',
          answer: 'A',
          explain: '黄色区域有 1 份，总份数 6 份，概率 = 1 ÷ 6 = 1/6。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '用列表或树状图求概率',
          answer: 'A',
          explain: '任选两名共有（甲，乙）、（甲，丙）、（乙，丙）3 种等可能结果，恰好是甲和乙只有 1 种，概率 = 1/3。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '随机事件与必然事件',
          blanks: [
            { answer: '必然', placeholder: '名称' },
            { answer: '不可能', placeholder: '名称' }
          ],
          explain: '必然事件：在一定条件下必然会发生的事件；不可能事件：在一定条件下不可能发生的事件；随机事件：可能发生也可能不发生的事件。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '概率的意义',
          blanks: [
            { answer: '1', placeholder: '概率' },
            { answer: '0', placeholder: '概率' }
          ],
          explain: '必然事件的概率为 1，不可能事件的概率为 0，随机事件的概率介于 0 与 1 之间。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '用列举法求概率',
          blanks: [
            {
              answer: '3/5',
              accept: ['0.6'],
              placeholder: '概率'
            }
          ],
          explain: '球共有 10 个，白球 6 个，概率 = 6 ÷ 10 = 3/5。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '用列举法求概率',
          blanks: [
            {
              answer: '2/5',
              accept: ['0.4'],
              placeholder: '概率'
            }
          ],
          explain: '负数有 −2、−1 共 2 个，所有结果 5 个，概率 = 2/5。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '用列表或树状图求概率',
          blanks: [
            {
              answer: '1/2',
              accept: ['0.5'],
              placeholder: '概率'
            }
          ],
          explain: '等可能结果 4 种：（正，正）、（正，反）、（反，正）、（反，反），一正一反有 2 种，概率 = 2/4 = 1/2。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '用频率估计概率',
          blanks: [
            {
              answer: '0.97',
              accept: ['97%'],
              placeholder: '概率'
            }
          ],
          explain: '用发芽的频率估计概率：1940 ÷ 2000 = 0.97。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '用列举法求概率',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '1/3',
              solution: '6 个等可能结果中，3 的倍数有 3、6 共 2 个，概率 = 2/6 = 1/3。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '2/5',
              accept: ['0.4'],
              solution: '球共 5 个，红球 2 个，概率 = 2/5。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '2/5',
              accept: ['0.4'],
              solution: '1~10 中的素数有 2、3、5、7 共 4 个，概率 = 4/10 = 2/5。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '用列表或树状图求概率',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '1/4',
              accept: ['0.25'],
              solution: '4 种等可能结果中，（反，反）只有 1 种，概率 = 1/4。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '1/6',
              solution: '总结果 6 × 6 = 36 种，点数相同有 (1,1)、(2,2)、…、(6,6) 共 6 种，概率 = 6/36 = 1/6。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1/3',
              solution: '两次摸球的所有结果为（红，白<sub>1</sub>）、（红，白<sub>2</sub>）、（白<sub>1</sub>，红）、（白<sub>1</sub>，白<sub>2</sub>）、（白<sub>2</sub>，红）、（白<sub>2</sub>，白<sub>1</sub>）共 6 种，两球都是白球有 2 种，概率 = 2/6 = 1/3。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '用列表或树状图求概率',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '点数之和为 8 的概率', answer: '5/36', placeholder: '概率' },
                { label: '点数之和为 7 的概率', answer: '1/6', placeholder: '概率' }
              ],
              solution: '总结果 36 种。和为 8 的有 (2,6)、(3,5)、(4,4)、(5,3)、(6,2) 共 5 种，概率 = 5/36；和为 7 的有 6 种，概率 = 6/36 = 1/6。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '1/3',
              solution: '第一次摸到红球的概率是 2/3；不放回，第二次摸时剩下 2 个球，其中 1 个红球，摸到红球的概率是 1/2。所以两次都摸到红球的概率 = 2/3 × 1/2 = 1/3。（也可用树状图列出 6 种结果，其中有 2 种为两红。）'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '概率的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '停在红色区域的概率', answer: '3/8', placeholder: '概率' },
                {
                  label: '停在黄色区域的概率',
                  answer: '1/4',
                  accept: ['2/8', '0.25'],
                  placeholder: '概率'
                }
              ],
              solution: '红色区域 3 份，概率 = 3/8；黄色区域 2 份，概率 = 2/8 = 1/4。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '0.02',
              accept: ['2%', '1/50'],
              solution: '次品出现的频率 = 8 ÷ 400 = 0.02，用频率估计概率，任取一件是次品的概率约为 0.02（即 2%）。'
            }
          ]
        }
      }
    },
  // [junior-rest-pages-end]
  // [primary-rest-pages-start]
  'primary-plane-shapes':   {
      name: '平面图形的认识 经典/易错/高频卷',
      scope: '四年级上、下册 · 图形与几何',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '直线、射线和线段',
          answer: 'C',
          explain: '直线和射线都可以无限延伸，不能比较长短；线段有两个端点，长度有限，可以度量；过一点可以画无数条直线。所以只有 C 正确。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '角的度量',
          answer: 'B',
          explain: '一副三角尺的角有 30°、45°、60°、90°，把 60° 和 45° 的角拼在一起可以得到 60° + 45° = 105°，其余各角都不能由这些角拼出。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '角的分类',
          answer: 'C',
          explain: '平角是 180°，锐角小于 90°，另一个角等于 180° 减去一个小于 90° 的角，结果大于 90° 且小于 180°，所以是钝角。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '角的度量',
          answer: 'C',
          explain: '钟面一周被平均分成 12 大格，每大格是 360° ÷ 12 = 30°。3 时整时针指向 3、分针指向 12，相差 3 大格，所成的角是 30° × 3 = 90°。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '直线、射线和线段',
          answer: 'A',
          explain: '经过一点可以画无数条直线，经过两点只能画一条直线，两点确定一条直线。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '三角形的特性',
          answer: 'B',
          explain: '三角形具有稳定性，三条边确定后形状就不会改变。自行车车架做成三角形就是利用了这一特性；活动支架、伸缩门、推拉窗利用了平行四边形容易变形的特性。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '三角形的特性',
          answer: 'A',
          explain: '最小的角是 50°，其余两个角都不小于 50°。如果其中有一个角是直角或钝角（≥90°），那么三个角的和至少是 50° + 50° + 90° = 190° > 180°，不可能。所以最大的角也小于 90°，是锐角三角形。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '平行与垂直',
          answer: 'A',
          explain: '在同一平面内，两条直线要么相交，要么互相平行。垂直只是相交中的一种特殊情况，所以位置关系是相交或平行。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '平行四边形和梯形',
          answer: 'A',
          explain: '平行四边形具有不稳定性，容易变形，A 正确；长方形是特殊的平行四边形，B 错误；梯形只有一组对边平行，C 错误；平行四边形每组对边之间都有无数条高，D 错误。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '平行四边形和梯形',
          answer: 'B',
          explain: '平行四边形的对边相等，周长 =（相邻两条边的和）× 2 =（6 + 4）× 2 = 20（厘米）。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '直线、射线和线段',
          blanks: [
            { answer: '2', placeholder: '端点' },
            { answer: '1', placeholder: '端点' },
            { answer: '0', placeholder: '端点' }
          ],
          explain: '线段有两个端点；射线有一个端点，可以向一端无限延伸；直线没有端点，可以向两端无限延伸。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '角的度量',
          blanks: [
            { answer: '180', placeholder: '度数' },
            { answer: '360', placeholder: '度数' },
            { answer: '4', placeholder: '个数' }
          ],
          explain: '平角是 180°，周角是 360°，直角是 90°。360° ÷ 90° = 4，所以 1 周角 = 2 平角 = 4 直角。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '角的分类',
          blanks: [
            { answer: '55', placeholder: '度数' },
            { answer: '60', placeholder: '度数' }
          ],
          explain: '90° − 35° = 55°；180° − 120° = 60°。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '三角形的特性',
          blanks: [
            { answer: '70', placeholder: '度数' },
            { answer: '35', placeholder: '度数' }
          ],
          explain: '三角形内角和是 180°。等腰三角形两个底角相等：（180° − 40°）÷ 2 = 70°；直角三角形两个锐角的和是 90°，另一个锐角是 90° − 55° = 35°。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '平行与垂直',
          blanks: [
            {
              answer: '相等',
              accept: ['一样长', '相同', '同样长'],
              placeholder: '相等/不等'
            },
            {
              answer: '垂直',
              accept: ['垂线段', '垂直线段'],
              placeholder: '哪种'
            }
          ],
          explain: '两条平行线之间的距离处处相等，所以它们之间的垂直线段长度都相等；直线外一点到直线的所有线段中，垂直线段最短，它的长度就是点到直线的距离。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '平行四边形和梯形',
          blanks: [
            { answer: '180', placeholder: '度数' },
            { answer: '平行四边形', placeholder: '图形' }
          ],
          explain: '平行四边形的对边平行，相邻两个角组成一个平角，和是 180°；两个完全一样的梯形把其中一个倒过来拼在一起，可以得到一个平行四边形。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '角的度量',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '105',
              suffix: '°',
              solution: '35° × 3 = 105°。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '120',
              suffix: '°',
              solution: '钟面每大格是 30°，4 时整时针与分针相差 4 大格，30° × 4 = 120°。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '29',
              suffix: '°',
              solution: '直角是 90°，第三个角 = 90° − 28° − 33° = 29°。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '三角形的特性',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '70',
              suffix: '°',
              solution: '三角形内角和是 180°，第三个内角 = 180° − 65° − 45° = 70°。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '80',
              suffix: '°',
              solution: '等腰三角形两个底角相等，顶角 = 180° − 50° × 2 = 80°。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '10',
              suffix: '厘米',
              solution: '三角形三条边的总长是 24 厘米，第三条边 = 24 − 8 − 6 = 10（厘米）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '平行四边形和梯形',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '上、下底的和', answer: '14', suffix: '厘米', placeholder: '长度' },
                { label: '周长', answer: '22', suffix: '厘米', placeholder: '长度' }
              ],
              solution: '上、下底的和：5 + 9 = 14（厘米）；等腰梯形两条腰相等，都是 4 厘米，周长 = 14 + 4 × 2 = 22（厘米）。'
            },
            {
              label: '（2）',
              points: 6,
              fields: [
                { label: '较小的锐角', answer: '30', suffix: '°', placeholder: '度数' },
                { label: '较大的锐角', answer: '60', suffix: '°', placeholder: '度数' }
              ],
              solution: '直角三角形两个锐角的和是 90°。设较小的锐角是 x 度，则较大的锐角是 2x 度，x + 2x = 90，x = 30，2x = 60。所以两个锐角分别是 30° 和 60°。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '平行与垂直',
          items: [
            {
              label: '（1）',
              points: 8,
              answer: '8',
              suffix: '厘米',
              solution: '平行四边形相邻两条边的和是周长的一半：36 ÷ 2 = 18（厘米），另一条边 = 18 − 10 = 8（厘米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '互相平行',
              accept: ['平行', '平行线'],
              solution: '在同一平面内，垂直于同一条直线的两条直线互相平行，所以直线 a 与直线 c 互相平行。'
            }
          ]
        }
      }
    },

  'primary-perimeter-area':   {
      name: '周长与面积 经典/易错/高频卷',
      scope: '三年级上、下册 · 第 7、5 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '周长的意义',
          answer: 'A',
          explain: '封闭图形一周的长度就是它的周长；图形的大小叫做面积，面积用面积单位度量，周长用长度单位度量，两者意义不同，不能比较。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '长方形和正方形的周长',
          answer: 'B',
          explain: '长方形周长 =（长 + 宽）× 2 =（8 + 3）× 2 = 22（厘米）。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '面积和面积单位',
          answer: 'C',
          explain: '教室地面比较大，用平方米作单位比较合适，一间教室的面积大约是 50 平方米。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '面积和面积单位',
          answer: 'B',
          explain: '边长为 1 分米的正方形面积是 1 平方分米；平方分米是面积单位，分米是长度单位。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '长方形和正方形的面积',
          answer: 'B',
          explain: '正方形面积 = 边长 × 边长 = 6 × 6 = 36（平方厘米）。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '面积单位间的进率',
          answer: 'B',
          explain: '1 平方米 = 100 平方分米，8 平方米 = 8 × 100 = 800 平方分米。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '长方形和正方形的周长',
          answer: 'B',
          explain: '铁丝的长就是正方形的周长，正方形周长 = 边长 × 4，边长 = 20 ÷ 4 = 5（厘米）。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '周长与面积的应用',
          answer: 'B',
          explain: '周长相等的长方形，面积不一定相等。例如长 5 厘米、宽 3 厘米的长方形周长是 16 厘米、面积是 15 平方厘米；长 6 厘米、宽 2 厘米的长方形周长也是 16 厘米、面积是 12 平方厘米。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '长方形和正方形的面积',
          answer: 'A',
          explain: '长方形的宽 = 面积 ÷ 长 = 24 ÷ 6 = 4（厘米）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '面积单位间的进率',
          answer: 'C',
          explain: '2 分米 = 20 厘米，20 × 20 = 400（平方厘米）。也可以先算 2 × 2 = 4（平方分米），4 平方分米 = 400 平方厘米。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '周长的意义',
          blanks: [
            {
              answer: '总和',
              accept: ['和', '总长度', '长度和'],
              placeholder: '词语'
            },
            { answer: '4', placeholder: '数字' }
          ],
          explain: '围成三角形的三条边长度的总和就是它的周长；正方形四条边都相等，周长 = 边长 × 4。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '长方形和正方形的周长',
          blanks: [
            { answer: '26', placeholder: '米数' },
            { answer: '28', placeholder: '分米数' }
          ],
          explain: '长方形周长 =（9 + 4）× 2 = 26（米）；正方形周长 = 7 × 4 = 28（分米）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '面积和面积单位',
          blanks: [
            { answer: '平方分米', placeholder: '单位' },
            { answer: '平方米', placeholder: '单位' },
            { answer: '平方厘米', placeholder: '单位' }
          ],
          explain: '常用的面积单位有平方厘米、平方分米、平方米；边长 1 厘米的正方形面积是 1 平方厘米。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '面积单位间的进率',
          blanks: [
            { answer: '500', placeholder: '数' },
            { answer: '3', placeholder: '数' },
            { answer: '10000', placeholder: '数' }
          ],
          explain: '1 平方分米 = 100 平方厘米，1 平方米 = 100 平方分米 = 10000 平方厘米。所以 5 平方分米 = 500 平方厘米，300 平方分米 = 3 平方米，1 平方米 = 10000 平方厘米。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '长方形和正方形的面积',
          blanks: [
            { answer: '9', placeholder: '分米数' },
            { answer: '16', placeholder: '面积' }
          ],
          explain: '长 = 面积 ÷ 宽 = 36 ÷ 4 = 9（分米）；剪成的最大正方形边长等于长方形的宽 4 分米，面积 = 4 × 4 = 16（平方分米）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '周长与面积的应用',
          blanks: [
            { answer: '3', placeholder: '种数' },
            { answer: '14', placeholder: '厘米数' }
          ],
          explain: '12 = 1 × 12 = 2 × 6 = 3 × 4，可以拼成 3 种长方形。周长分别是（1 + 12）× 2 = 26 厘米、（2 + 6）× 2 = 16 厘米、（3 + 4）× 2 = 14 厘米，最短的是 14 厘米。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '长方形和正方形的周长',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '38',
              suffix: '厘米',
              solution: '宽 = 12 − 5 = 7（厘米），周长 =（12 + 7）× 2 = 38（厘米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '9',
              suffix: '分米',
              solution: '正方形周长 = 边长 × 4，边长 = 36 ÷ 4 = 9（分米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '56',
              suffix: '米',
              solution: '篱笆的长就是长方形的周长：（18 + 10）× 2 = 56（米）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '长方形和正方形的面积',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '81',
              suffix: '平方厘米',
              solution: '正方形面积 = 边长 × 边长 = 9 × 9 = 81（平方厘米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '8',
              suffix: '米',
              solution: '长 = 面积 ÷ 宽 = 48 ÷ 6 = 8（米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '120',
              suffix: '平方分米',
              solution: '长方形面积 = 长 × 宽 = 15 × 8 = 120（平方分米）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '周长与面积的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '正方形面积', answer: '36', suffix: '平方厘米', placeholder: '面积' },
                { label: '剩下部分面积', answer: '24', suffix: '平方厘米', placeholder: '面积' }
              ],
              solution: '剪成的最大正方形边长等于长方形的宽 6 厘米，面积 = 6 × 6 = 36（平方厘米）。原长方形面积 = 10 × 6 = 60（平方厘米），剩下部分面积 = 60 − 36 = 24（平方厘米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '36',
              suffix: '平方分米',
              solution: '原来面积 = 8 × 8 = 64（平方分米）；边长增加 2 分米后是 10 分米，面积 = 10 × 10 = 100（平方分米）。面积增加 100 − 64 = 36（平方分米）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '周长与面积的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '面积', answer: '240', suffix: '平方米', placeholder: '面积' },
                { label: '栅栏长', answer: '64', suffix: '米', placeholder: '周长' }
              ],
              solution: '面积 = 长 × 宽 = 20 × 12 = 240（平方米）；栅栏长就是长方形的周长 =（20 + 12）× 2 = 64（米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '6',
              suffix: '厘米',
              solution: '绳子的长 = 正方形周长 = 9 × 4 = 36（厘米）。围成长方形后，长与宽的和 = 36 ÷ 2 = 18（厘米），宽 = 18 − 12 = 6（厘米）。'
            }
          ]
        }
      }
    },

  'primary-cuboid':   {
      name: '长方体和正方体 经典/易错/高频卷',
      scope: '五年级下册 · 第 3 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '长方体和正方体认识',
          answer: 'B',
          explain: '长方体有 6 个面、12 条棱、8 个顶点；正方体同样有 8 个顶点。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '长方体和正方体认识',
          answer: 'A',
          explain: '正方体有 12 条棱，每条棱长度都相等，棱长 = 48 ÷ 12 = 4（厘米）。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '长方体和正方体表面积',
          answer: 'A',
          explain: '正方体有 6 个完全相同的正方形面，每个面的面积是 3 × 3 = 9（平方厘米），表面积 = 9 × 6 = 54（平方厘米）。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '长方体和正方体表面积',
          answer: 'B',
          explain: '长方体表面积 =（长×宽 + 长×高 + 宽×高）× 2 =（5×4 + 5×2 + 4×2）× 2 =（20 + 10 + 8）× 2 = 76（平方分米）。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '体积和体积单位',
          answer: 'A',
          explain: '手指尖很小，体积大约 1 立方厘米；立方分米大约是一个粉笔盒的大小，立方米更大。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '长方体和正方体体积',
          answer: 'B',
          explain: '长方体体积 = 长 × 宽 × 高 = 5 × 4 × 3 = 60（立方厘米）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '长方体和正方体体积',
          answer: 'D',
          explain: '设原来棱长为 a，体积是 a³；棱长扩大到原来的 2 倍后是 2a，体积是 (2a)³ = 8a³，所以体积扩大到原来的 8 倍。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '容积和容积单位',
          answer: 'A',
          explain: '水箱的容积 = 5 × 4 × 3 = 60（立方分米），1 立方分米 = 1 升，所以最多能装水 60 升。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '不规则物体的体积',
          answer: 'B',
          explain: '水面上升部分水的体积就是石头的体积：10 × 8 × 2 = 160（立方厘米）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '长方体和正方体表面积',
          answer: 'B',
          explain: '两个正方体拼在一起，有 2 个面重合，表面积减少 2 个正方形的面积：2 ×（2 × 2）= 8（平方厘米）。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '长方体和正方体认识',
          blanks: [
            { answer: '6', placeholder: '面' },
            { answer: '12', placeholder: '棱' },
            { answer: '8', placeholder: '顶点' },
            { answer: '6', placeholder: '面' }
          ],
          explain: '长方体和正方体都有 6 个面、12 条棱、8 个顶点，正方体的 6 个面是完全相同的正方形。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '长方体和正方体表面积',
          blanks: [
            { answer: '60', placeholder: '分米数' },
            { answer: '150', placeholder: '面积' }
          ],
          explain: '棱长总和 = 5 × 12 = 60（分米）；表面积 = 5 × 5 × 6 = 150（平方分米）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '体积和体积单位',
          blanks: [
            { answer: '立方分米', placeholder: '单位' },
            { answer: '立方米', placeholder: '单位' },
            { answer: '1000', placeholder: '数' }
          ],
          explain: '常用的体积单位有立方厘米、立方分米、立方米，相邻两个体积单位间的进率是 1000，所以 1 立方分米 = 1000 立方厘米。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '容积和容积单位',
          blanks: [
            { answer: '4500', placeholder: '毫升' },
            { answer: '2.4', placeholder: '升' },
            { answer: '2400', placeholder: '毫升' }
          ],
          explain: '1 升 = 1000 毫升，1 立方分米 = 1 升。4.5 升 = 4.5 × 1000 = 4500 毫升；2.4 立方分米 = 2.4 升 = 2400 毫升。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '长方体和正方体体积',
          blanks: [
            { answer: '120', placeholder: '体积' },
            { answer: '4', placeholder: '棱长' }
          ],
          explain: '长方体体积 = 底面积 × 高 = 24 × 5 = 120（立方厘米）；因为 4 × 4 × 4 = 64，所以棱长是 4 分米。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '不规则物体的体积',
          blanks: [
            { answer: '300', placeholder: '底面积' },
            { answer: '600', placeholder: '体积' }
          ],
          explain: '底面积 = 20 × 15 = 300（平方厘米）；水面上升了 12 − 10 = 2（厘米），铁块的体积 = 底面积 × 上升的高度 = 300 × 2 = 600（立方厘米）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '长方体和正方体表面积',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '96',
              suffix: '平方厘米',
              solution: '正方体表面积 = 棱长 × 棱长 × 6 = 4 × 4 × 6 = 96（平方厘米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '148',
              suffix: '平方分米',
              solution: '表面积 =（6×5 + 6×4 + 5×4）× 2 =（30 + 24 + 20）× 2 = 148（平方分米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '3',
              suffix: '厘米',
              solution: '长方体的长、宽、高之和 = 60 ÷ 4 = 15（厘米），高 = 15 − 7 − 5 = 3（厘米）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '长方体和正方体体积',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '160',
              suffix: '立方厘米',
              solution: '长方体体积 = 8 × 5 × 4 = 160（立方厘米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '216',
              suffix: '立方分米',
              solution: '正方体体积 = 6 × 6 × 6 = 216（立方分米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '6',
              suffix: '厘米',
              solution: '高 = 体积 ÷ 底面积 = 240 ÷ 40 = 6（厘米）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '容积和容积单位',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '鱼缸容积', answer: '240', suffix: '升', placeholder: '容积' },
                { label: '水的体积', answer: '160', suffix: '升', placeholder: '体积' }
              ],
              solution: '鱼缸容积 = 8 × 5 × 6 = 240（立方分米）= 240 升；水的体积 = 8 × 5 × 4 = 160（立方分米）= 160 升。'
            },
            {
              label: '（2）',
              points: 6,
              fields: [
                { label: '最多装汽油', answer: '125', suffix: '升', placeholder: '升数' },
                { label: '汽油质量', answer: '100', suffix: '千克', placeholder: '质量' }
              ],
              solution: '油箱容积 = 5 × 5 × 5 = 125（立方分米）= 125 升；汽油质量 = 125 × 0.8 = 100（千克）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '不规则物体的体积',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '容器底面积', answer: '200', suffix: '平方厘米', placeholder: '面积' },
                { label: '石头体积', answer: '600', suffix: '立方厘米', placeholder: '体积' }
              ],
              solution: '底面积 = 20 × 10 = 200（平方厘米）；水面上升部分水的体积等于石头的体积：200 × 3 = 600（立方厘米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '36',
              suffix: '个',
              solution: '长可以锯 12 ÷ 2 = 6（个），宽可以锯 6 ÷ 2 = 3（个），高可以锯 5 ÷ 2 = 2（个）余 1 厘米，所以最多可以锯 6 × 3 × 2 = 36（个）。'
            }
          ]
        }
      }
    },

  'primary-circle':   {
      name: '圆 经典/易错/高频卷',
      scope: '六年级上册 · 第 5 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '圆的认识',
          answer: 'A',
          explain: '在同一个圆里，直径的长度是半径的 2 倍，用字母表示是 d = 2r。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '圆的认识',
          answer: 'D',
          explain: '圆是轴对称图形，任何一条经过圆心的直线都是它的对称轴，所以圆有无数条对称轴。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '圆的周长',
          answer: 'A',
          explain: '圆的周长 C = 2πr = 2 × 3.14 × 3 = 18.84（厘米）。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '圆的面积',
          answer: 'A',
          explain: '圆的面积 S = πr² = 3.14 × 2² = 3.14 × 4 = 12.56（平方分米）。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '圆的认识',
          answer: 'B',
          explain: '圆心决定圆的位置，半径决定圆的大小；半径越长，画出的圆越大。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '圆的周长',
          answer: 'A',
          explain: '由 C = 2πr 得 r = C ÷ π ÷ 2 = 31.4 ÷ 3.14 ÷ 2 = 10 ÷ 2 = 5（厘米）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '圆的面积',
          answer: 'A',
          explain: '先求半径：8 ÷ 2 = 4（厘米），面积 S = 3.14 × 4² = 3.14 × 16 = 50.24（平方厘米）。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '圆环的面积',
          answer: 'A',
          explain: '圆环面积 = π ×（R² − r²）= 3.14 ×（5² − 3²）= 3.14 × 16 = 50.24（平方厘米）。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '扇形',
          answer: 'C',
          explain: '整个圆对应的圆心角是 360°，90° ÷ 360° = 1/4，所以这个扇形的面积是圆面积的 1/4。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '圆的综合应用',
          answer: 'B',
          explain: '半圆的周长 = 圆周长的一半 + 一条直径 = 3.14 × 10 ÷ 2 + 10 = 15.7 + 10 = 25.7（米）。只算 15.7 米是漏加了直径。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '圆的认识',
          blanks: [
            { answer: '8', placeholder: '直径' },
            { answer: '25.12', placeholder: '周长' }
          ],
          explain: '直径 d = 2r = 2 × 4 = 8（厘米）；周长 C = 2πr = 2 × 3.14 × 4 = 25.12（厘米）。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '圆的周长',
          blanks: [
            { answer: '4', placeholder: '直径' },
            { answer: '2', placeholder: '半径' }
          ],
          explain: '直径 d = C ÷ π = 12.56 ÷ 3.14 = 4（分米），半径 r = 4 ÷ 2 = 2（分米）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '圆的面积',
          blanks: [
            { answer: '78.5', placeholder: '面积' },
            { answer: '28.26', placeholder: '面积' }
          ],
          explain: '半径 5 厘米：S = 3.14 × 5² = 78.5（平方厘米）；直径 6 分米，半径 3 分米：S = 3.14 × 3² = 28.26（平方分米）。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '圆环的面积',
          blanks: [
            { answer: '50.24', placeholder: '面积' }
          ],
          explain: '外圆半径 10 ÷ 2 = 5（厘米），内圆半径 6 ÷ 2 = 3（厘米）。圆环面积 = 3.14 ×（5² − 3²）= 3.14 × 16 = 50.24（平方厘米）。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '扇形',
          blanks: [
            { answer: '9.42', placeholder: '面积' }
          ],
          explain: '扇形面积 = πr² × 120/360 = 3.14 × 3² ÷ 3 = 3.14 × 9 ÷ 3 = 9.42（平方厘米）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '圆的综合应用',
          blanks: [
            { answer: '9.42', placeholder: '长' },
            { answer: '28.26', placeholder: '面积' }
          ],
          explain: '拼成的长方形的宽等于圆的半径 3 厘米，长等于圆周长的一半：3.14 × 3 = 9.42（厘米）；圆的面积 = 长 × 宽 = 9.42 × 3 = 28.26（平方厘米）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '圆的周长',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '37.68',
              suffix: '米',
              solution: '绕花坛一圈的长度就是圆的周长：C = 2πr = 2 × 3.14 × 6 = 37.68（米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '3.768',
              suffix: '米',
              solution: 'C = πd = 3.14 × 1.2 = 3.768（米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '6.28',
              suffix: '分米',
              solution: '圆的周长 = 2 × 3.14 × 4 = 25.12（分米），铁丝长 25.12 分米。围成正方形，边长 = 25.12 ÷ 4 = 6.28（分米）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '圆的面积',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '314',
              suffix: '平方米',
              solution: 'S = πr² = 3.14 × 10² = 3.14 × 100 = 314（平方米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '50.24',
              suffix: '平方米',
              solution: '半径 r = 8 ÷ 2 = 4（米），S = 3.14 × 4² = 3.14 × 16 = 50.24（平方米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '28.26',
              suffix: '平方厘米',
              solution: '半径 r = 18.84 ÷ 3.14 ÷ 2 = 6 ÷ 2 = 3（厘米），面积 S = 3.14 × 3² = 28.26（平方厘米）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '圆环的面积',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '喷水池面积', answer: '314', suffix: '平方米', placeholder: '面积' },
                { label: '小路面积', answer: '138.16', suffix: '平方米', placeholder: '面积' }
              ],
              solution: '喷水池半径 20 ÷ 2 = 10（米），面积 = 3.14 × 10² = 314（平方米）。外圆半径 = 10 + 2 = 12（米），外圆面积 = 3.14 × 12² = 3.14 × 144 = 452.16（平方米）。小路面积 = 452.16 − 314 = 138.16（平方米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '37.68',
              suffix: '平方厘米',
              solution: '剩下的面积 = 3.14 ×（4² − 2²）= 3.14 ×（16 − 4）= 3.14 × 12 = 37.68（平方厘米）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '圆的综合应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '半径', answer: '3', suffix: '厘米', placeholder: '半径' },
                { label: '圆的面积', answer: '28.26', suffix: '平方厘米', placeholder: '面积' }
              ],
              solution: '在长方形里剪最大的圆，圆的直径等于长方形的宽 6 厘米，所以半径是 6 ÷ 2 = 3（厘米），面积 = 3.14 × 3² = 28.26（平方厘米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '1',
              suffix: '分米',
              solution: '树干横截面的周长 = 31.4 ÷ 10 = 3.14（分米），直径 = 周长 ÷ π = 3.14 ÷ 3.14 = 1（分米）。'
            }
          ]
        }
      }
    },

  'primary-cylinder-cone':   {
      name: '圆柱与圆锥 经典/易错/高频卷',
      scope: '六年级下册 · 第 3 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '圆柱的认识',
          answer: 'B',
          explain: '圆柱的侧面沿着高展开后是一个长方形，如果底面周长和高相等，展开后就是一个正方形。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '圆柱的认识',
          answer: 'B',
          explain: '圆柱侧面积 = 底面周长 × 高 = 2 × 3.14 × 3 × 5 = 94.2（平方厘米）。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '圆柱的表面积',
          answer: 'B',
          explain: '侧面积 = 3.14 × 4 × 5 = 62.8（平方分米）；两个底面积 = 3.14 ×（4 ÷ 2）² × 2 = 3.14 × 4 × 2 = 25.12（平方分米）；表面积 = 62.8 + 25.12 = 87.92（平方分米）。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '圆柱的体积',
          answer: 'A',
          explain: '圆柱体积 = 底面积 × 高 = 20 × 6 = 120（立方厘米）。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '圆锥的认识',
          answer: 'C',
          explain: '从圆锥的顶点到底面圆心的距离是圆锥的高；圆锥只有一条高。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '圆锥的体积',
          answer: 'C',
          explain: '圆锥体积 = 1/3 × 底面积 × 高 = 1/3 × 18 × 5 = 30（立方分米）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '圆柱的体积',
          answer: 'A',
          explain: '底面积 = 3.14 × 2² = 12.56（平方分米），体积 = 12.56 × 4 = 50.24（立方分米）。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '圆锥的体积',
          answer: 'D',
          explain: '等底等高时，圆锥的体积是圆柱的 1/3，24 × 1/3 = 8（立方厘米）。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '圆柱的表面积',
          answer: 'B',
          explain: '侧面展开是正方形，说明圆柱的底面周长等于正方形的边长 12.56 厘米，直径 = 12.56 ÷ 3.14 = 4（厘米）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '圆柱与圆锥综合',
          answer: 'C',
          explain: '削成的最大圆锥与圆柱等底等高，圆锥体积是圆柱的 1/3，削去部分是圆柱的 2/3，是圆锥体积的 2 倍。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '圆柱的认识',
          blanks: [
            { answer: '2', placeholder: '个数' },
            {
              answer: '圆',
              accept: ['圆形', '圆面'],
              placeholder: '形状'
            },
            {
              answer: '无数',
              accept: ['无数条'],
              placeholder: '高'
            }
          ],
          explain: '圆柱有上、下两个完全相同的圆形底面；两个底面之间的距离叫做圆柱的高，圆柱有无数条高，长度都相等。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '圆柱的表面积',
          blanks: [
            { answer: '62.8', placeholder: '侧面积' },
            { answer: '87.92', placeholder: '表面积' }
          ],
          explain: '侧面积 = 2 × 3.14 × 2 × 5 = 62.8（平方厘米）；两个底面积 = 3.14 × 2² × 2 = 25.12（平方厘米）；表面积 = 62.8 + 25.12 = 87.92（平方厘米）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '圆柱的体积',
          blanks: [
            { answer: '60', placeholder: '体积' },
            { answer: '113.04', placeholder: '体积' }
          ],
          explain: '12 × 5 = 60（立方分米）；3.14 × 3² × 4 = 3.14 × 9 × 4 = 113.04（立方厘米）。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '圆锥的认识',
          blanks: [
            { answer: '1', placeholder: '个数' },
            { answer: '扇形', placeholder: '图形' },
            { answer: '1', placeholder: '条数' }
          ],
          explain: '圆锥有一个圆形底面，侧面展开后是一个扇形；从圆锥的顶点到底面圆心的距离是圆锥的高，圆锥只有 1 条高。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '圆锥的体积',
          blanks: [
            { answer: '37.68', placeholder: '体积' },
            { answer: '12', placeholder: '高' }
          ],
          explain: '底面积 = 3.14 × 3² = 28.26（平方厘米），体积 = 1/3 × 28.26 × 4 = 37.68（立方厘米）；由 V = 1/3 Sh 得 h = 3V ÷ S = 24 × 3 ÷ 6 = 12（分米）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '圆柱与圆锥综合',
          blanks: [
            { answer: '36', placeholder: '圆柱' },
            { answer: '12', placeholder: '圆锥' },
            { answer: '36', placeholder: '圆柱' }
          ],
          explain: '等底等高时，圆柱体积是圆锥体积的 3 倍，体积和是圆锥的 4 倍。48 ÷ 4 = 12（立方分米）是圆锥体积，12 × 3 = 36（立方分米）是圆柱体积；圆锥是 12 立方分米时，圆柱是 12 × 3 = 36（立方分米）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '圆柱的表面积',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '188.4',
              suffix: '平方厘米',
              solution: '侧面积 = 底面周长 × 高 = 3.14 × 6 × 10 = 188.4（平方厘米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '62.8',
              suffix: '平方分米',
              solution: '侧面积 = 2 × 3.14 × 2 × 3 = 37.68（平方分米），两个底面积 = 3.14 × 2² × 2 = 25.12（平方分米），表面积 = 37.68 + 25.12 = 62.8（平方分米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '150.72',
              suffix: '平方分米',
              solution: '侧面积 = 2 × 3.14 × 3 × 5 = 94.2（平方分米），两个底面积 = 3.14 × 3² × 2 = 56.52（平方分米），所需铁皮 = 94.2 + 56.52 = 150.72（平方分米）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '圆柱的体积',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '120',
              suffix: '立方厘米',
              solution: '圆柱体积 = 底面积 × 高 = 15 × 8 = 120（立方厘米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '62.8',
              suffix: '立方分米',
              solution: '底面积 = 3.14 × 2² = 12.56（平方分米），体积 = 12.56 × 5 = 62.8（立方分米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '62.8',
              suffix: '升',
              solution: '半径 = 4 ÷ 2 = 2（分米），容积 = 3.14 × 2² × 5 = 62.8（立方分米）= 62.8 升。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '圆锥的体积',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '沙堆体积', answer: '18.84', suffix: '立方米', placeholder: '体积' },
                { label: '沙子质量', answer: '28.26', suffix: '吨', placeholder: '质量' }
              ],
              solution: '底面半径 = 6 ÷ 2 = 3（米），底面积 = 3.14 × 3² = 28.26（平方米）。沙堆体积 = 1/3 × 28.26 × 2 = 18.84（立方米）；沙子质量 = 18.84 × 1.5 = 28.26（吨）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '56.52',
              suffix: '立方分米',
              solution: '削成的最大圆锥与圆柱等底等高，体积是圆柱的 1/3：1/3 × 3.14 × 3² × 6 = 3.14 × 9 × 2 = 56.52（立方分米）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '圆柱与圆锥综合',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '水的体积', answer: '62.8', suffix: '立方分米', placeholder: '体积' },
                { label: '圆锥的高', answer: '18.84', suffix: '分米', placeholder: '高' }
              ],
              solution: '水的体积 = 圆柱的容积 = 3.14 × 2² × 5 = 62.8（立方分米）。倒入圆锥形容器正好装满，由 V = 1/3 Sh 得 h = 3V ÷ S = 62.8 × 3 ÷ 10 = 18.84（分米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '12',
              suffix: '立方分米',
              solution: '等底等高时，圆柱体积是圆锥的 3 倍，圆柱比圆锥多 2 份，2 份是 24 立方分米，1 份是 24 ÷ 2 = 12（立方分米），即圆锥的体积是 12 立方分米。'
            }
          ]
        }
      }
    },

  'primary-transform':   {
      name: '轴对称、平移与旋转 经典/易错/高频卷',
      scope: '四年级下册 · 第 7 单元；五年级下册 · 第 5 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '轴对称图形',
          answer: 'C',
          explain: '长方形、正方形、等腰三角形都能找到对称轴；一般的平行四边形无论怎样对折，两边都不能完全重合，不是轴对称图形。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '轴对称图形',
          answer: 'D',
          explain: '正方形有 4 条对称轴，长方形有 2 条，等边三角形有 3 条，圆有无数条对称轴，所以对称轴最多的是圆。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '轴对称的性质',
          answer: 'A',
          explain: '轴对称图形的对应点到对称轴的距离相等，对应点的连线与对称轴垂直。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '平移',
          answer: 'C',
          explain: '两次平移方向相同，把两次平移的格数相加：5 + 3 = 8（格）。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '平移',
          answer: 'B',
          explain: '平移只改变图形的位置，不改变图形的形状、大小和方向，所以 B 正确。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '旋转',
          answer: 'C',
          explain: '钟面上每 1 大格对应 30°，从 3 时到 6 时经过了 3 大格，时针顺时针旋转了 30° × 3 = 90°。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '旋转',
          answer: 'B',
          explain: '两次旋转方向相同，旋转角度相加：90° + 90° = 180°。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '轴对称的性质',
          answer: 'A',
          explain: '一个图形沿一条直线对折，直线两旁的部分能够完全重合，这条直线叫做这个图形的对称轴。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '图形的运动综合',
          answer: 'A',
          explain: '平移只改变位置，不改变图形的形状和大小，长方形的面积还是 8 × 3 = 24（平方厘米）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '利用运动求面积',
          answer: 'B',
          explain: '从长方形一个角上剪去小正方形，凹进去的两条边通过平移正好补上原来角上的两条边，剩下图形的周长与原来长方形的周长相等：（10 + 6）× 2 = 32（厘米）。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '轴对称图形',
          blanks: [
            { answer: '2', placeholder: '条数' },
            { answer: '3', placeholder: '条数' },
            {
              answer: '无数',
              accept: ['无数条'],
              placeholder: '条数'
            }
          ],
          explain: '长方形有 2 条对称轴，等边三角形有 3 条对称轴，圆有无数条对称轴。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '轴对称的性质',
          blanks: [
            {
              answer: '相等',
              accept: ['一样长', '相同', '一样'],
              placeholder: '关系'
            },
            {
              answer: '重合',
              accept: ['重叠'],
              placeholder: '关系'
            }
          ],
          explain: '轴对称图形的对应点到对称轴的距离相等，沿对称轴对折后，两侧的图形能够完全重合。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '平移',
          blanks: [
            {
              answer: '不变',
              accept: ['没有变化', '不改变', '没变'],
              placeholder: '改变/不变'
            },
            { answer: '位置', placeholder: '什么' }
          ],
          explain: '平移只改变图形的位置，不改变图形的形状和大小。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '旋转',
          blanks: [
            { answer: '90', placeholder: '度数' },
            { answer: '150', placeholder: '度数' }
          ],
          explain: '钟面上每 1 大格是 30°。12 到 3 经过 3 大格，30° × 3 = 90°；3 到 8 经过 5 大格，30° × 5 = 150°。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '利用运动求面积',
          blanks: [
            { answer: '51', placeholder: '面积' },
            { answer: '34', placeholder: '周长' }
          ],
          explain: '面积 = 12 × 5 − 3 × 3 = 60 − 9 = 51（平方厘米）；从角上剪去正方形，通过平移可知周长不变，仍是（12 + 5）× 2 = 34（厘米）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '图形的运动综合',
          blanks: [
            { answer: '8', placeholder: '格数' },
            { answer: '2', placeholder: '格数' }
          ],
          explain: '同向平移格数相加：3 + 5 = 8（格）；方向相反的两次平移，格数相减：4 − 2 = 2（格），相当于向右平移 2 格。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '旋转',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '120',
              suffix: '°',
              solution: '从 12 到 4 经过了 4 大格，每大格 30°，30° × 4 = 120°。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '120',
              suffix: '°',
              solution: '分针走 20 分钟，经过了 20 ÷ 5 = 4 大格，30° × 4 = 120°。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '60',
              suffix: '°',
              solution: '从 8 到 10 经过了 2 大格，30° × 2 = 60°。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '利用运动求面积',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '32',
              suffix: '平方厘米',
              solution: '剩下图形的面积 = 6 × 6 − 2 × 2 = 36 − 4 = 32（平方厘米）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '36',
              suffix: '平方厘米',
              solution: '剩下图形的面积 = 9 × 5 − 3 × 3 = 45 − 9 = 36（平方厘米）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '32',
              suffix: '厘米',
              solution: '从长方形一个角上剪去正方形，凹进去的边通过平移可以补成原长方形，周长不变：（10 + 6）× 2 = 32（厘米）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '利用运动求面积',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '剩下面积', answer: '104', suffix: '平方厘米', placeholder: '面积' },
                { label: '剩下周长', answer: '46', suffix: '厘米', placeholder: '周长' }
              ],
              solution: '面积 = 15 × 8 − 4 × 4 = 120 − 16 = 104（平方厘米）；从角上剪去正方形，周长不变，仍是（15 + 8）× 2 = 46（厘米）。'
            },
            {
              label: '（2）',
              points: 6,
              fields: [
                { label: '剩下面积', answer: '88', suffix: '平方厘米', placeholder: '面积' },
                { label: '剩下周长', answer: '40', suffix: '厘米', placeholder: '周长' }
              ],
              solution: '面积 = 10 × 10 − 4 × 3 = 100 − 12 = 88（平方厘米）；从角上剪去长方形，周长不变，仍是 10 × 4 = 40（厘米）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '图形的运动综合',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '相当于旋转', answer: '270', suffix: '°', placeholder: '度数' },
                {
                  label: '大小和形状',
                  answer: '不变',
                  accept: ['没有改变', '不改变', '没变'],
                  placeholder: '改变/不变'
                }
              ],
              solution: '两次旋转方向相同，旋转角度相加：90° + 180° = 270°。旋转只改变图形的位置和方向，不改变图形的大小和形状。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '90',
              suffix: '°',
              solution: '从 7 时到 10 时经过了 3 大格，每大格 30°，时针顺时针旋转了 30° × 3 = 90°。'
            }
          ]
        }
      }
    },

  'primary-direction':   {
      name: '方向与位置 经典/易错/高频卷',
      scope: '六年级上册 · 第 2 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '用数对确定位置',
          answer: 'B',
          explain: '用数对表示位置时，前一个数表示列，后一个数表示行，第 5 列第 2 行用数对表示是 (5, 2)。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '用数对确定位置',
          answer: 'A',
          explain: '向右平移，列数增加、行数不变：4 + 2 = 6，行数仍是 3，所以用数对表示是 (6, 3)。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '方向的认识',
          answer: 'B',
          explain: '北偏东 30° 与正北方向夹角是 30°，与正东方向夹角是 90° − 30° = 60°，所以也可以说成东偏北 60°。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '位置关系的相对性',
          answer: 'B',
          explain: '两地的相对位置方向相反、角度和距离不变。北偏东 40° 的相反方向是南偏西 40°，距离仍是 500 米。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '描述路线图',
          answer: 'A',
          explain: '描述路线时，每到一个位置都要以该位置为观测点，说清行走的方向和距离，这样才能准确描述路线。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '方向和距离确定位置',
          answer: 'B',
          explain: '东偏北 30° 与正东方向夹角 30°，与正北方向夹角 90° − 30° = 60°，即北偏东 60°，方向和距离都不变。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '位置关系的相对性',
          answer: 'A',
          explain: '两地的相对位置方向相反、角度和距离不变。东偏南 35° 的相反方向是西偏北 35°，距离仍是 600 米。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '用数对确定位置',
          answer: 'A',
          explain: '数对的第一个数表示列，两个数对的第一个数都是 6，说明在同一列；第二个数不同，说明不在同一行。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '位置关系的相对性',
          answer: 'A',
          explain: '返回时方向与去时相反：东偏北 30° 的相反方向是西偏南 30°，距离不变。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '方向与距离的应用',
          answer: 'B',
          explain: '北偏东 35° 与正北方向成 35°；南偏东 55° 与正南方向成 55°，与正东方向成 90° − 55° = 35°。两条连线都在正东方向的上、下两侧，夹角 = 180° − 35° − 55° = 90°。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '用数对确定位置',
          blanks: [
            { answer: '4', placeholder: '列' },
            { answer: '6', placeholder: '行' }
          ],
          explain: '用数对表示位置时，先写列数，再写行数，所以 (4, 6) 表示第 4 列第 6 行。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '方向的认识',
          blanks: [
            { answer: '50', placeholder: '度数' },
            { answer: '65', placeholder: '度数' }
          ],
          explain: '同一方向用两个角描述时，两个角的和是 90°：90° − 40° = 50°，90° − 25° = 65°。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '位置关系的相对性',
          blanks: [
            {
              answer: '北偏西30°',
              accept: ['北偏西30', '北偏西30度'],
              placeholder: '方向'
            }
          ],
          explain: '两地相对位置方向相反、角度和距离不变。南偏东 30° 的相反方向是北偏西 30°，距离仍是 400 米。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '用数对确定位置',
          blanks: [
            { answer: '3', placeholder: '列' },
            { answer: '6', placeholder: '行' }
          ],
          explain: '正后面的同学与小明在同一列，列数仍是 3；行数比 5 多 1，是 6，所以用数对表示是 (3, 6)。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '描述路线图',
          blanks: [
            { answer: '方向', placeholder: '词语' },
            { answer: '距离', placeholder: '词语' }
          ],
          explain: '描述路线时要先说清从哪儿出发，再以每个位置为观测点，说清行走的方向和距离。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '方向与距离的应用',
          blanks: [
            {
              answer: '正东',
              accept: ['东', '东方', '正东方'],
              placeholder: '方向'
            },
            { answer: '18', placeholder: '千米数' }
          ],
          explain: '甲、乙连线与正东方向成 35°，丙、乙连线与正西方向成 35°，且甲、丙到乙的距离相等，所以甲、丙在同一水平线上，甲在丙的正东方向，距离 = 9 + 9 = 18（千米）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '方向和距离确定位置',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '65',
              suffix: '°',
              solution: '同一方向用两个角描述，两角之和是 90°：90° − 25° = 65°。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '50',
              suffix: '°',
              solution: '90° − 40° = 50°，南偏西 40° 也就是西偏南 50°。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '30',
              suffix: '°',
              solution: '90° − 60° = 30°，北偏东 60° 也就是东偏北 30°。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '用数对确定位置',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '5',
              solution: '向右平移，列数增加、行数不变：2 + 3 = 5，列数是 5。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '7',
              solution: '向上平移，行数增加、列数不变：3 + 4 = 7，行数是 7。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '3',
              solution: '向左平移，列数减少、行数不变：5 − 2 = 3，列数是 3。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '位置关系的相对性',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '方向',
                  answer: '北偏东35°',
                  accept: ['北偏东35', '东偏北55°', '东偏北55'],
                  placeholder: '方向'
                },
                { label: '距离', answer: '1600', suffix: '米', placeholder: '距离' }
              ],
              solution: '小明家和小芳家的方向北偏东 35° 与南偏西 35° 正好相反，两地在同一条直线上，分居学校两侧。小明家在小芳家的北偏东 35° 方向，距离 = 800 + 800 = 1600（米）。'
            },
            {
              label: '（2）',
              points: 6,
              fields: [
                {
                  label: '方向',
                  answer: '西偏北40°',
                  accept: ['西偏北40', '北偏西50°', '北偏西50'],
                  placeholder: '方向'
                },
                { label: '距离', answer: '12', suffix: '千米', placeholder: '距离' }
              ],
              solution: '两地的相对位置方向相反、角度和距离不变。东偏南 40° 的相反方向是西偏北 40°，距离仍是 12 千米。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '描述路线图',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '返回超市方向',
                  answer: '西偏北45°',
                  accept: ['西偏北45', '北偏西45°', '北偏西45'],
                  placeholder: '方向'
                },
                { label: '一共走了', answer: '800', suffix: '米', placeholder: '路程' }
              ],
              solution: '返回时与来时方向相反：去时从超市到少年宫是东偏南 45°，返回时从少年宫到超市是西偏北 45°。从家到少年宫一共走 500 + 300 = 800（米）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '10',
              suffix: '分',
              solution: '学校到公园的路程是 600 米，速度是每分 60 米，时间 = 路程 ÷ 速度 = 600 ÷ 60 = 10（分）。'
            }
          ]
        }
      }
    },

  'primary-data-collect':   {
      name: '数据的收集与整理 经典/易错/高频卷',
      scope: '三年级下册 · 第 3 单元；四年级上册 · 第 7 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '数据的收集方法',
          answer: 'B',
          explain: '了解同学们喜欢的运动项目，需要询问每个同学并记录，用调查记录的方法最合适；测量、计算不能得到大家的喜好。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '数据的整理与分类',
          answer: 'C',
          explain: '“正”字有 5 笔，每记录 1 个数据写一笔，一个完整的“正”字正好 5 笔，表示 5 票，数起来又方便又清楚。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '数据的整理与分类',
          answer: 'A',
          explain: '整理数据时，常常按照一定的标准把数据分组，叫做数据分类，分类后再分别统计每类的数量。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '单式统计表',
          answer: 'B',
          explain: '求全班人数用加法：22 + 20 = 42（人）。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '复式统计表',
          answer: 'B',
          explain: '复式统计表把两组或多组数据合并在一个表中，便于对比、比较各组数据的大小和变化。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '条形统计图',
          answer: 'C',
          explain: '1 格表示 5 人，4 格表示 5 × 4 = 20（人）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '条形统计图',
          answer: 'B',
          explain: '美术组有 12 人，1 格表示 2 人，12 ÷ 2 = 6（格）。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '复式统计表',
          answer: 'C',
          explain: '把四个数据相加：45 + 42 + 48 + 44 = 179（人）。也可以先算三年级 45 + 42 = 87（人），四年级 48 + 44 = 92（人），再算 87 + 92 = 179（人）。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '统计数据的分析',
          answer: 'A',
          explain: '求一个数比另一个数多多少用减法：18 − 12 = 6（人）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '统计数据的分析',
          answer: 'A',
          explain: '在这组数据中，6 出现了 2 次，5、7、8、10 各出现 1 次，出现次数最多的是 6。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '数据的收集方法',
          blanks: [
            {
              answer: '调查',
              accept: ['问卷调查', '调查访问', '询问', '访问'],
              placeholder: '收集方法'
            },
            { answer: '正', placeholder: '汉字' }
          ],
          explain: '了解同学们的喜好可以采用调查的方法，逐个询问记录；记录时用画“正”字的方法，5 笔表示 5 个数据，方便又不容易出错。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '数据的整理与分类',
          blanks: [
            { answer: '5', placeholder: '笔画' },
            { answer: '5', placeholder: '个数' }
          ],
          explain: '“正”字共 5 笔，每记录 1 个数据写一笔，一个完整的“正”字表示 5 个数据。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '复式统计表',
          blanks: [
            { answer: '92', placeholder: '总人数' },
            { answer: '46', placeholder: '男生' }
          ],
          explain: '两个班总人数 = 24 + 21 + 22 + 25 = 92（人）；男生人数 = 24 + 22 = 46（人）。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '条形统计图',
          blanks: [
            { answer: '6', placeholder: '格数' },
            { answer: '20', placeholder: '本数' }
          ],
          explain: '故事书 24 本，24 ÷ 4 = 6（格）；科技书画 5 格，5 × 4 = 20（本）。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '复式统计表',
          blanks: [
            { answer: '15', placeholder: '男生' },
            { answer: '17', placeholder: '女生' },
            { answer: '2', placeholder: '相差' }
          ],
          explain: '男生：5 + 6 + 4 = 15（人）；女生：4 + 5 + 8 = 17（人）；女生比男生多：17 − 15 = 2（人）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '统计数据的分析',
          blanks: [
            { answer: '3', placeholder: '人数' },
            { answer: '50', placeholder: '总人数' },
            { answer: '4', placeholder: '格数' }
          ],
          explain: '18 − 15 = 3（人）；18 + 12 + 15 + 5 = 50（人）；12 ÷ 3 = 4（格）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '数据的整理与分类',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '42',
              suffix: '人',
              solution: '男生人数 + 女生人数 = 全班人数：23 + 19 = 42（人）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '53',
              suffix: '人',
              solution: '两个班订阅的人数相加：25 + 28 = 53（人）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '11',
              suffix: '人',
              solution: '喜欢香蕉的人数 = 喜欢苹果的人数 − 5 = 16 − 5 = 11（人）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '条形统计图',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '14',
              suffix: '人',
              solution: '1 格表示 2 人，7 格表示 2 × 7 = 14（人）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '7',
              suffix: '格',
              solution: '35 ÷ 5 = 7（格）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '4',
              suffix: '格',
              solution: '读 2 本的有 8 人，8 ÷ 2 = 4（格）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '统计数据的分析',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '共销售', answer: '120', suffix: '千克', placeholder: '质量' },
                { label: '苹果比葡萄多', answer: '25', suffix: '千克', placeholder: '质量' }
              ],
              solution: '共销售：45 + 30 + 25 + 20 = 120（千克）；苹果比葡萄多：45 − 20 = 25（千克）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '6',
              suffix: '人',
              solution: '喜欢其他项目的人数 = 全班人数 − 已知三项的人数 = 50 − 18 − 16 − 10 = 6（人）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '复式统计表',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '共有学生', answer: '48', suffix: '人', placeholder: '人数' },
                { label: '近视共有', answer: '9', suffix: '人', placeholder: '人数' }
              ],
              solution: '全班人数 = 25 + 23 = 48（人）；近视人数 = 5 + 4 = 9（人）。'
            },
            {
              label: '（2）',
              points: 6,
              fields: [
                { label: '书法组共', answer: '38', suffix: '人', placeholder: '人数' },
                { label: '绘画组多', answer: '9', suffix: '人', placeholder: '人数' }
              ],
              solution: '书法组共有 18 + 20 = 38（人）；绘画组共有 22 + 25 = 47（人），绘画组的比书法组的多 47 − 38 = 9（人）。'
            }
          ]
        }
      }
    },

  'primary-average-chart':   {
      name: '平均数与统计图 经典/易错/高频卷',
      scope: '四年级下册 · 第 7 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '平均数的意义',
          answer: 'A',
          explain: '平均数是一组数据的总数量除以总份数得到的，能反映这组数据的总体水平，它比最大的数小、比最小的数大。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '求平均数的方法',
          answer: 'B',
          explain: '先求总和：4 + 7 + 5 + 8 = 24，再除以数据的个数 4：24 ÷ 4 = 6。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '求平均数的方法',
          answer: 'B',
          explain: '总分 = 92 + 95 + 88 + 97 = 372（分），平均分 = 372 ÷ 4 = 93（分）。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '平均数与总数',
          answer: 'B',
          explain: '总数 = 平均数 × 份数 = 12 × 5 = 60。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '复式条形统计图',
          answer: 'A',
          explain: '复式条形统计图用两种或多种不同颜色（或条纹）的直条表示两组或多组数据，便于直观地比较各组数据的大小。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '平均数与总数',
          answer: 'B',
          explain: '前 3 次共跳 120 × 3 = 360（下），4 次共跳 360 + 132 = 492（下），平均每次 492 ÷ 4 = 123（下）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '平均数的意义',
          answer: 'B',
          explain: '平均水深 120 厘米只表示池塘水深的总体水平，并不代表处处都是 120 厘米，有的地方可能比 140 厘米还深，所以可能有危险。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '求平均数的方法',
          answer: 'B',
          explain: '第一小组总身高 138 × 4 = 552（厘米），第二小组总身高 143 × 6 = 858（厘米），两组总身高 552 + 858 = 1410（厘米），总人数 4 + 6 = 10（人），平均身高 1410 ÷ 10 = 141（厘米）。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '统计图的数据分析',
          answer: 'B',
          explain: '男生比女生多 4 − 3 = 1（格），1 格表示 5 人，所以多 5 人。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '平均数的应用',
          answer: 'B',
          explain: '总路程 = 60 × 2 + 70 × 3 = 120 + 210 = 330（千米），总时间 = 2 + 3 = 5（小时），平均速度 = 330 ÷ 5 = 66（千米/时）。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '平均数的意义',
          blanks: [
            { answer: '小', placeholder: '大/小' },
            { answer: '大', placeholder: '大/小' }
          ],
          explain: '平均数把多的移给少的，使数据变得一样多，所以平均数一定在最小的数和最大的数之间，比最大的数小，比最小的数大。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '求平均数的方法',
          blanks: [
            { answer: '6', placeholder: '平均数' },
            { answer: '7', placeholder: '平均数' }
          ],
          explain: '5 + 8 + 7 + 6 + 4 = 30，30 ÷ 5 = 6；再加上 12 后总和是 30 + 12 = 42，42 ÷ 6 = 7。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '平均数与总数',
          blanks: [
            { answer: '90', placeholder: '分数' },
            { answer: '94', placeholder: '分数' }
          ],
          explain: '3 次总分 = 90 × 3 = 270（分），第三次 = 270 − 88 − 92 = 90（分）；4 次平均 91 分，总分应达到 91 × 4 = 364（分），第 4 次 = 364 − 270 = 94（分）。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '求平均数的方法',
          blanks: [
            { answer: '9', placeholder: '本数' },
            { answer: '8.5', placeholder: '本数' }
          ],
          explain: '第一小组平均每人 45 ÷ 5 = 9（本）；第二小组共捐 8 × 5 = 40（本），两组合计 45 + 40 = 85（本），共 5 + 5 = 10（人），平均每人 85 ÷ 10 = 8.5（本）。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '复式条形统计图',
          blanks: [
            { answer: '12', placeholder: '格数' },
            { answer: '10', placeholder: '格数' }
          ],
          explain: '四（2）班男生 24 人，24 ÷ 2 = 12（格）；四（1）班女生 20 人，20 ÷ 2 = 10（格）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '平均数的应用',
          blanks: [
            { answer: '92', placeholder: '分数' },
            { answer: '97', placeholder: '分数' }
          ],
          explain: '4 门总分 = 92 × 4 = 368（分），科学 = 368 − 90 − 95 − 91 = 92（分）；5 门平均 93 分，总分 = 93 × 5 = 465（分），第 5 门 = 465 − 368 = 97（分）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '求平均数的方法',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '8',
              solution: '（6 + 9 + 10 + 7）÷ 4 = 32 ÷ 4 = 8。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '12',
              suffix: '页',
              solution: '60 ÷ 5 = 12（页）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '80',
              suffix: '千米',
              solution: '240 ÷ 3 = 80（千米）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '平均数与总数',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '90',
              solution: '总和 = 平均数 × 个数 = 15 × 6 = 90。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '152',
              suffix: '千克',
              solution: '总重量 = 38 × 4 = 152（千克）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '86',
              suffix: '分',
              solution: '3 次总分 = 88 × 3 = 264（分），第 3 次得分 = 264 − 178 = 86（分）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '平均数的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '第 3 天卖出', answer: '42', suffix: '千克', placeholder: '质量' },
                { label: '平均每天卖出', answer: '40', suffix: '千克', placeholder: '质量' }
              ],
              solution: '第 3 天卖出 = 120 − 38 − 40 = 42（千克）；平均每天卖出 = 120 ÷ 3 = 40（千克）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '89',
              suffix: '分',
              solution: '第一小组总分 = 86 × 4 = 344（分），第二小组总分 = 91 × 6 = 546（分），两组总分 = 344 + 546 = 890（分），总人数 = 4 + 6 = 10（人），合并后的平均分 = 890 ÷ 10 = 89（分）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '统计图的数据分析',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '参加调查共', answer: '36', suffix: '人', placeholder: '人数' },
                { label: '跳绳要画', answer: '6', suffix: '格', placeholder: '格数' }
              ],
              solution: '参加调查的总人数 = 12 + 8 + 10 + 6 = 36（人）；喜欢跳绳的有 12 人，12 ÷ 2 = 6（格）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '139',
              suffix: '厘米',
              solution: '男生总身高 = 140 × 25 = 3500（厘米），女生总身高 = 138 × 25 = 3450（厘米），全班总身高 = 3500 + 3450 = 6950（厘米），全班总人数 = 25 + 25 = 50（人），平均身高 = 6950 ÷ 50 = 139（厘米）。'
            }
          ]
        }
      }
    },

  'primary-possibility':   {
      name: '可能性 经典/易错/高频卷',
      scope: '五年级上册 · 第 4 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '用一定可能描述',
          answer: 'A',
          explain: '太阳每天从东方升起，这是确定会发生的事件，用“一定”来描述。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '用一定可能描述',
          answer: 'B',
          explain: '袋子里有白球，所以有可能摸到白球；但白球只有 1 个、红球有 5 个，摸到白球的可能性较小，用“可能”描述。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '事件发生的可能性',
          answer: 'C',
          explain: '太阳东升西落是规律，太阳从西边升起是不可能事件；明天下雨、抛硬币正面朝上、掷出 6 点都是可能事件。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '可能性的大小',
          answer: 'A',
          explain: '红球 3 个最多，黄球 2 个其次，绿球 1 个最少，数量越多摸到的可能性越大，所以摸到红球的可能性最大。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '可能性的大小',
          answer: 'C',
          explain: '均匀硬币只有正、反两面，两面出现的条件相同，所以正面朝上和反面朝上的可能性相等，都是 1/2。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '根据可能性推理',
          answer: 'C',
          explain: '摸到红球的可能性比黄球大，说明红球比黄球多；两种颜色都有，红球个数要大于 10 ÷ 2 = 5，所以可能有 6 个。10 个全是红球就没有黄球，不符合题意。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '根据可能性推理',
          answer: 'B',
          explain: 'A 中黄球最多，不符合；B 中红球 5 个最多、黄球 1 个最少，符合；C 中黄球最多、红球最少，不符合；D 中三种球一样多，可能性相等，不符合。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '游戏规则的公平性',
          answer: 'A',
          explain: '红球和白球都是 4 个，数量相等，摸到红球和白球的可能性相等，双方赢的可能性相等，所以游戏公平。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '游戏规则的公平性',
          answer: 'B',
          explain: '点数大于 3 有 4、5、6 三种情况；点数小于 3 有 1、2 两种情况；点数是 3 重掷。甲赢的情况比乙多，所以甲赢的可能性大，游戏不公平。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '可能性的综合应用',
          answer: 'A',
          explain: '红色区域有 4 份，总份数是 8 份，停在红色区域的可能性 = 4 ÷ 8 = 1/2。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '事件发生的可能性',
          blanks: [
            { answer: '一定', placeholder: '词语' },
            { answer: '不可能', placeholder: '词语' }
          ],
          explain: '确定发生的事件用“一定”描述，确定不发生的事件用“不可能”描述，可能发生也可能不发生的事件用“可能”描述。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '可能性的大小',
          blanks: [
            { answer: '大', placeholder: '大/小' },
            { answer: '小', placeholder: '大/小' }
          ],
          explain: '红球有 6 个，白球有 2 个，红球数量多，所以摸到红球的可能性大，摸到白球的可能性小。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '可能性的大小',
          blanks: [
            {
              answer: '1/2',
              accept: ['一半', '0.5', '50%'],
              placeholder: '分数'
            },
            {
              answer: '1/2',
              accept: ['一半', '0.5', '50%'],
              placeholder: '分数'
            }
          ],
          explain: '硬币有正、反两面，两面出现的可能性相等，正面朝上和反面朝上的可能性都是 1 ÷ 2 = 1/2。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '游戏规则的公平性',
          blanks: [
            {
              answer: '相等',
              accept: ['一样', '相同', '一样大'],
              placeholder: '关系'
            },
            {
              answer: '公平',
              accept: ['公平的'],
              placeholder: '是否公平'
            }
          ],
          explain: '红球和白球都是 5 个，摸到两种球的可能性相等，双方赢的可能性相等，所以游戏规则是公平的。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '用一定可能描述',
          blanks: [
            { answer: '一定', placeholder: '一定/可能/不可能' },
            { answer: '不可能', placeholder: '一定/可能/不可能' }
          ],
          explain: '盒子里全是白球，摸出的一定是白球；盒子里没有红球，摸出红球是不可能的。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '根据可能性推理',
          blanks: [
            { answer: '5', placeholder: '个数' },
            { answer: '6', placeholder: '个数' }
          ],
          explain: '摸到红球的可能性比白球大，说明红球比白球多。8 个球平均分是 4 个，红球要超过 4 个，最少有 5 个。摸到红球的可能性是 3/4，红球有 8 × 3/4 = 6（个）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '可能性的大小',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '红球',
              accept: ['红'],
              solution: '红球有 6 个，白球有 2 个，红球数量多，所以摸到红球的可能性大。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '1/2',
              accept: ['一半', '0.5', '50%'],
              solution: '硬币有正、反两面，正面朝上的可能性是 1 ÷ 2 = 1/2。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '1/3',
              accept: ['2/6'],
              solution: '骰子有 1~6 六个面，点数是 3 的倍数的有 3 和 6 两种情况，可能性 = 2 ÷ 6 = 1/3。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '游戏规则的公平性',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '不公平',
              solution: '红球 5 个、白球 3 个，数量不相等，摸到红球的可能性大，甲赢的可能性大，所以游戏不公平。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '相等',
              accept: ['一样多', '相同', '一样'],
              solution: '两种球被摸到的可能性相等，要求两种球的数量相等。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '公平',
              accept: ['公平的'],
              solution: '红色区域有 4 份，非红色区域有 2 + 2 = 4（份），两者份数相等，指针停在红色区域和非红色区域的可能性相等，所以游戏公平。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '可能性的综合应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                {
                  label: '摸到红球',
                  answer: '1/2',
                  accept: ['3/6', '0.5', '50%'],
                  placeholder: '几分之几'
                },
                {
                  label: '摸到白球',
                  answer: '1/3',
                  accept: ['2/6'],
                  placeholder: '几分之几'
                }
              ],
              solution: '球的总数是 3 + 2 + 1 = 6（个）。红球 3 个，摸到红球的可能性 = 3 ÷ 6 = 1/2；白球 2 个，摸到白球的可能性 = 2 ÷ 6 = 1/3。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '2',
              suffix: '个',
              solution: '红球有 5 个，要使摸到红球和白球的可能性相等，白球也应有 5 个。原来有 3 个白球，还要放进 5 − 3 = 2（个）白球。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '根据可能性推理',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '红球最多', answer: '7', suffix: '个', placeholder: '个数' },
                { label: '黄球', answer: '3', suffix: '个', placeholder: '个数' }
              ],
              solution: '红球和黄球共 12 − 2 = 10（个）。摸到红球的可能性最大，红球要最多；摸到蓝球的可能性最小，黄球要比蓝球 2 个多，所以黄球至少有 3 个。当黄球有 3 个时，红球 = 10 − 3 = 7（个），此时红球最多，且 7 > 3 > 2，符合题意。'
            },
            {
              label: '（2）',
              points: 6,
              fields: [
                {
                  label: '停在黄色',
                  answer: '1/2',
                  accept: ['3/6', '0.5', '50%'],
                  placeholder: '几分之几'
                },
                {
                  label: '停在红色',
                  answer: '1/3',
                  accept: ['2/6'],
                  placeholder: '几分之几'
                }
              ],
              solution: '转盘平均分成 6 份。黄色 3 份，可能性 = 3 ÷ 6 = 1/2；红色 2 份，可能性 = 2 ÷ 6 = 1/3。'
            }
          ]
        }
      }
    },

  'primary-tree-planting':   {
      name: '植树问题 经典/易错/高频卷',
      scope: '五年级上册 · 第 7 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '两端都栽',
          answer: 'B',
          explain: '间隔数 = 20 ÷ 5 = 4（个），两端都栽，棵数 = 间隔数 + 1 = 4 + 1 = 5（棵）。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '两端都不栽',
          answer: 'A',
          explain: '间隔数 = 20 ÷ 5 = 4（个），两端都不栽，棵数 = 间隔数 − 1 = 4 − 1 = 3（棵）。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '一端栽一端不栽',
          answer: 'B',
          explain: '间隔数 = 20 ÷ 5 = 4（个），一端栽一端不栽，棵数 = 间隔数 = 4（棵）。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '封闭图形植树',
          answer: 'B',
          explain: '圆形是封闭图形，棵数 = 间隔数 = 40 ÷ 4 = 10（棵）。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '两端都栽',
          answer: 'B',
          explain: '间隔数 = 100 ÷ 10 = 10（个），两端都装，盏数 = 间隔数 + 1 = 10 + 1 = 11（盏）。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '植树模型的变式',
          answer: 'A',
          explain: '锯成 5 段需要锯 5 − 1 = 4（次），每次 2 分钟，一共需要 2 × 4 = 8（分钟）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '植树模型的变式',
          answer: 'A',
          explain: '从 1 楼走到 4 楼只走了 4 − 1 = 3（层）楼梯，18 × 3 = 54（级）。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '两端都不栽',
          answer: 'B',
          explain: '间隔数 = 300 ÷ 20 = 15（个），两端都不装，一侧盏数 = 间隔数 − 1 = 15 − 1 = 14（盏）。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '封闭图形植树',
          answer: 'B',
          explain: '池塘边是封闭图形，棵数 = 间隔数 = 48 ÷ 6 = 8（棵）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '植树模型的变式',
          answer: 'B',
          explain: '敲 5 下有 5 − 1 = 4（个）间隔，每个间隔 8 ÷ 4 = 2（秒）；敲 10 下有 10 − 1 = 9（个）间隔，需要 2 × 9 = 18（秒）。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '两端都栽',
          blanks: [
            { answer: '7', placeholder: '棵数' },
            { answer: '6', placeholder: '棵数' }
          ],
          explain: '每隔 5 米：30 ÷ 5 + 1 = 7（棵）；每隔 6 米：30 ÷ 6 + 1 = 6（棵）。两端都栽，棵数 = 间隔数 + 1。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '两端都不栽',
          blanks: [
            { answer: '8', placeholder: '盆数' },
            { answer: '9', placeholder: '盆数' }
          ],
          explain: '间隔数 = 36 ÷ 4 = 9（个）。两端都不放：9 − 1 = 8（盆）；一端放一端不放：9（盆）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '封闭图形植树',
          blanks: [
            { answer: '12', placeholder: '棵数' },
            { answer: '10', placeholder: '棵数' }
          ],
          explain: '圆形和正方形周围都是封闭图形，棵数 = 间隔数。60 ÷ 5 = 12（棵）；60 ÷ 6 = 10（棵）。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '植树模型的变式',
          blanks: [
            { answer: '5', placeholder: '次数' },
            { answer: '21', placeholder: '分钟' }
          ],
          explain: '剪成 6 段需要剪 6 − 1 = 5（次）；锯成 8 段需要锯 8 − 1 = 7（次），7 × 3 = 21（分钟）。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '植树问题的应用',
          blanks: [
            { answer: '9', placeholder: '面数' },
            { answer: '7', placeholder: '面数' }
          ],
          explain: '每隔 6 米：48 ÷ 6 + 1 = 9（面）；每隔 8 米：48 ÷ 8 + 1 = 7（面）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '两端都栽',
          blanks: [
            { answer: '160', placeholder: '米数' },
            { answer: '17', placeholder: '棵数' }
          ],
          explain: '栽 21 棵，间隔数 = 21 − 1 = 20（个），公路长 = 8 × 20 = 160（米）；每隔 10 米栽一棵，160 ÷ 10 + 1 = 17（棵）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '两端都栽',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '11',
              suffix: '盆',
              solution: '间隔数 = 50 ÷ 5 = 10（个），两端都摆，盆数 = 10 + 1 = 11（盆）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '10',
              suffix: '棵',
              solution: '间隔数 = 72 ÷ 8 = 9（个），棵数 = 9 + 1 = 10（棵）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '11',
              suffix: '面',
              solution: '间隔数 = 90 ÷ 9 = 10（个），面数 = 10 + 1 = 11（面）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '封闭图形植树',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '8',
              suffix: '棵',
              solution: '圆形是封闭图形，棵数 = 间隔数 = 56 ÷ 7 = 8（棵）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '20',
              suffix: '面',
              solution: '封闭图形，面数 = 间隔数 = 200 ÷ 10 = 20（面）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '16',
              suffix: '棵',
              solution: '每边 5 棵，4 条边共 5 × 4 = 20（棵），但四个角上的树被重复计算了 1 次，要减去 4 棵：20 − 4 = 16（棵）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '植树问题的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '栽树', answer: '16', suffix: '棵', placeholder: '棵数' },
                { label: '树苗总价', answer: '400', suffix: '元', placeholder: '钱数' }
              ],
              solution: '间隔数 = 120 ÷ 8 = 15（个），两端都栽，棵数 = 15 + 1 = 16（棵）；树苗总价 = 16 × 25 = 400（元）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '21',
              suffix: '盏',
              solution: '间隔数 = 240 ÷ 12 = 20（个），两端都安装，盏数 = 20 + 1 = 21（盏）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '植树模型的变式',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '每层楼用时', answer: '15', suffix: '秒', placeholder: '时间' },
                { label: '从 1 楼到 6 楼', answer: '75', suffix: '秒', placeholder: '时间' }
              ],
              solution: '从 1 楼到 3 楼只走了 3 − 1 = 2（层）楼梯，每层用时 30 ÷ 2 = 15（秒）；从 1 楼到 6 楼要走 6 − 1 = 5（层）楼梯，需要 15 × 5 = 75（秒）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '18',
              suffix: '分钟',
              solution: '锯成 4 段需要锯 4 − 1 = 3（次），每次用时 9 ÷ 3 = 3（分钟）；锯成 7 段需要锯 7 − 1 = 6（次），需要 3 × 6 = 18（分钟）。'
            }
          ]
        }
      }
    },

  'primary-chicken-rabbit':   {
      name: '鸡兔同笼 经典/易错/高频卷',
      scope: '四年级下册 · 第 9 单元',
      questions: {
        1: {
          kind: 'choice',
          points: 3,
          kp: '鸡兔同笼的基本模型',
          answer: 'A',
          explain: '假设全是鸡，共有 8 × 2 = 16（只）脚，比实际少 26 − 16 = 10（只）脚。每只兔比鸡多 4 − 2 = 2（只）脚，兔有 10 ÷ 2 = 5（只），鸡有 8 − 5 = 3（只）。'
        },
        2: {
          kind: 'choice',
          points: 3,
          kp: '鸡兔同笼的基本模型',
          answer: 'C',
          explain: '假设全是鸡，共有 10 × 2 = 20（只）脚，少 32 − 20 = 12（只）脚，兔有 12 ÷（4 − 2）= 6（只）。'
        },
        3: {
          kind: 'choice',
          points: 3,
          kp: '假设法',
          answer: 'A',
          explain: '把一只兔看成一只鸡，就少算 4 − 2 = 2（只）脚，所以每少算 2 只脚，就说明有 1 只兔被看成了鸡。'
        },
        4: {
          kind: 'choice',
          points: 3,
          kp: '假设法',
          answer: 'A',
          explain: '假设全是鸡，每只鸡 2 只脚，12 只共有 12 × 2 = 24（只）脚。'
        },
        5: {
          kind: 'choice',
          points: 3,
          kp: '方程法',
          answer: 'A',
          explain: '兔有 x 只，则鸡有 (9 − x) 只。兔脚 4x 只，鸡脚 2(9 − x) 只，根据脚的总数是 28 只，列方程 4x + 2(9 − x) = 28。'
        },
        6: {
          kind: 'choice',
          points: 3,
          kp: '抬脚法',
          answer: 'A',
          explain: '都抬起一半的脚，地上剩下的脚就是总脚数的一半：94 ÷ 2 = 47（只）。'
        },
        7: {
          kind: 'choice',
          points: 3,
          kp: '用假设法解决问题',
          answer: 'B',
          explain: '假设 10 道全答对，应得 8 × 10 = 80（分）。每答错一道，不仅得不到 8 分，还要倒扣 2 分，一共少得 8 + 2 = 10（分）。少得 80 − 60 = 20（分），答错了 20 ÷ 10 = 2（道），答对了 10 − 2 = 8（道）。'
        },
        8: {
          kind: 'choice',
          points: 3,
          kp: '用假设法解决问题',
          answer: 'C',
          explain: '假设全是自行车，共有 10 × 2 = 20（个）轮子，比实际少 26 − 20 = 6（个）。每辆三轮车比自行车多 3 − 2 = 1（个）轮子，三轮车有 6 ÷ 1 = 6（辆）。'
        },
        9: {
          kind: 'choice',
          points: 3,
          kp: '鸡兔同笼的应用',
          answer: 'C',
          explain: '假设每人捐 10 元，共捐 10 × 40 = 400（元），比实际少 600 − 400 = 200（元）。每人多捐 20 − 10 = 10（元），捐 20 元的有 200 ÷ 10 = 20（人）。'
        },
        10: {
          kind: 'choice',
          points: 3,
          kp: '鸡兔同笼的应用',
          answer: 'B',
          explain: '假设全是小卡车，一次运 4 × 8 = 32（吨），比实际少 42 − 32 = 10（吨）。每辆大卡车比小卡车多运 6 − 4 = 2（吨），大卡车有 10 ÷ 2 = 5（辆）。'
        },
        11: {
          kind: 'fill',
          points: 3,
          kp: '鸡兔同笼的基本模型',
          blanks: [
            { answer: '2', placeholder: '鸡' },
            { answer: '4', placeholder: '兔' }
          ],
          explain: '假设全是鸡，有 6 × 2 = 12（只）脚，少 20 − 12 = 8（只）脚，兔有 8 ÷ 2 = 4（只），鸡有 6 − 4 = 2（只）。'
        },
        12: {
          kind: 'fill',
          points: 3,
          kp: '假设法',
          blanks: [
            { answer: '20', placeholder: '脚数' },
            { answer: '6', placeholder: '脚数' },
            { answer: '3', placeholder: '兔' }
          ],
          explain: '假设全是鸡：10 × 2 = 20（只）脚，比实际少 26 − 20 = 6（只）脚；每只兔少算 2 只脚，兔有 6 ÷ 2 = 3（只）。'
        },
        13: {
          kind: 'fill',
          points: 3,
          kp: '抬脚法',
          blanks: [
            { answer: '36', placeholder: '脚数' },
            { answer: '16', placeholder: '脚数' },
            { answer: '8', placeholder: '兔' }
          ],
          explain: '第一次抬脚：56 − 20 = 36（只）；第二次再抬脚：36 − 20 = 16（只），鸡只有 2 只脚已经全部抬起坐下了，剩下的是兔的脚，每只兔还剩 2 只脚，兔有 16 ÷ 2 = 8（只）。'
        },
        14: {
          kind: 'fill',
          points: 3,
          kp: '方程法',
          blanks: [
            {
              answer: '12−x',
              accept: ['12-x', '(12−x)', '(12-x)'],
              placeholder: '只数'
            },
            { answer: '7', placeholder: '兔' },
            { answer: '5', placeholder: '鸡' }
          ],
          explain: '兔有 x 只，鸡有 (12 − x) 只。由 4x + 2(12 − x) = 38 得 4x + 24 − 2x = 38，2x = 14，x = 7，兔有 7 只，鸡有 12 − 7 = 5（只）。'
        },
        15: {
          kind: 'fill',
          points: 3,
          kp: '用假设法解决问题',
          blanks: [
            { answer: '14', placeholder: '答对' },
            { answer: '4', placeholder: '答错' }
          ],
          explain: '答了 18 道题，设答对 a 道，则答错 18 − a 道。假设 18 道全答对，得 5 × 18 = 90（分）；答错一道少得 5 + 3 = 8（分），实际少得 90 − 58 = 32（分），答错 32 ÷ 8 = 4（道），答对 18 − 4 = 14（道）。'
        },
        16: {
          kind: 'fill',
          points: 3,
          kp: '鸡兔同笼的应用',
          blanks: [
            { answer: '30', placeholder: '鸡' },
            { answer: '20', placeholder: '兔' }
          ],
          explain: '设兔有 x 只，则鸡有 (x + 10) 只。根据脚的总数列方程：4x + 2(x + 10) = 140，4x + 2x + 20 = 140，6x = 120，x = 20。兔有 20 只，鸡有 20 + 10 = 30（只）。'
        },
        17: {
          kind: 'solve',
          points: 12,
          kp: '鸡兔同笼的基本模型',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '6',
              suffix: '只',
              solution: '假设全是鸡，有 10 × 2 = 20（只）脚，少 28 − 20 = 8（只）脚，兔有 8 ÷ 2 = 4（只），鸡有 10 − 4 = 6（只）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '5',
              suffix: '只',
              solution: '假设全是鸡，有 15 × 2 = 30（只）脚，少 40 − 30 = 10（只）脚，兔有 10 ÷ 2 = 5（只）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '13',
              suffix: '只',
              solution: '假设全是鸡，有 20 × 2 = 40（只）脚，少 54 − 40 = 14（只）脚，兔有 14 ÷ 2 = 7（只），鸡有 20 − 7 = 13（只）。'
            }
          ]
        },
        18: {
          kind: 'solve',
          points: 12,
          kp: '用假设法解决问题',
          items: [
            {
              label: '（1）',
              points: 4,
              answer: '8',
              suffix: '辆',
              solution: '假设全是三轮车，有 12 × 3 = 36（个）轮子，比实际多 36 − 28 = 8（个）。每辆自行车比三轮车少 3 − 2 = 1（个）轮子，自行车有 8 ÷ 1 = 8（辆）。'
            },
            {
              label: '（2）',
              points: 4,
              answer: '5',
              suffix: '天',
              solution: '假设 8 天全是晴天，共采 20 × 8 = 160（个），比实际多 160 − 136 = 24（个）。每个雨天比晴天少采 20 − 12 = 8（个），雨天有 24 ÷ 8 = 3（天），晴天有 8 − 3 = 5（天）。'
            },
            {
              label: '（3）',
              points: 4,
              answer: '8',
              suffix: '题',
              solution: '假设 10 题全答对，得 10 × 10 = 100（分），比实际多 100 − 70 = 30（分）。每答错一题少得 10 + 5 = 15（分），答错 30 ÷ 15 = 2（题），答对 10 − 2 = 8（题）。'
            }
          ]
        },
        19: {
          kind: 'solve',
          points: 14,
          kp: '鸡兔同笼的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '小汽车', answer: '14', suffix: '辆', placeholder: '辆数' },
                { label: '摩托车', answer: '10', suffix: '辆', placeholder: '辆数' }
              ],
              solution: '假设全是小汽车，共有 24 × 4 = 96（个）轮子，比实际多 96 − 76 = 20（个）。每辆摩托车比小汽车少 4 − 2 = 2（个）轮子，摩托车有 20 ÷ 2 = 10（辆），小汽车有 24 − 10 = 14（辆）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '4',
              suffix: '个',
              solution: '假设全是足球，共花 40 × 10 = 400（元），比实际少 440 − 400 = 40（元）。每个篮球比足球贵 50 − 40 = 10（元），篮球有 40 ÷ 10 = 4（个）。'
            }
          ]
        },
        20: {
          kind: 'solve',
          points: 14,
          kp: '鸡兔同笼的应用',
          items: [
            {
              label: '（1）',
              points: 8,
              fields: [
                { label: '鸡', answer: '17', suffix: '只', placeholder: '鸡' },
                { label: '兔', answer: '13', suffix: '只', placeholder: '兔' }
              ],
              solution: '假设全是鸡，有 30 × 2 = 60（只）脚，少 86 − 60 = 26（只）脚，兔有 26 ÷ 2 = 13（只），鸡有 30 − 13 = 17（只）。'
            },
            {
              label: '（2）',
              points: 6,
              answer: '2',
              suffix: '个',
              solution: '假设 200 个花瓶全部完好，应得运费 2 × 200 = 400（元），实际少得 400 − 366 = 34（元）。损坏一个花瓶，不仅得不到 2 元运费还要赔偿 15 元，一共少得 2 + 15 = 17（元），损坏了 34 ÷ 17 = 2（个）。'
            }
          ]
        }
      }
    }
  // [primary-rest-pages-end]
  // [linear-eq-pages-end]
};
