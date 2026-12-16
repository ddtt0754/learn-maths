/*
 * 专项突破练习 · 知识点与训练页配置
 * ------------------------------------------------------------
 * 1. stages：左侧知识树。带 children 的是分组，不带 children 的是考点（叶子）。
 * 2. 考点通过 pageId 关联 pages 中的训练页；没有 pageId 的考点会显示「待上线」。
 * 3. 新增训练页时：把 A4 打印版 HTML 放进 trainings/，再在 pages 中登记即可。
 * 4. PDF 下载与 PDF/ 目录同步：
 *    - 把 PDF 放进同目录的 PDF/ 文件夹，文件名与 source（原始 HTML）同名即可自动匹配，
 *      page 上无需再写 pdf 字段；也可用 pdf 字段显式指定其他文件名，或写 pdf: null 表示不提供。
 *    - 文件被移走或改名后，点击下载会提示未找到 PDF 并把本次会话的按钮置灰；
 *      往 PDF/ 目录补回或新放入同名 PDF 后，刷新页面即可恢复下载。
 *    - 注意：WorkBuddy 内置预览服务不提供 .pdf 文件，请直接用浏览器打开 index.html
 *      或部署到静态服务器后使用下载功能。
 */
window.TRAINING_DATA = {
  pages: {
    'p-ratio-meaning': {
      file: 'trainings/primary-ratio.html',
      source: '六上比_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '六年级上册 · 第 4 单元'
    },
    'p-proportion': {
      file: 'trainings/primary-proportion.html',
      source: '六下正比例和反比例_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '六年级下册 · 第 4 单元'
    },
    'p-letter': {
      file: 'trainings/primary-letter-algebra.html',
      source: '五上用字母表示数_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '五年级上册 · 第 5 单元'
    },
    'p-simple-eq': {
      file: 'trainings/primary-simple-equation.html',
      source: '五上简易方程_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '五年级上册 · 第 5 单元'
    },
    'p-decimal-addsub': {
      file: 'trainings/primary-decimal-addsub.html',
      source: '四下小数的加法和减法_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '四年级下册 · 第 6 单元'
    },
    'p-decimal-mul': {
      file: 'trainings/primary-decimal-mul.html',
      source: '五上小数乘法_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '五年级上册 · 第 1 单元'
    },
    'p-decimal-div': {
      file: 'trainings/primary-decimal-div.html',
      source: '五上小数除法_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '五年级上册 · 第 3 单元'
    },
    'p-mixed-operate': {
      file: 'trainings/primary-mixed-operate.html',
      source: '四下四则混合运算_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '四年级下册 · 第 1、3 单元'
    },
    'p-decimal-meaning': {
      file: 'trainings/primary-decimal-meaning.html',
      source: '四下小数的意义和性质_期末高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '四年级下册 · 第 4 单元'
    },
    'p-percent': {
      file: 'trainings/primary-percent.html',
      source: '六上百分数的认识_期末高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '六年级上册 · 第 6 单元'
    },
    'p-fraction-meaning': {
      file: 'trainings/primary-fraction-meaning.html',
      pdf: 'PDF/五下分数的意义和性质_期末高频卷_A4两页.pdf',
      source: '五下分数的意义和性质_期末高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '五年级下册 · 第 4 单元'
    },
    'p-fraction-addsub': {
      file: 'trainings/primary-fraction-addsub.html',
      pdf: 'PDF/五下分数的意义与加减法专项练习_A4打印版.pdf',
      source: '五下分数的意义与加减法专项练习_A4打印版.html',
      kind: '经典/易错/高频卷',
      questions: 10,
      score: 100,
      minutes: 45,
      edition: '五年级下册 · 第 4、6 单元'
    },
    'j-integral-multiply': {
      file: 'trainings/junior-algebra-multiply.html',
      pdf: 'PDF/八上整式的乘法_经典易错高频卷_A4两页.pdf',
      source: '八上整式的乘法_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 16 章'
    },
    'j-factor-comprehensive': {
      file: 'trainings/junior-factorization.html',
      pdf: 'PDF/八上因式分解_经典易错高频卷_A4两页.pdf',
      source: '八上因式分解_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 17 章'
    },
    'j-linear-equation': {
      file: 'trainings/junior-linear-equation.html',
      source: '七上一元一次方程_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级上册 · 第 3 章'
    },
    'j-rational-know': {
      file: 'trainings/j-rational-know.html',
      pdf: 'PDF/七上有理数的认识_经典易错高频卷_A4两页.pdf',
      source: '七上有理数的认识_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级上册 · 第 1 章'
    },
    'j-rational-calc': {
      file: 'trainings/j-rational-calc.html',
      pdf: 'PDF/七上有理数的运算_经典易错高频卷_A4两页.pdf',
      source: '七上有理数的运算_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级上册 · 第 1 章'
    },
    'j-root': {
      file: 'trainings/j-root.html',
      pdf: 'PDF/七下平方根与立方根_经典易错高频卷_A4两页.pdf',
      source: '七下平方根与立方根_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级下册 · 第 6 章'
    },
    'j-real-calc': {
      file: 'trainings/j-real-calc.html',
      pdf: 'PDF/七下实数及其运算_经典易错高频卷_A4两页.pdf',
      source: '七下实数及其运算_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级下册 · 第 6 章'
    },
    'j-integral-addsub': {
      file: 'trainings/j-integral-addsub.html',
      pdf: 'PDF/七上整式的加减_经典易错高频卷_A4两页.pdf',
      source: '七上整式的加减_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级上册 · 第 2 章'
    },
    'j-formula': {
      file: 'trainings/j-formula.html',
      pdf: 'PDF/八上乘法公式_经典易错高频卷_A4两页.pdf',
      source: '八上乘法公式_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 14 章'
    },
    'j-integral-divide': {
      file: 'trainings/j-integral-divide.html',
      pdf: 'PDF/八上整式的除法_经典易错高频卷_A4两页.pdf',
      source: '八上整式的除法_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 14 章'
    },
    'j-factor-common': {
      file: 'trainings/j-factor-common.html',
      pdf: 'PDF/八上提公因式法_经典易错高频卷_A4两页.pdf',
      source: '八上提公因式法_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 14 章'
    },
    'j-factor-formula': {
      file: 'trainings/j-factor-formula.html',
      pdf: 'PDF/八上公式法_经典易错高频卷_A4两页.pdf',
      source: '八上公式法_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 14 章'
    },
    'j-fraction-calc': {
      file: 'trainings/j-fraction-calc.html',
      pdf: 'PDF/八上分式的运算_经典易错高频卷_A4两页.pdf',
      source: '八上分式的运算_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 15 章'
    },
    'j-fraction-eq': {
      file: 'trainings/j-fraction-eq.html',
      pdf: 'PDF/八上分式方程_经典易错高频卷_A4两页.pdf',
      source: '八上分式方程_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 15 章'
    },
    'j-radical-prop': {
      file: 'trainings/j-radical-prop.html',
      pdf: 'PDF/八下二次根式的性质_经典易错高频卷_A4两页.pdf',
      source: '八下二次根式的性质_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级下册 · 第 16 章'
    },
    'j-radical-calc': {
      file: 'trainings/j-radical-calc.html',
      pdf: 'PDF/八下二次根式的运算_经典易错高频卷_A4两页.pdf',
      source: '八下二次根式的运算_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级下册 · 第 16 章'
    },
    'j-eq-system': {
      file: 'trainings/j-eq-system.html',
      pdf: 'PDF/七下二元一次方程组_经典易错高频卷_A4两页.pdf',
      source: '七下二元一次方程组_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级下册 · 第 8 章'
    },
    'j-eq-quadratic': {
      file: 'trainings/j-eq-quadratic.html',
      pdf: 'PDF/九上一元二次方程_经典易错高频卷_A4两页.pdf',
      source: '九上一元二次方程_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '九年级上册 · 第 21 章'
    },
    'j-inequality': {
      file: 'trainings/j-inequality.html',
      pdf: 'PDF/七下不等式与不等式组_经典易错高频卷_A4两页.pdf',
      source: '七下不等式与不等式组_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级下册 · 第 9 章'
    },
    'j-coordinate': {
      file: 'trainings/j-coordinate.html',
      pdf: 'PDF/七下平面直角坐标系_经典易错高频卷_A4两页.pdf',
      source: '七下平面直角坐标系_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七年级下册 · 第 7 章'
    },
    'j-linear-fn': {
      file: 'trainings/j-linear-fn.html',
      pdf: 'PDF/八下一次函数_经典易错高频卷_A4两页.pdf',
      source: '八下一次函数_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级下册 · 第 19 章'
    },
    'j-inverse-fn': {
      file: 'trainings/j-inverse-fn.html',
      pdf: 'PDF/九下反比例函数_经典易错高频卷_A4两页.pdf',
      source: '九下反比例函数_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '九年级下册 · 第 26 章'
    },
    'j-quadratic-fn': {
      file: 'trainings/j-quadratic-fn.html',
      pdf: 'PDF/九上二次函数_经典易错高频卷_A4两页.pdf',
      source: '九上二次函数_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '九年级上册 · 第 22 章'
    },
    'j-triangle': {
      file: 'trainings/j-triangle.html',
      pdf: 'PDF/八上三角形与全等_经典易错高频卷_A4两页.pdf',
      source: '八上三角形与全等_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级上册 · 第 11、12 章'
    },
    'j-quadrilateral': {
      file: 'trainings/j-quadrilateral.html',
      pdf: 'PDF/八下四边形_经典易错高频卷_A4两页.pdf',
      source: '八下四边形_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级下册 · 第 18 章'
    },
    'j-transform': {
      file: 'trainings/j-transform.html',
      pdf: 'PDF/初中图形的变换_经典易错高频卷_A4两页.pdf',
      source: '初中图形的变换_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '七下、八上、九上 · 图形变换'
    },
    'j-circle': {
      file: 'trainings/j-circle.html',
      pdf: 'PDF/九上圆_经典易错高频卷_A4两页.pdf',
      source: '九上圆_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '九年级上册 · 第 24 章'
    },
    'j-data-analysis': {
      file: 'trainings/j-data-analysis.html',
      pdf: 'PDF/八下数据的分析_经典易错高频卷_A4两页.pdf',
      source: '八下数据的分析_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '八年级下册 · 第 20 章'
    },
    'j-probability': {
      file: 'trainings/j-probability.html',
      pdf: 'PDF/九上概率初步_经典易错高频卷_A4两页.pdf',
      source: '九上概率初步_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '九年级上册 · 第 25 章'
    },
    'p-plane-shape': {
      file: 'trainings/primary-plane-shapes.html',
      source: '四上平面图形的认识_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '四年级上、下册 · 图形与几何'
    },
    'p-perimeter-area': {
      file: 'trainings/primary-perimeter-area.html',
      source: '三上周长与面积_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '三年级上、下册 · 第 7、5 单元'
    },
    'p-cuboid': {
      file: 'trainings/primary-cuboid.html',
      source: '五下长方体和正方体_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '五年级下册 · 第 3 单元'
    },
    'p-circle': {
      file: 'trainings/primary-circle.html',
      source: '六上圆_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '六年级上册 · 第 5 单元'
    },
    'p-cylinder': {
      file: 'trainings/primary-cylinder-cone.html',
      source: '六下圆柱与圆锥_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '六年级下册 · 第 3 单元'
    },
    'p-symmetry': {
      file: 'trainings/primary-transform.html',
      source: '四下轴对称平移与旋转_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '四年级下册 · 第 7 单元；五年级下册 · 第 5 单元'
    },
    'p-direction': {
      file: 'trainings/primary-direction.html',
      source: '六上方向与位置_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '六年级上册 · 第 2 单元'
    },
    'p-data-collect': {
      file: 'trainings/primary-data-collect.html',
      source: '三下数据的收集与整理_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '三年级下册 · 第 3 单元；四年级上册 · 第 7 单元'
    },
    'p-average-chart': {
      file: 'trainings/primary-average-chart.html',
      source: '四下平均数与统计图_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '四年级下册 · 第 7 单元'
    },
    'p-possibility': {
      file: 'trainings/primary-possibility.html',
      source: '五上可能性_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '五年级上册 · 第 4 单元'
    },
    'p-tree-planting': {
      file: 'trainings/primary-tree-planting.html',
      source: '五上植树问题_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '五年级上册 · 第 7 单元'
    },
    'p-chicken-rabbit': {
      file: 'trainings/primary-chicken-rabbit.html',
      source: '四下鸡兔同笼_经典易错高频卷_A4两页.html',
      kind: '经典/易错/高频卷',
      questions: 20,
      score: 100,
      minutes: 60,
      edition: '四年级下册 · 第 9 单元'
    }
  },

  stages: [
    {
      id: 'primary',
      label: '小学数学',
      name: '小学数学',
      short: '小',
      theme: 'primary',
      children: [
        {
          id: 'p-num',
          name: '数与代数',
          children: [
            {
              id: 'p-num-recognize',
              name: '数的认识',
              children: [
                { id: 'p-decimal-meaning', name: '小数的意义和性质', pageId: 'p-decimal-meaning' },
                { id: 'p-fraction-meaning', name: '分数的意义和性质', pageId: 'p-fraction-meaning' },
                { id: 'p-percent', name: '百分数的认识', pageId: 'p-percent' }
              ]
            },
            {
              id: 'p-num-operate',
              name: '数的运算',
              children: [
                { id: 'p-decimal-addsub', name: '小数的加法和减法', pageId: 'p-decimal-addsub' },
                { id: 'p-decimal-mul', name: '小数乘法', pageId: 'p-decimal-mul' },
                { id: 'p-decimal-div', name: '小数除法', pageId: 'p-decimal-div' },
                { id: 'p-fraction-addsub', name: '分数的加法和减法', pageId: 'p-fraction-addsub' },
                { id: 'p-mixed-operate', name: '四则混合运算', pageId: 'p-mixed-operate' }
              ]
            },
            {
              id: 'p-algebra',
              name: '式与方程',
              children: [
                { id: 'p-letter', name: '用字母表示数', pageId: 'p-letter' },
                { id: 'p-simple-eq', name: '简易方程', pageId: 'p-simple-eq' }
              ]
            },
            {
              id: 'p-ratio',
              name: '比和比例',
              children: [
                { id: 'p-ratio-meaning', name: '比', pageId: 'p-ratio-meaning' },
                { id: 'p-proportion', name: '正比例和反比例', pageId: 'p-proportion' }
              ]
            }
          ]
        },
        {
          id: 'p-geo',
          name: '图形与几何',
          children: [
            {
              id: 'p-geo-measure',
              name: '图形的认识与测量',
              children: [
                { id: 'p-plane-shape', name: '平面图形的认识', pageId: 'p-plane-shape' },
                { id: 'p-perimeter-area', name: '周长与面积', pageId: 'p-perimeter-area' },
                { id: 'p-cuboid', name: '长方体和正方体', pageId: 'p-cuboid' },
                { id: 'p-circle', name: '圆', pageId: 'p-circle' },
                { id: 'p-cylinder', name: '圆柱与圆锥', pageId: 'p-cylinder' }
              ]
            },
            {
              id: 'p-geo-move',
              name: '图形的运动',
              children: [
                { id: 'p-symmetry', name: '轴对称、平移与旋转', pageId: 'p-symmetry' }
              ]
            },
            {
              id: 'p-geo-position',
              name: '图形的位置',
              children: [
                { id: 'p-direction', name: '方向与位置', pageId: 'p-direction' }
              ]
            }
          ]
        },
        {
          id: 'p-stat',
          name: '统计与概率',
          children: [
            {
              id: 'p-stat-data',
              name: '统计',
              children: [
                { id: 'p-data-collect', name: '数据的收集与整理', pageId: 'p-data-collect' },
                { id: 'p-average-chart', name: '平均数与统计图', pageId: 'p-average-chart' }
              ]
            },
            {
              id: 'p-probability',
              name: '概率',
              children: [
                { id: 'p-possibility', name: '可能性', pageId: 'p-possibility' }
              ]
            }
          ]
        },
        {
          id: 'p-practice',
          name: '综合与实践',
          children: [
            {
              id: 'p-math-wide',
              name: '数学广角',
              children: [
                { id: 'p-tree-planting', name: '植树问题', pageId: 'p-tree-planting' },
                { id: 'p-chicken-rabbit', name: '鸡兔同笼', pageId: 'p-chicken-rabbit' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'junior',
      label: '初中数学',
      name: '初中数学',
      short: '初',
      theme: 'junior',
      children: [
        {
          id: 'j-num',
          name: '数与式',
          children: [
            {
              id: 'j-rational',
              name: '有理数',
              children: [
                { id: 'j-rational-know', name: '有理数的认识', pageId: 'j-rational-know' },
                { id: 'j-rational-calc', name: '有理数的运算', pageId: 'j-rational-calc' }
              ]
            },
            {
              id: 'j-real',
              name: '无理数与实数',
              children: [
                { id: 'j-root', name: '平方根与立方根', pageId: 'j-root' },
                { id: 'j-real-calc', name: '实数及其运算', pageId: 'j-real-calc' }
              ]
            },
            {
              id: 'j-algebra',
              name: '代数式',
              children: [
                {
                  id: 'j-integral',
                  name: '整式',
                  children: [
                    { id: 'j-integral-addsub', name: '整式的加减', pageId: 'j-integral-addsub' },
                    { id: 'j-integral-multiply', name: '整式的乘法', pageId: 'j-integral-multiply' },
                    { id: 'j-formula', name: '乘法公式', pageId: 'j-formula' },
                    { id: 'j-integral-divide', name: '整式的除法', pageId: 'j-integral-divide' }
                  ]
                },
                {
                  id: 'j-factor',
                  name: '因式分解',
                  children: [
                    { id: 'j-factor-common', name: '提公因式法', pageId: 'j-factor-common' },
                    { id: 'j-factor-formula', name: '公式法', pageId: 'j-factor-formula' },
                    { id: 'j-factor-comprehensive', name: '因式分解综合', pageId: 'j-factor-comprehensive' }
                  ]
                },
                {
                  id: 'j-fraction',
                  name: '分式',
                  children: [
                    { id: 'j-fraction-calc', name: '分式的运算', pageId: 'j-fraction-calc' },
                    { id: 'j-fraction-eq', name: '分式方程', pageId: 'j-fraction-eq' }
                  ]
                }
              ]
            },
            {
              id: 'j-radical',
              name: '二次根式',
              children: [
                { id: 'j-radical-prop', name: '二次根式的性质', pageId: 'j-radical-prop' },
                { id: 'j-radical-calc', name: '二次根式的运算', pageId: 'j-radical-calc' }
              ]
            }
          ]
        },
        {
          id: 'j-equation',
          name: '方程与不等式',
          children: [
            { id: 'j-eq-linear', name: '一元一次方程', pageId: 'j-linear-equation' },
            { id: 'j-eq-system', name: '二元一次方程组', pageId: 'j-eq-system' },
            { id: 'j-eq-quadratic', name: '一元二次方程', pageId: 'j-eq-quadratic' },
            { id: 'j-inequality', name: '不等式与不等式组', pageId: 'j-inequality' }
          ]
        },
        {
          id: 'j-function',
          name: '函数',
          children: [
            { id: 'j-coordinate', name: '平面直角坐标系', pageId: 'j-coordinate' },
            { id: 'j-linear-fn', name: '一次函数', pageId: 'j-linear-fn' },
            { id: 'j-inverse-fn', name: '反比例函数', pageId: 'j-inverse-fn' },
            { id: 'j-quadratic-fn', name: '二次函数', pageId: 'j-quadratic-fn' }
          ]
        },
        {
          id: 'j-geometry',
          name: '图形与几何',
          children: [
            { id: 'j-triangle', name: '三角形与全等', pageId: 'j-triangle' },
            { id: 'j-quadrilateral', name: '四边形', pageId: 'j-quadrilateral' },
            { id: 'j-transform', name: '图形的变换', pageId: 'j-transform' },
            { id: 'j-circle', name: '圆', pageId: 'j-circle' }
          ]
        },
        {
          id: 'j-stat',
          name: '统计与概率',
          children: [
            { id: 'j-data-analysis', name: '数据的分析', pageId: 'j-data-analysis' },
            { id: 'j-probability', name: '概率初步', pageId: 'j-probability' }
          ]
        }
      ]
    }
  ]
};
