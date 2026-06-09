import type { AnswerOption, AnswerWeight, DimensionId, Question } from './types'

const scaleWeights = (weights: AnswerWeight[], multiplier: number): AnswerWeight[] =>
  weights.map((weight) => ({
    ...weight,
    weight: weight.weight * multiplier,
  }))

const option = (
  id: string,
  label: string,
  description: string,
  weights: AnswerWeight[],
): AnswerOption => ({
  id,
  label,
  description,
  weights,
})

interface LikertQuestionConfig {
  id: string
  title: string
  prompt: string
  dimensionFocus: DimensionId[]
  agreeWeights: AnswerWeight[]
  disagreeWeights: AnswerWeight[]
}

const likertQuestion = ({
  id,
  title,
  prompt,
  dimensionFocus,
  agreeWeights,
  disagreeWeights,
}: LikertQuestionConfig): Question => ({
  id,
  type: 'likert',
  title,
  prompt,
  dimensionFocus,
  options: [
    option('1', '非常不同意', '这基本不符合我的通常反应。', scaleWeights(disagreeWeights, 3)),
    option('2', '比较不同意', '只有少数情况下我会这样。', scaleWeights(disagreeWeights, 2)),
    option('3', '不确定 / 看情况', '不同对象或场景下，我的反应可能不同。', []),
    option('4', '比较同意', '这比较接近我的通常反应。', scaleWeights(agreeWeights, 2)),
    option('5', '非常同意', '这几乎就是我的默认反应。', scaleWeights(agreeWeights, 3)),
  ],
})

