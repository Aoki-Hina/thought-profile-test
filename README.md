# 中文思想倾向测试

一个本地运行的 React + TypeScript + Vite 项目，用来测试人在方法论、语言 / 概念观、道德基座、人生观 / 主体观、认识论上的思想倾向配置。

这个项目不是科学心理测量，不是临床诊断，也不是人格高低排名。结果只用于自我理解：一个人可以同时接近多个思想传统，也可能在不同领域采用不同配置。

## 本地运行

```bash
npm install
npm run dev
```

构建检查：

```bash
npm run build
```

预览构建产物：

```bash
npm run preview
```

## 当前功能

- 首页说明和免责声明
- 60 道中文题目
- 单选场景题、Likert 1-5 量表题、强制取舍题
- 测试页一次显示一题，支持上一题 / 下一题
- 答题进度条
- 数据驱动的多学派加权计分
- 每个 school 按最大可能得分归一化到 0-100
- 结果页展示总体画像、五大维度最高倾向、全局最高 5 个 school、纠偏模块、优势、盲点、沟通偏好、可能摩擦和分享摘要
- 复制分享摘要和重新测试

## 主要结构

```text
src/
  App.tsx
  components/
    Home.tsx
    ProgressBar.tsx
    Quiz.tsx
    Result.tsx
  data/
    questions.ts
    schools.ts
    types.ts
  lib/
    scoring.ts
  styles.css
```

## 如何修改题库

题库在 `src/data/questions.ts`。

- `likertQuestion(...)` 用于 1-5 量表题。
- `type: 'single'` 用于普通单选场景题。
- `type: 'forced_choice'` 用于两个选项都合理的强制取舍题。
- 每个选项通过 `weights` 给一个或多个 school 加权。
- Likert 题的 `agreeWeights` 和 `disagreeWeights` 明确表示正向和反向映射。

示例：

```ts
likertQuestion({
  id: 'truth_need',
  title: '真相需求',
  prompt: '如果一个真相会影响我的判断和行动，即使它让我不舒服，我也倾向于知道。',
  dimensionFocus: ['epistemology', 'ethics'],
  agreeWeights: [
    { school: 'realism_truth_first', weight: 2 },
    { school: 'kantian_ethics', weight: 1 },
  ],
  disagreeWeights: [
    { school: 'comforting_narrative', weight: 2 },
    { school: 'strategic_not_knowing', weight: 1 },
  ],
})
```

## 如何修改学派解释

学派和维度在 `src/data/schools.ts`。

每个 school 包含：

- `definition`：简短定义
- `why`：用户为什么会得到这个倾向
- `strengths`：可能优势
- `blindspots`：可能盲点
- `fit`：适合的沟通方式 / 学习方式 / 关系模式
- `frictions`：可能发生摩擦的其他倾向

结果页不会硬编码这些解释，主要从 `profile` 字段读取。

## 计分逻辑

计分逻辑在 `src/lib/scoring.ts`。

核心步骤：

- 统计每个 school 的 raw score
- 根据题库计算每个 school 的最大可能分
- 将每个 school 归一化到 0-100
- 在每个维度内排序，取最高 2-3 个 school
- 取全局最高 5 个 school
- 生成总体画像、纠偏模块、优势、盲点、沟通偏好、摩擦提醒和 150-250 字左右的分享摘要

如果继续扩展题型，比如多选或排序题，可以先在 `src/data/types.ts` 扩展数据结构，再在 `Quiz.tsx` 和 `scoring.ts` 中补对应处理。