export const questions: Question[] = [
  // 方法论：如何判断事情该怎么做
  {
    id: 'q01_method_first_reaction',
    type: 'single',
    title: '突然想做一件大事',
    prompt: '当你突然很想做一件可能影响很大的事，你通常会先怎么处理？',
    dimensionFocus: ['methodology'],
    options: [
      option('test_small', '先做一个小范围尝试', '用一个低成本动作看看现实反馈，再决定是否继续。', [
        { school: 'pragmatic_method', weight: 4 },
      ]),
      option('weigh_costs', '先分析利弊和代价', '列出可能收益、风险、机会成本，再判断是否值得推进。', [
        { school: 'pragmatic_method', weight: 4 },
      ]),
      option('follow_feeling', '先尊重当下的强烈感受', '如果这个感受很明确，我不想一开始就把它拆得太细。', [
        { school: 'intuitive_romantic', weight: 4 },
      ]),
      option('judge_proportion', '先判断分寸是否合适', '我会看时机、对象和后果是否与当前处境相称。', [
        { school: 'aristotelian_phronesis', weight: 4 },
      ]),
      option('check_roles', '先看会影响哪些关系', '我会先确认这件事对家人、同事或长期关系意味着什么。', [
        { school: 'confucian_practice', weight: 4 },
      ]),
      option('wait', '先放一放', '有些念头需要时间沉淀，不必立刻处理。', [
        { school: 'daoist_wuwei', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q02_method_feedback',
    title: '行动前的反馈设计',
    prompt: '开始做一件事之前，我通常会先想：怎样知道这个做法有没有效果？',
    dimensionFocus: ['methodology'],
    agreeWeights: [{ school: 'pragmatic_method', weight: 2 }],
    disagreeWeights: [{ school: 'intuitive_romantic', weight: 1 }],
  }),
  {
    id: 'q03_method_plan_or_spontaneous',
    type: 'forced_choice',
    title: '计划与自然推进',
    prompt: '两个说法都可以成立时，哪一个更接近你？',
    dimensionFocus: ['methodology'],
    options: [
      option('plan', '先把目标、限制和步骤列出来', '这样后续更容易检查和调整。', [
        { school: 'pragmatic_method', weight: 4 },
      ]),
      option('spontaneous', '先让事情自然发展一段时间', '过早规划可能会把本来可以出现的可能性压窄。', [
        { school: 'daoist_wuwei', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q04_method_evaluate_solution',
    type: 'single',
    title: '评价一个做法',
    prompt: '当你评价一个做法好不好时，你最先看哪一点？',
    dimensionFocus: ['methodology'],
    options: [
      option('effective', '是否解决了问题', '我先看它有没有带来可观察的改善。', [
        { school: 'pragmatic_method', weight: 4 },
      ]),
      option('cost_worth', '投入和代价是否值得', '即使能解决问题，也要看成本、风险和机会成本是否合理。', [
        { school: 'pragmatic_method', weight: 4 },
      ]),
      option('mature', '是否体现成熟判断', '我先看它是否稳妥、有节制、符合具体处境。', [
        { school: 'aristotelian_phronesis', weight: 4 },
      ]),
      option('relation_order', '是否处理好关系位置', '我先看它是否顾及角色、礼貌和长期信任。', [
        { school: 'confucian_practice', weight: 4 },
      ]),
      option('not_force', '是否没有过度干预', '我先看它是不是顺着局势，而不是强行推进。', [
        { school: 'daoist_wuwei', weight: 4 },
      ]),
      option('leave_room', '是否给变化留下余地', '我会看这个做法是不是把局面锁得太死。', [
        { school: 'daoist_wuwei', weight: 4 },
      ]),
      option('inner_energy', '是否保留真实动力', '我会看这个做法是否还保留人的兴趣、热情和主动性。', [
        { school: 'intuitive_romantic', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q05_method_best_practice',
    title: '生活中的方法',
    prompt: '学习、工作和亲密关系都可以总结出更合适的做法，而不是完全依赖临场感觉。',
    dimensionFocus: ['methodology'],
    agreeWeights: [{ school: 'pragmatic_method', weight: 2 }],
    disagreeWeights: [{ school: 'intuitive_romantic', weight: 1 }],
  }),
  likertQuestion({
    id: 'q06_method_after_failure',
    title: '失败后的第一反应',
    prompt: '如果一件事没有达到预期，我的第一反应通常是检查方法哪里需要调整。',
    dimensionFocus: ['methodology'],
    agreeWeights: [{ school: 'pragmatic_method', weight: 2 }],
    disagreeWeights: [{ school: 'daoist_wuwei', weight: 1 }],
  }),
  likertQuestion({
    id: 'q07_method_no_general_rule',
    title: '通用规则',
    prompt: '遇到复杂场景时，我通常不会先套固定流程，而会先看具体对象、时机和分寸。',
    dimensionFocus: ['methodology'],
    agreeWeights: [{ school: 'aristotelian_phronesis', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q08_method_role_order',
    title: '关系中的做法',
    prompt: '在师生、亲子、上下级等关系里，我会认为不同身份应有相应分寸，比如学生要有学生的态度，负责人要有负责人的样子。',
    dimensionFocus: ['methodology'],
    agreeWeights: [{ school: 'confucian_practice', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q09_method_wait_for_timing',
    title: '时机',
    prompt: '有些问题越急着解决越乱，先减少动作、等待时机，反而更合适。',
    dimensionFocus: ['methodology'],
    agreeWeights: [{ school: 'daoist_wuwei', weight: 2 }],
    disagreeWeights: [{ school: 'pragmatic_method', weight: 1 }],
  }),
  likertQuestion({
    id: 'q10_method_hidden_motive',
    title: '表面理由',
    prompt: '一个人给出的理由即使听起来合理，我也会留意背后是否有恐惧、羞耻或回避。',
    dimensionFocus: ['methodology'],
    agreeWeights: [{ school: 'psychoanalytic_method', weight: 2 }],
    disagreeWeights: [{ school: 'pragmatic_method', weight: 1 }],
  }),
  likertQuestion({
    id: 'q11_method_social_structure',
    title: '个人选择背后的条件',
    prompt: '讨论个人选择时，我会特别注意资源、制度、阶层或性别期待对人的限制。',
    dimensionFocus: ['methodology'],
    agreeWeights: [{ school: 'critical_theory_method', weight: 2 }],
    disagreeWeights: [{ school: 'pragmatic_method', weight: 1 }],
  }),
  {
    id: 'q12_method_conflict_next_step',
    type: 'single',
    title: '发生分歧后',
    prompt: '你和重要的人发生分歧时，你最希望下一步是什么？',
    dimensionFocus: ['methodology'],
    options: [
      option('experiment', '先试一个小方案', '用结果减少争论。', [
        { school: 'pragmatic_method', weight: 4 },
      ]),
      option('define_problem', '先把争论点变成可处理的问题', '确认目标、限制和分歧点，再看下一步怎么做。', [
        { school: 'pragmatic_method', weight: 4 },
      ]),
      option('proportion', '先判断什么说法合适', '考虑场合、关系和表达的分寸。', [
        { school: 'aristotelian_phronesis', weight: 4 },
      ]),
      option('ritual', '先修复关系中的基本礼貌', '让对话回到可以继续的状态。', [
        { school: 'confucian_practice', weight: 4 },
      ]),
      option('pause', '先暂停争论', '不急着得出结论，让局面缓和。', [
        { school: 'daoist_wuwei', weight: 4 },
      ]),
      option('wait_change', '先观察局面会不会自然变化', '有些分歧在情绪过去后会呈现出新的可能。', [
        { school: 'daoist_wuwei', weight: 4 },
      ]),
      option('feeling', '先确认自己真实想怎么说', '如果只急着解决问题，可能会忽略当下真实的感受和方向。', [
        { school: 'intuitive_romantic', weight: 4 },
      ]),
    ],
  },

  // 语言 / 概念观：如何理解话语、词语和表达
  likertQuestion({
    id: 'q13_language_define_words',
    title: '需要说清的词',
    prompt: '听到“关心”“边界”“自由”“安全感”这类词时，我会想先问清它具体指什么。',
    dimensionFocus: ['language'],
    agreeWeights: [{ school: 'analytic_clarification', weight: 2 }],
    disagreeWeights: [{ school: 'phenomenology', weight: 1 }],
  }),
  likertQuestion({
    id: 'q14_language_specificity',
    title: '具体表达',
    prompt: '例如“你很好”“我一直支持你”这类话，如果换成对任何人说都成立，我会觉得它没有真正回应当前这个人。',
    dimensionFocus: ['language'],
    agreeWeights: [{ school: 'analytic_clarification', weight: 2 }],
    disagreeWeights: [{ school: 'pragmatics_rhetoric', weight: 1 }],
  }),
  likertQuestion({
    id: 'q15_language_courtesy',
    title: '礼貌与立场',
    prompt: '我会区分礼貌性表达和真实立场；前者维持互动，后者表达判断。',
    dimensionFocus: ['language'],
    agreeWeights: [{ school: 'pragmatics_rhetoric', weight: 2 }],
    disagreeWeights: [{ school: 'analytic_clarification', weight: 1 }],
  }),
  {
    id: 'q16_language_empathy',
    type: 'single',
    title: '别人说“你不够理解我”',
    prompt: '当别人这样说时，你最想先弄清哪一层意思？',
    dimensionFocus: ['language'],
    options: [
      option('feeling', '他是否希望情绪被认真回应', '也许问题不是事实，而是他的感受没有被重视。', [
        { school: 'phenomenology', weight: 4 },
      ]),
      option('example', '请他举一个具体例子', '先从实际发生的场景进入，而不是停留在概括判断上。', [
        { school: 'phenomenology', weight: 4 },
      ]),
      option('reason', '他是否认为我没有理解理由', '我需要还原他的前提、推理和判断过程。', [
        { school: 'hermeneutics', weight: 4 },
      ]),
      option('definition', '“理解”具体要求什么', '是理解感受、理解理由、认可结论，还是提供帮助？', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('distinguish', '区分“理解”和“同意”', '我可以理解他的理由，但不一定认可他的结论。', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('support', '他是否需要具体行动支持', '这句话可能是在提出一个实际请求。', [
        { school: 'pragmatics_rhetoric', weight: 4 },
      ]),
      option('story', '这句话在他的经历中有什么来龙去脉', '我会先听他怎样讲述这件事。', [
        { school: 'narrativism', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q17_language_definition_or_story',
    type: 'forced_choice',
    title: '理解一个人的选择',
    prompt: '要理解一个人的选择，哪种材料对你更有帮助？',
    dimensionFocus: ['language'],
    options: [
      option('terms', '他使用的概念和判断标准', '例如他把什么叫自由、责任、爱或成功。', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('story', '他的经历和讲述方式', '例如这件事在他的生活故事里处在什么位置。', [
        { school: 'narrativism', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q18_language_context',
    title: '上下文',
    prompt: '同一句“你最近很忙吧”，由普通同事、伴侣或久未联系的朋友说出来，可能分别是寒暄、抱怨或试探。',
    dimensionFocus: ['language'],
    agreeWeights: [{ school: 'hermeneutics', weight: 2 }],
    disagreeWeights: [{ school: 'analytic_clarification', weight: 1 }],
  }),
  likertQuestion({
    id: 'q19_language_speech_action',
    title: '话语的作用',
    prompt: '我会注意一句话是在传递信息，还是在试探、安抚、表态或建立距离。',
    dimensionFocus: ['language'],
    agreeWeights: [{ school: 'pragmatics_rhetoric', weight: 2 }],
    disagreeWeights: [{ school: 'analytic_clarification', weight: 1 }],
  }),
  likertQuestion({
    id: 'q20_language_lived_experience',
    title: '先描述体验',
    prompt: '面对一种说不清的感受，比起先判断它到底算焦虑、委屈还是嫉妒，我更愿意先描述它在身体、场景和时间里怎样出现。',
    dimensionFocus: ['language'],
    agreeWeights: [{ school: 'phenomenology', weight: 2 }],
    disagreeWeights: [{ school: 'analytic_clarification', weight: 1 }],
  }),
  likertQuestion({
    id: 'q21_language_full_story',
    title: '完整故事',
    prompt: '别人讲一件事时，比起先要求他提炼核心观点，我更想听完整经过、转折，以及他如何理解自己在其中的位置。',
    dimensionFocus: ['language'],
    agreeWeights: [{ school: 'narrativism', weight: 2 }],
    disagreeWeights: [{ school: 'analytic_clarification', weight: 1 }],
  }),
  likertQuestion({
    id: 'q22_language_abstract_structure',
    title: '抽象结构',
    prompt: '面对混乱表达，我会自然地把它整理成条件、关系和边界。',
    dimensionFocus: ['language'],
    agreeWeights: [{ school: 'analytic_clarification', weight: 2 }],
    disagreeWeights: [{ school: 'phenomenology', weight: 1 }],
  }),
  {
    id: 'q23_language_vague_word',
    type: 'single',
    title: '一个模糊但重要的词',
    prompt: '别人用了一个含义很重但不清楚的词，你通常会怎么处理？',
    dimensionFocus: ['language'],
    options: [
      option('define', '请他说明具体含义', '先分清这个词包含哪些事实、感受和要求。', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('separate_layers', '把它拆成事实、感受和请求', '同一个词可能同时包含三层内容，我会先分开看。', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('describe', '请他描述具体感受', '先看这个词在他的体验中是什么样。', [
        { school: 'phenomenology', weight: 4 },
      ]),
      option('context', '追问前后背景', '这个词可能要放回关系历史里才明白。', [
        { school: 'hermeneutics', weight: 4 },
      ]),
      option('story', '听完整事件经过', '我会看这个词如何连接起他的故事。', [
        { school: 'narrativism', weight: 4 },
      ]),
      option('function', '看这句话想达到什么效果', '它可能是在请求、提醒、拒绝或施压。', [
        { school: 'pragmatics_rhetoric', weight: 4 },
      ]),
      option('response_needed', '看对方希望我如何回应', '这个词可能不是为了定义，而是为了引出一种互动。', [
        { school: 'pragmatics_rhetoric', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q24_language_safety_boundary',
    type: 'single',
    title: '“安全感”和“边界”',
    prompt: '亲密关系中，对方说“我需要安全感，也希望你有边界”。你最想先做什么？',
    dimensionFocus: ['language'],
    options: [
      option('define', '把两个词具体化', '安全感缺什么？边界指哪些行为？', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('scope', '确认可执行的边界范围', '哪些行为需要调整，哪些仍然属于个人空间。', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('experience', '理解对方的不安来自哪里', '先了解这种不安是怎样发生的。', [
        { school: 'phenomenology', weight: 4 },
      ]),
      option('history', '理解他为什么会这样想', '这个判断可能来自过去经历、关系历史或当前语境。', [
        { school: 'hermeneutics', weight: 4 },
      ]),
      option('request', '弄清这句话想让我做什么', '看对方希望我多做什么、少做什么，或停止做什么。', [
        { school: 'pragmatics_rhetoric', weight: 4 },
      ]),
      option('relation_signal', '看这句话在关系里起什么作用', '它可能是在确认重视程度，也可能是在建立距离。', [
        { school: 'pragmatics_rhetoric', weight: 4 },
      ]),
      option('story', '听对方如何讲述这段关系', '我会先了解对方怎样理解这段关系的变化。', [
        { school: 'narrativism', weight: 4 },
      ]),
    ],
  },

  // 道德基座：如何理解真实、尊重、照顾和责任
  likertQuestion({
    id: 'q25_ethics_truth_info',
    title: '真实信息',
    prompt: '真诚的重要原因之一，是让对方基于真实信息做自己的判断。',
    dimensionFocus: ['ethics'],
    agreeWeights: [{ school: 'kantian_ethics', weight: 2 }],
    disagreeWeights: [{ school: 'care_ethics', weight: 1 }],
  }),
  {
    id: 'q26_ethics_why_not_lie',
    type: 'forced_choice',
    title: '不真诚的问题',
    prompt: '如果只能选一个，你认为不真诚最主要的问题是什么？',
    dimensionFocus: ['ethics'],
    options: [
      option('autonomy', '剥夺了对方判断的基础', '对方会在错误信息上做决定。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('consequence', '通常会造成更坏后果', '信任受损，修复成本变高，损失可能扩大。', [
        { school: 'utilitarian_ethics', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q27_ethics_consequence',
    title: '看后果',
    prompt: '评价一个道德选择时，我最关心它实际减少了多少伤害、带来了多少改善，而不是看它是否严格遵守某些道德原则。',
    dimensionFocus: ['ethics'],
    agreeWeights: [{ school: 'utilitarian_ethics', weight: 2 }],
    disagreeWeights: [{ school: 'kantian_ethics', weight: 1 }],
  }),
  {
    id: 'q28_ethics_hard_truth',
    type: 'single',
    title: '难以承受的真相',
    prompt: '你知道一个真相会影响朋友的选择，但也会让他很难受。你更倾向怎么做？',
    dimensionFocus: ['ethics'],
    options: [
      option('tell', '尽量清楚地告诉他', '他有权知道影响自己选择的信息。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('no_hide_key', '不隐瞒关键事实', '表达可以谨慎，但关键事实不能被我替他过滤掉。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('timing', '先判断时机和表达方式', '信息重要，但说法和时机也重要。', [
        { school: 'virtue_ethics', weight: 4 },
      ]),
      option('capacity', '先照顾他的承受能力', '如果对方当前状态很脆弱，直接说未必负责。', [
        { school: 'care_ethics', weight: 4 },
      ]),
      option('support_ready', '先确认他身边有没有支持', '如果必须说，我会先确认他之后有人可以商量或求助。', [
        { school: 'care_ethics', weight: 4 },
      ]),
      option('harm', '选择伤害最小的方式', '我会比较不同做法的长期后果。', [
        { school: 'utilitarian_ethics', weight: 4 },
      ]),
      option('relation', '考虑谁来说、在哪说', '身份、场合和关系位置会影响这件事是否合适。', [
        { school: 'confucian_ethics', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q29_ethics_character',
    type: 'forced_choice',
    title: '长期品格与关键选择',
    prompt: '判断一个人是否可靠时，下面哪种看法更接近你？',
    dimensionFocus: ['ethics'],
    options: [
      option('whole_character', '要放回长期表现里看', '我会看他的长期习惯、稳定品格和一贯处理事情的方式，不轻易用一次选择概括整个人。', [
        { school: 'virtue_ethics', weight: 4 },
      ]),
      option('veto_choice', '某些选择可以构成底线判断', '如果某个选择触及严重的欺骗、伤害或不尊重，即使听过解释，也可能足以改变我对这个人的判断。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q30_ethics_ritual_trust',
    title: '关系中的信任',
    prompt: '在师生、亲子、长幼或长期合作关系里，合乎身份的礼貌、守约和分寸，是维持信任的重要部分。',
    dimensionFocus: ['ethics'],
    agreeWeights: [{ school: 'confucian_ethics', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q31_ethics_value_judgment',
    title: '价值词的风险',
    prompt: '“成熟”“独立”“真诚”这类词，有时会被用来要求别人服从某种标准。',
    dimensionFocus: ['ethics', 'methodology'],
    agreeWeights: [{ school: 'critical_theory_method', weight: 2 }],
    disagreeWeights: [],
  }),
  {
    id: 'q32_ethics_truth_or_care',
    type: 'forced_choice',
    title: '判断权与承受力',
    prompt: '真实信息和对方承受能力发生冲突时，你更接近哪种判断？',
    dimensionFocus: ['ethics'],
    options: [
      option('autonomy', '不能长期替对方决定是否知道', '承受力重要，但我没有资格替对方决定哪些信息会影响他的人生选择。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('capacity', '先保护对方当前的承受能力', '在资源不足时，知道更多未必能带来更好的行动。', [
        { school: 'care_ethics', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q33_ethics_broken_promise',
    type: 'single',
    title: '失约后的修复重点',
    prompt: '如果你失约了，你认为修复这件事最应该优先处理哪一层？',
    dimensionFocus: ['ethics'],
    options: [
      option('explain', '如实说明原因', '对方需要真实信息进行判断。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('repair', '补偿实际损失', '重点是减少失约造成的后果。', [
        { school: 'utilitarian_ethics', weight: 4 },
      ]),
      option('future', '用后续稳定行为恢复信任', '一次解释不够，关键是长期可靠。', [
        { school: 'virtue_ethics', weight: 4 },
      ]),
      option('feeling', '认真回应对方的失望', '修复不只是交代事实，也要处理受伤感。', [
        { school: 'care_ethics', weight: 4 },
      ]),
      option('manner', '用合适的方式正式道歉', '道歉的场合、语气和位置感也很重要。', [
        { school: 'confucian_ethics', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q34_ethics_feedback_friend',
    type: 'single',
    title: '给朋友反馈',
    prompt: '朋友问你他的作品怎么样，你觉得问题明显。你通常会怎么说？',
    dimensionFocus: ['ethics'],
    options: [
      option('direct', '明确说明关键问题', '表达方式可以尊重对方，但我不会把会影响判断的关键问题说成没问题。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('result', '先问他希望达到什么效果', '不同目标需要不同反馈。', [
        { school: 'utilitarian_ethics', weight: 4 },
      ]),
      option('character', '从长期成长角度反馈', '我会说哪些问题如果长期保留，会影响他的能力和习惯。', [
        { school: 'virtue_ethics', weight: 4 },
      ]),
      option('support', '先肯定再谈问题', '我会保护对方继续改进的动力。', [
        { school: 'care_ethics', weight: 4 },
      ]),
      option('voice', '看他是否表达出自己的判断', '技术之外，我更关心他有没有自己的价值选择。', [
        { school: 'nietzschean_creation', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q35_ethics_apology',
    type: 'forced_choice',
    title: '道歉重点',
    prompt: '你更认可哪一种道歉？',
    dimensionFocus: ['ethics'],
    options: [
      option('principle', '清楚承认自己哪里错了', '重点是承担事实和原则上的责任。', [
        { school: 'kantian_ethics', weight: 3 },
        { school: 'virtue_ethics', weight: 1 },
      ]),
      option('repair', '让对方的损失或受伤得到修复', '重点不是说得漂亮，而是让关系和后果真的改善。', [
        { school: 'care_ethics', weight: 2 },
        { school: 'utilitarian_ethics', weight: 2 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q36_ethics_create_value',
    title: '不只沿用外部标准',
    prompt: '我不愿意只因为外界说某种生活更正确就照做；重要选择需要由自己确认其价值，并承担相应后果。',
    dimensionFocus: ['ethics'],
    agreeWeights: [{ school: 'nietzschean_creation', weight: 2 }],
    disagreeWeights: [],
  }),

  // 人生观 / 主体观：如何理解自我、关系和承担
  likertQuestion({
    id: 'q37_subject_choice_cost',
    title: '选择和代价',
    prompt: '不同活法不一定有高低，但每种活法都要承担相应代价。',
    dimensionFocus: ['subject'],
    agreeWeights: [{ school: 'existentialism', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q38_subject_no_choice',
    title: '“我没办法”',
    prompt: '成年人说“我没办法，我就是这样”时，我会怀疑其中可能有逃避选择的成分。',
    dimensionFocus: ['subject'],
    agreeWeights: [{ school: 'existentialism', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q39_subject_stable_nature',
    title: '稳定倾向',
    prompt: '与其说人主要通过选择改变自己，不如说人首先要识别较稳定的气质、天分和适配环境。',
    dimensionFocus: ['subject'],
    agreeWeights: [{ school: 'essentialism', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q40_subject_observe_desire',
    title: '观察欲望',
    prompt: '强烈想要某件事时，我更愿意把它看成一个会变化的心理现象：它如何生起、停留、减弱，而不是立刻追问它背后藏着哪段旧经验或防御。',
    dimensionFocus: ['subject'],
    agreeWeights: [{ school: 'buddhist_no_self', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q41_subject_control_boundary',
    title: '可控范围',
    prompt: '面对他人的评价、已经发生的事或无法改变的限制，我会先把它们从“我能负责的判断和行动”里分出去，避免把不可控结果都揽到自己身上。',
    dimensionFocus: ['subject'],
    agreeWeights: [{ school: 'stoicism', weight: 2 }],
    disagreeWeights: [],
  }),
  {
    id: 'q41b_subject_control_choice',
    type: 'forced_choice',
    title: '外在评价和选择',
    prompt: '面对强烈的外在评价或无法改变的限制，你更接近哪种反应？',
    dimensionFocus: ['subject'],
    options: [
      option('control_boundary', '先把不可控因素放回外部', '他人的评价和最终结果不完全由我控制，我更关注自己能负责的判断、态度和行动。', [
        { school: 'stoicism', weight: 4 },
      ]),
      option('situated_choice', '承认限制中仍有自己的选择', '外界压力确实存在，但我仍要承认自己如何回应它，并承担这个回应带来的后果。', [
        { school: 'existentialism', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q42_subject_recognition',
    title: '被承认',
    prompt: '一个人如何成为自己，很大程度上取决于他如何被回应、被挑战和被承认。',
    dimensionFocus: ['subject'],
    agreeWeights: [{ school: 'hegelian_recognition', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q43_subject_role_maturity',
    title: '角色中的成熟',
    prompt: '子女、学生、老师、负责人等身份各有应尽的分寸和责任；人在这些角色中尽到本分，也是在形成自己。',
    dimensionFocus: ['subject'],
    agreeWeights: [{ school: 'confucian_role_subject', weight: 2 }],
    disagreeWeights: [],
  }),
  {
    id: 'q44_subject_change_self',
    type: 'single',
    title: '改变长期模式',
    prompt: '如果你想改变一个长期困扰自己的模式，最自然的入口是什么？',
    dimensionFocus: ['subject'],
    options: [
      option('choose', '承认自己可以做不同选择', '从新的行动和承担开始。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('own_cost', '承认旧模式也有自己的收益', '先承认自己从旧模式中得到过什么，再决定是否改变。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('fit', '寻找更适合自己的环境', '问题也许来自长期不匹配。', [
        { school: 'essentialism', weight: 4 },
      ]),
      option('observe', '观察这个“我就是这样”如何形成', '先松动固定的自我标签。', [
        { school: 'buddhist_no_self', weight: 4 },
      ]),
      option('less_identity', '把标签当成临时描述', '不把“我就是这样”当成固定自我，而是看它在不同条件下如何变化。', [
        { school: 'buddhist_no_self', weight: 4 },
      ]),
      option('control', '训练自己能控制的部分', '减少对外部评价和不可控事件的消耗。', [
        { school: 'stoicism', weight: 4 },
      ]),
      option('relation', '进入能回应自己的关系', '有些改变需要新的反馈和承认。', [
        { school: 'hegelian_recognition', weight: 4 },
      ]),
      option('role', '重新理解自己的责任位置', '改变也可能来自角色和责任的调整。', [
        { school: 'confucian_role_subject', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q45_subject_paper',
    type: 'single',
    title: '选择一条生活路线',
    prompt: '如果要选择一条职业或生活路线，你最先看重什么？',
    dimensionFocus: ['subject'],
    options: [
      option('fit', '是否符合自己的长期倾向', '我会先看它是否适合我的气质、能力和生活节奏。', [
        { school: 'essentialism', weight: 4 },
      ]),
      option('choice', '是否是我愿意承担的选择', '即使别人不理解，我也要承认这是我的选择和代价。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('recognition', '是否能进入有回应的关系', '我会看这条路是否能让我被看见、被挑战，也能回应他人。', [
        { school: 'hegelian_recognition', weight: 4 },
      ]),
      option('role', '是否合乎自己的角色责任', '我会看它是否对得起家庭、师承、组织或长期关系中的责任。', [
        { school: 'confucian_role_subject', weight: 4 },
      ]),
      option('control', '是否在可控制范围内稳定推进', '我会先看哪些部分能由自己负责，哪些不必强求。', [
        { school: 'stoicism', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q46_subject_label',
    type: 'single',
    title: '别人给你的标签',
    prompt: '别人说“你就是这种人”时，你更接近哪种反应？',
    dimensionFocus: ['subject'],
    options: [
      option('check_reality', '先核对他说中了哪些事实', '我会看他观察到的长期行为是否真实，再决定这是不是我想继续成为的样子。', [
        { school: 'essentialism', weight: 2 },
        { school: 'existentialism', weight: 2 },
      ]),
      option('not_fixed', '把标签当成暂时概括', '它可以描述某个阶段的我，但不等于一个固定不变的自我。', [
        { school: 'buddhist_no_self', weight: 4 },
      ]),
      option('choose_future', '决定是否继续成为这样的人', '即使这个标签说中了一部分，我仍要选择是否继续按这个模式生活。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('recognition', '这说明他如何看待我', '我会在意这个标签背后，我在这段关系里被怎样承认。', [
        { school: 'hegelian_recognition', weight: 4 },
      ]),
      option('role', '先看这个评价来自什么关系位置', '长辈、老师、同事或伴侣说这句话，分量和含义不一样。', [
        { school: 'confucian_role_subject', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q47_subject_self_relation',
    type: 'single',
    title: '成为自己',
    prompt: '谈到“成为自己”，你更接近哪种说法？',
    dimensionFocus: ['subject'],
    options: [
      option('choice', '最终要自己选择并承担', '别人可以影响我，但不能替我生活。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('recognition', '人在相互承认中形成自己', '我需要在真实关系中被回应、被挑战，也承认他人。', [
        { school: 'hegelian_recognition', weight: 4 },
      ]),
      option('role', '人在角色责任中形成自己', '子女、学生、伴侣、负责人等角色里的责任，本来就是自我的一部分。', [
        { school: 'confucian_role_subject', weight: 4 },
      ]),
      option('control', '不把外部评价全揽到自己身上', '无论别人是否承认我，我先守住自己能控制的判断、行动和边界。', [
        { school: 'stoicism', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q48_subject_desire',
    type: 'single',
    title: '强烈想要',
    prompt: '当你非常想要某件事时，你更容易怎样理解这个“想要”？',
    dimensionFocus: ['subject'],
    options: [
      option('signal', '先保护这股强烈感受', '我会把它当作生命力和方向感的信号，不急着分析它从哪里来。', [
        { school: 'intuitive_romantic', weight: 4 },
      ]),
      option('cost', '它是一种需要承担代价的选择', '想要本身不是问题，关键是我是否认这个代价。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('arise', '它是会变化的心理活动', '我会先看它怎样出现、增强和减弱。', [
        { school: 'buddhist_no_self', weight: 4 },
      ]),
      option('stable_fit', '它可能说明我和某类生活更适配', '强烈想要有时反映长期稳定的偏好和天性。', [
        { school: 'essentialism', weight: 4 },
      ]),
      option('old_pattern_choice', '它可能来自旧经验，但仍要决定是否承担', '我会看这个想要是否由旧缺口或防御推动，同时判断自己要不要继续按它行动。', [
        { school: 'psychoanalytic_method', weight: 3 },
        { school: 'existentialism', weight: 1 },
      ]),
      option('role', '要放回角色和礼的分寸中看', '想要不等于可以做，还要看自己作为子女、伴侣、学生或负责人的位置。', [
        { school: 'confucian_role_subject', weight: 4 },
      ]),
    ],
  },

  // 认识论：如何处理信息、证据、不确定性和解释
  likertQuestion({
    id: 'q49_ep_truth_needed',
    title: '影响行动的真相',
    prompt: '如果一个真相会影响我的判断和行动，即使不舒服，我也倾向于知道。',
    dimensionFocus: ['epistemology'],
    agreeWeights: [{ school: 'realism_truth_first', weight: 2 }],
    disagreeWeights: [],
  }),
  {
    id: 'q50_ep_truth_or_stability',
    type: 'forced_choice',
    title: '真实与稳定',
    prompt: '真实信息会破坏一个让人暂时稳定的解释时，你更接近哪边？',
    dimensionFocus: ['epistemology'],
    options: [
      option('truth', '只要影响行动，就应尽量面对真实信息', '长期建立在误解上风险更高。', [
        { school: 'realism_truth_first', weight: 4 },
      ]),
      option('reality_constraint', '先承认现实限制', '即使暂时难受，也要知道哪些条件是真实存在的。', [
        { school: 'realism_truth_first', weight: 4 },
      ]),
      option('stability', '先保留能维持稳定的解释', '有些阶段，人需要先有资源继续生活。', [
        { school: 'comforting_narrative', weight: 4 },
      ]),
      option('later_truth', '等有处理能力后再面对', '不是否认真实，而是把知道的时机往后放。', [
        { school: 'strategic_not_knowing', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q51_ep_not_ask',
    title: '暂时不追问',
    prompt: '如果我暂时没有能力处理某些信息，先不查、先不问，也可能是合理选择，而不是所有重要信息都必须尽早知道。',
    dimensionFocus: ['epistemology'],
    agreeWeights: [{ school: 'strategic_not_knowing', weight: 2 }],
    disagreeWeights: [{ school: 'realism_truth_first', weight: 1 }],
  }),
  likertQuestion({
    id: 'q52_ep_hold_judgment',
    title: '保留判断',
    prompt: '一个解释即使听起来完整、有感染力，我也会先保留判断，等待更多证据。',
    dimensionFocus: ['epistemology'],
    agreeWeights: [{ school: 'skepticism', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q53_ep_frame',
    title: '事实的意义',
    prompt: '同样是“一个人很少回消息”，在不同关系、约定和群体习惯里，可能代表冷淡、忙碌、边界感或沟通风格差异。',
    dimensionFocus: ['epistemology'],
    agreeWeights: [{ school: 'constructivism', weight: 2 }],
    disagreeWeights: [],
  }),
  likertQuestion({
    id: 'q54_ep_stability',
    title: '心理稳定',
    prompt: '在某些阶段，心理稳定和关系维持，比知道全部真实情况更重要。',
    dimensionFocus: ['epistemology'],
    agreeWeights: [{ school: 'comforting_narrative', weight: 2 }],
    disagreeWeights: [{ school: 'realism_truth_first', weight: 1 }],
  }),
  {
    id: 'q55_ep_thinking_domains',
    type: 'single',
    title: '分析和确认的方式',
    prompt: '面对一个需要判断真伪或意义的问题，你更常怎样分配分析和确认的精力？',
    dimensionFocus: ['epistemology'],
    options: [
      option('truth_relevant', '先确认它是否影响判断', '只要一个信息会改变判断或行动，我就倾向于查清它是否真实。', [
        { school: 'realism_truth_first', weight: 4 },
      ]),
      option('evidence_gap', '优先核对证据和来源', '我更愿意把精力放在核对来源、寻找证据和确认不确定性上。', [
        { school: 'skepticism', weight: 3 },
        { school: 'realism_truth_first', weight: 1 },
      ]),
      option('action', '优先看它是否改变行动', '如果不影响做法，我不一定投入太多分析。', [
        { school: 'pragmatic_epistemology', weight: 4 },
      ]),
      option('frame', '优先比较解释框架', '我会想知道同一事实为什么在不同群体中有不同意义。', [
        { school: 'constructivism', weight: 4 },
      ]),
      option('not_all', '先判断是否值得继续追问', '维持生活节奏和情绪稳定也很重要。', [
        { school: 'comforting_narrative', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q56_ep_truth_test',
    type: 'forced_choice',
    title: '怎样确认一个说法',
    prompt: '面对一个说法，你更看重哪种检验方式？',
    dimensionFocus: ['epistemology'],
    options: [
      option('evidence', '它是否符合证据和现实约束', '能不能解释事实，能不能承受反例。', [
        { school: 'realism_truth_first', weight: 4 },
      ]),
      option('doubt', '证据是否足够排除误判', '我会先看来源、反例和不确定性。', [
        { school: 'skepticism', weight: 4 },
      ]),
      option('works', '它是否能帮助解决问题', '如果不能改变任何行动，我会保留距离。', [
        { school: 'pragmatic_epistemology', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q57_ep_forwarded_claim',
    type: 'single',
    title: '看到有冲击力的说法',
    prompt: '朋友转发一条很有冲击力的观点，你最先做什么？',
    dimensionFocus: ['epistemology'],
    options: [
      option('source', '查来源和证据', '先看信息是否可靠。', [
        { school: 'skepticism', weight: 3 },
        { school: 'realism_truth_first', weight: 1 },
      ]),
      option('counterexample', '先找反例或限制条件', '越有冲击力的说法，越要看它解释不了什么。', [
        { school: 'skepticism', weight: 4 },
      ]),
      option('reality', '看它能否解释现实情况', '在来源之外，我还会看它是否能解释已知事实、反复现象和现实限制。', [
        { school: 'realism_truth_first', weight: 4 },
      ]),
      option('action', '问它会影响什么行动', '如果不影响行动，不一定立刻投入很多精力。', [
        { school: 'pragmatic_epistemology', weight: 4 },
      ]),
      option('test_use', '看它能否指导下一步行动', '如果不能帮助决策，我会把它先放在一边。', [
        { school: 'pragmatic_epistemology', weight: 4 },
      ]),
      option('frame', '看它在哪个群体中传播', '同一观点在不同群体中可能有不同意义。', [
        { school: 'constructivism', weight: 4 },
      ]),
      option('stability', '看是否需要先保持判断稳定', '如果信息太混乱，我会先避免被冲击性说法带着走。', [
        { school: 'strategic_not_knowing', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q58_ep_self_deception',
    title: '舒服的解释',
    prompt: '当一个解释让我立刻觉得“这证明我没错”时，我会更谨慎。',
    dimensionFocus: ['epistemology'],
    agreeWeights: [{ school: 'skepticism', weight: 2 }],
    disagreeWeights: [],
  }),
  {
    id: 'q59_ep_consensus',
    type: 'single',
    title: '很多人都同意',
    prompt: '如果很多人都同意一个说法，你更倾向怎么看？',
    dimensionFocus: ['epistemology'],
    options: [
      option('evidence', '仍然要看证据', '人数多不等于说法可靠。', [
        { school: 'skepticism', weight: 4 },
      ]),
      option('reality', '把它当作待验证的现实线索', '广泛共识不等于证据，但可能提示某些现实压力或反复经验，需要再核对。', [
        { school: 'realism_truth_first', weight: 4 },
      ]),
      option('community', '它说明这个群体有共同解释框架', '我会看这个框架如何形成。', [
        { school: 'constructivism', weight: 4 },
      ]),
      option('useful', '它是否在实践中有用', '如果一个共识能稳定解决问题，我会重视它的实际效果。', [
        { school: 'pragmatic_epistemology', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q60_ep_standard_resource',
    title: '被称作“更好”的标准',
    prompt: '某些被称作“更好”的生活方式，可能只是特定资源、教育和圈层偏好的产物。',
    dimensionFocus: ['epistemology', 'methodology'],
    agreeWeights: [{ school: 'critical_theory_method', weight: 2 }],
    disagreeWeights: [],
  }),

  // 来自 article-3-body.html：主体性、吸引和关系
  {
    id: 'q61_article_attraction_person',
    type: 'single',
    title: '被一个人吸引',
    prompt: '当你被一个人的外貌、能力、思想、审美或生活方式吸引时，你最在意哪一点？',
    dimensionFocus: ['ethics'],
    options: [
      option('whole_person', '不要把对方缩成某个属性', '无论从哪一点开始吸引，都不能把对方只当成好看、有用、聪明或有资源的人。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('care_boundary', '靠近时要顾及对方承受力', '我会在意自己的欣赏或靠近是否给对方造成压力。', [
        { school: 'care_ethics', weight: 4 },
      ]),
      option('shared_value', '看彼此珍视的东西是否相容', '吸引不只看对方有什么，还要看他的价值方向是否能和我相遇。', [
        { school: 'nietzschean_creation', weight: 4 },
      ]),
    ],
  },
  likertQuestion({
    id: 'q61b_article_value_projection',
    title: '吸引中的理想投射',
    prompt: '当我因为一个人的思想、审美或生活方式而被吸引时，我会提醒自己：这可能包含我对某种理想生活的投射，而不只是对这个人的直接了解。',
    dimensionFocus: ['methodology'],
    agreeWeights: [
      { school: 'critical_theory_method', weight: 1.5 },
      { school: 'psychoanalytic_method', weight: 1 },
    ],
    disagreeWeights: [],
  }),
  {
    id: 'q62_article_subjectivity_limits',
    type: 'single',
    title: '面对自己的限制',
    prompt: '如果你发现自己有一个很难改变的限制，例如敏感、拖延、能力边界或家庭条件，你更接近哪种理解？',
    dimensionFocus: ['subject'],
    options: [
      option('choose_with_limits', '看见限制，然后选择如何带着它生活', '我不否认事实，也不把事实当成全部命运，而是在其中选择并承担。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('fit_boundary', '先承认我就是这样', '我会判断这是不是长期气质、天赋或适配方式的一部分。', [
        { school: 'essentialism', weight: 4 },
      ]),
      option('control_part', '区分可控和不可控部分', '不可控的先接受，可训练的再训练。', [
        { school: 'stoicism', weight: 4 },
      ]),
      option('less_self_grip', '不要把它固定成“我就是这样”', '我会观察这个自我标签怎样出现和变化。', [
        { school: 'buddhist_no_self', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q63_article_specific_response',
    type: 'single',
    title: '具体的看见',
    prompt: '在重要关系里，对方问“你到底怎么看我？”你更认可哪种回答？',
    dimensionFocus: ['language'],
    options: [
      option('specific_judgment', '说出不可替换的具体判断', '比如指出对方哪种能力、习惯或表达方式如何影响了你。', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('relation_function', '先看这句话需要完成什么关系动作', '对方可能不是要评价，而是在确认关系、位置或安全感。', [
        { school: 'pragmatics_rhetoric', weight: 4 },
      ]),
      option('life_story', '放回对方的经历里理解', '我会结合他的过往、变化和自我讲述来回应。', [
        { school: 'narrativism', weight: 4 },
      ]),
      option('lived_detail', '先回应此刻的具体感受', '我会描述此刻我实际感受到的对方，而不是给一个概括标签。', [
        { school: 'phenomenology', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q64_article_leading_relation',
    type: 'single',
    title: '共同安排中的位置',
    prompt: '两个人一起安排旅行、聚会或长期计划时，你更常接近哪种角色？',
    dimensionFocus: ['subject'],
    options: [
      option('initiator', '发起方向的人', '我通常会先说想怎么做，并承担组织、协调和结果不理想时的调整。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('rotating_lead', '轮流主导的人', '对方有清晰愿望时我愿意进入他的安排；轮到我有想法时，也希望对方认真参与。', [
        { school: 'hegelian_recognition', weight: 4 },
      ]),
      option('co_editor', '补充和修正的人', '我不一定最先定方向，但会把遗漏的信息、现实限制和双方感受带进计划，让它变成两个人都能参与的方案。', [
        { school: 'hegelian_recognition', weight: 3 },
        { school: 'existentialism', weight: 1 },
      ]),
      option('boundary_keeper', '守住自己位置的人', '我可以配合对方的安排，但会明确哪些事需要征得我的同意，哪些不能替我决定。', [
        { school: 'existentialism', weight: 3 },
        { school: 'hegelian_recognition', weight: 1 },
      ]),
    ],
  },
  {
    id: 'q65_love_conflict_priority',
    type: 'single',
    title: '亲密关系里的争论',
    prompt: '和伴侣在一件小到中等重要的事上有分歧，而且继续争论很可能让对方难过时，你更接近哪种判断？',
    dimensionFocus: ['ethics'],
    options: [
      option('protect_feeling', '先减少对方受伤', '如果争论的收益不大，我会优先让关系少受伤，之后再找机会沟通。', [
        { school: 'care_ethics', weight: 4 },
      ]),
      option('truthful_choice', '还是要把理由和事实说清楚', '我可以放缓语气，但不希望对方在缺少真实信息的情况下做判断。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('weigh_outcome', '比较争论和让步的后果', '我会看继续争论能解决多少问题、会造成多少消耗，再决定是否让一步。', [
        { school: 'utilitarian_ethics', weight: 4 },
      ]),
      option('character_proportion', '看这次让步是否合乎分寸', '我会判断这是不是成熟、宽厚的处理，还是在回避该承担的沟通。', [
        { school: 'virtue_ethics', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q66_love_argument_not_win_loss',
    type: 'single',
    title: '争论不是输赢',
    prompt: '如果把亲密关系中的争论理解成“吵赢或吵输”，你更接近哪种看法？',
    dimensionFocus: ['subject'],
    options: [
      option('mutual_subjects', '关系不该变成一方扛着另一方走', '我更在意双方都能表达、参与和修正，而不是把一个人变成胜者、另一个人变成被带着走的人。', [
        { school: 'hegelian_recognition', weight: 4 },
      ]),
      option('chosen_yielding', '让一步也需要承认为自己的选择', '如果我选择让步，我也需要知道自己在承担什么，而不是事后把它说成完全没有办法。', [
        { school: 'existentialism', weight: 4 },
      ]),
      option('partner_role', '伴侣位置里有需要顾全的分寸', '在重要关系中，有些退让、照顾和维护长期信任，是我理解的伴侣责任。', [
        { school: 'confucian_role_subject', weight: 4 },
      ]),
      option('no_default_sacrifice', '退让不能变成默认牺牲', '我可以在某件事上让一步，但不希望关系长期变成一方总是决定、另一方总是吞下去。', [
        { school: 'hegelian_recognition', weight: 2 },
        { school: 'existentialism', weight: 2 },
      ]),
    ],
  },
  {
    id: 'q67_love_when_reasoning_stalls',
    type: 'single',
    title: '讲不明白的时候',
    prompt: '亲密关系里一件事反复沟通仍说不清，你通常最想先弄清什么？',
    dimensionFocus: ['language'],
    options: [
      option('exact_disagreement', '到底是哪一个判断不同', '我会先确认双方是在事实、定义、需求还是结论上不同。', [
        { school: 'analytic_clarification', weight: 4 },
      ]),
      option('relation_function', '这次表达在关系里起什么作用', '我会看对方是在提出主张、寻求确认、表达不安，还是希望我改变具体行为。', [
        { school: 'pragmatics_rhetoric', weight: 4 },
      ]),
      option('shared_history', '这件事放在双方经历里是什么意思', '我会结合以前类似争执、关系习惯和当时处境来理解这句话。', [
        { school: 'hermeneutics', weight: 4 },
      ]),
      option('full_account', '让对方完整说出经过和感受', '我会先听他怎样组织这件事的前因后果，再判断该回应什么。', [
        { school: 'narrativism', weight: 4 },
      ]),
      option('present_experience', '先描述此刻实际感受到的东西', '我会尽量说清现在的委屈、紧张、心疼或抗拒具体是什么，而不是急着定性。', [
        { school: 'phenomenology', weight: 4 },
      ]),
    ],
  },
  {
    id: 'q68_relationship_principle_emotion_gap',
    type: 'single',
    title: '冲突现场的优先顺序',
    prompt:
      '亲密关系出现分歧，对方明显难过，而你也有自己的理由或边界需要表达。此刻你更常接近哪种处理？',
    dimensionFocus: ['ethics'],
    options: [
      option('protect_first', '先照顾对方的承受力', '我会先减少对方当下的难受，等情绪过去后再看要不要继续谈。', [
        { school: 'care_ethics', weight: 4 },
      ]),
      option('truth_boundary_first', '仍然把事实和边界说清楚', '我会尽量放缓语气，但不会因为对方难过就跳过真实信息或自己不能接受的部分。', [
        { school: 'kantian_ethics', weight: 4 },
      ]),
      option('cost_first', '先判断继续争论的代价', '如果坚持能解决关键问题，我会继续；如果只会扩大伤害，我会先停。', [
        { school: 'utilitarian_ethics', weight: 4 },
      ]),
      option('proportion_first', '看怎样处理更有分寸', '我会判断此刻适合坚持、让步、暂停还是换个时间说，不把任何一种反应固定成唯一正确。', [
        { school: 'virtue_ethics', weight: 4 },
      ]),
    ],
  },
]

export type QuestionId = (typeof questions)[number]['id']
export type AnswerMap = Record<string, string>
