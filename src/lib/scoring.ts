import { dimensions, schoolById, schools } from '../data/schools'
import { questions, type AnswerMap } from '../data/questions'
import type { AnswerOption, DimensionId, Question, School, SchoolId } from '../data/types'

export interface SchoolScore {
  school: School
  rawScore: number
  minPossible: number
  maxPossible: number
  percentage: number
  isCovered: boolean
}

export interface DimensionResult {
  dimensionId: DimensionId
  dimensionName: string
  description: string
  summary: string
  topSchools: SchoolScore[]
  allSchools: SchoolScore[]
}

export interface FrictionResult {
  source: School
  target: School
  reason: string
}

export interface CorrectionModuleResult {
  id: 'psychoanalytic_method' | 'critical_theory_method'
  label: string
  score: SchoolScore
  influence: string
}

export interface ScoringResult {
  answeredCount: number
  schoolScores: SchoolScore[]
  dimensionResults: DimensionResult[]
  globalTopSchools: SchoolScore[]
  correctionModules: CorrectionModuleResult[]
  strengths: string[]
  blindspots: string[]
  communicationStyles: string[]
  frictions: FrictionResult[]
  profile: string
  summaryText: string
}

const correctionSchoolIds = ['psychoanalytic_method', 'critical_theory_method'] as const

const profileSuffixByDimension: Record<DimensionId, string> = {
  methodology: '方法',
  language: '语言观',
  ethics: '伦理',
  subject: '主体观',
  epistemology: '认识论',
}

const frictionReasons: Partial<Record<`${SchoolId}:${SchoolId}`, string>> = {
  'analytic_clarification:narrativism': '一个偏向把词说准，一个偏向保留完整故事和氛围。',
  'analytic_clarification:phenomenology': '一个偏向定义和边界，一个偏向先停留在当下经验。',
  'realism_truth_first:comforting_narrative': '一个优先面对真实信息，一个优先保护心理稳定和关系连续。',
  'realism_truth_first:strategic_not_knowing': '一个倾向尽早知道，一个倾向有意识地保留信息留白。',
  'kantian_ethics:care_ethics': '一个强调判断主体和原则，一个强调具体承受力和照料时机。',
  'kantian_ethics:pragmatics_rhetoric': '一个偏向直接诚实，一个偏向看表达在关系中产生的效果。',
  'pragmatic_method:daoist_wuwei': '一个偏向试错和改进，一个偏向等待时机、减少干预。',
  'pragmatic_method:intuitive_romantic': '一个偏向目标反馈，一个偏向生命感和不可完全解释的方向。',
  'existentialism:confucian_role_subject': '一个强调个人选择和代价，一个强调角色、关系和长期责任。',
  'nietzschean_creation:confucian_ethics': '一个强调自我创造价值，一个强调礼、信、义和关系秩序。',
  'critical_theory_method:essentialism': '一个警惕标准背后的结构，一个相信稳定本质和适配方式。',
  'stoicism:hegelian_recognition': '一个强调可控边界，一个强调人在承认关系中成形。',
  'skepticism:narrativism': '一个警惕故事过顺，一个依靠叙事组织经验。',
  'constructivism:realism_truth_first': '一个看解释框架，一个强调事实约束和真相优先。',
}

const scoreOptionForSchool = (option: AnswerOption, schoolId: SchoolId) =>
  option.weights
    .filter((weight) => weight.school === schoolId)
    .reduce((total, weight) => total + weight.weight, 0)

const getSelectedOption = (question: Question, answers: AnswerMap) =>
  question.options.find((option) => option.id === answers[question.id])

const clampPercent = (value: number) => Math.max(0, Math.min(100, Math.round(value)))

const sortScores = (scores: SchoolScore[]) =>
  [...scores].sort((a, b) => {
    if (b.percentage !== a.percentage) {
      return b.percentage - a.percentage
    }

    return b.rawScore - a.rawScore
  })

const uniqueLimit = (items: string[], limit: number) => {
  const seen = new Set<string>()
  const result: string[] = []

  items.forEach((item) => {
    if (seen.has(item) || result.length >= limit) {
      return
    }

    seen.add(item)
    result.push(item)
  })

  return result
}

const buildDimensionSummary = (dimensionName: string, topSchools: SchoolScore[]) => {
  const top = topSchools.filter((score) => score.isCovered && score.percentage > 0).slice(0, 3)

  if (top.length === 0) {
    return `${dimensionName}暂时没有明显高分倾向，可以在第二阶段继续补题后再看。`
  }

  const names = top.map((score) => score.school.shortName).join('、')
  const definitions = top.map((score) => score.school.profile.definition).join(' ')

  return `${dimensionName}里较突出的倾向是${names}。${definitions}`
}

const buildProfile = (
  dimensionResults: DimensionResult[],
  schoolScoresById: Record<SchoolId, SchoolScore>,
) => {
  const coreParts = dimensionResults
    .map((dimensionResult) => {
      const first = dimensionResult.topSchools[0]
      if (!first || !first.isCovered || first.percentage === 0) {
        return ''
      }

      return `${first.school.shortName}${profileSuffixByDimension[dimensionResult.dimensionId]}`
    })
    .filter(Boolean)

  const correctionParts = correctionSchoolIds
    .map((schoolId) => schoolScoresById[schoolId])
    .filter((score) => score.percentage >= 45)
    .map((score) => score.school.shortName)

  const coreText = coreParts.length > 0 ? coreParts.join(' + ') : '暂未形成明显倾向'
  const correctionText =
    correctionParts.length > 0 ? `，并带有${correctionParts.join('、')}的纠偏视角` : ''

  return `你的配置接近：${coreText}${correctionText}。`
}

const buildCorrectionModules = (
  schoolScoresById: Record<SchoolId, SchoolScore>,
): CorrectionModuleResult[] =>
  correctionSchoolIds.map((id) => {
    const score = schoolScoresById[id]
    const label = id === 'psychoanalytic_method' ? '精神分析式追问' : '批判理论式警惕'
    const influence =
      score.percentage >= 70
        ? `${label}在你的结果中很突出，可能会明显影响你理解冲动、理由和价值语言的方式。`
        : score.percentage >= 45
          ? `${label}会作为一种提醒出现，帮助你不把第一层理由或流行标准看成最终答案。`
          : `${label}在本次结果中不是主导项，但仍可作为阅读结果时的纠偏问题。`

    return {
      id,
      label,
      score,
      influence,
    }
  })

const buildFrictions = (topScores: SchoolScore[]) => {
  const frictions: FrictionResult[] = []
  const added = new Set<string>()

  topScores.forEach((score) => {
    score.school.profile.frictions.forEach((targetId) => {
      const key = `${score.school.id}:${targetId}` as `${SchoolId}:${SchoolId}`
      const reverseKey = `${targetId}:${score.school.id}` as `${SchoolId}:${SchoolId}`
      const uniqueKey = [score.school.id, targetId].sort().join(':')

      if (added.has(uniqueKey) || frictions.length >= 6) {
        return
      }

      added.add(uniqueKey)
      frictions.push({
        source: score.school,
        target: schoolById[targetId],
        reason:
          frictionReasons[key] ??
          frictionReasons[reverseKey] ??
          `${score.school.shortName}关注的重点，可能和${schoolById[targetId].shortName}重视的节奏、证据或关系责任不同。`,
      })
    })
  })

  return frictions
}

const buildShortSummary = (
  profile: string,
  dimensionResults: DimensionResult[],
  correctionModules: CorrectionModuleResult[],
) => {
  const dimensionText = dimensionResults
    .map((result) => `${result.dimensionName.replace(' / ', '/')}:${result.topSchools[0]?.school.shortName ?? '未明'}`)
    .join('，')
  const correctionText = correctionModules
    .map((module) => `${module.label}${module.score.percentage}%`)
    .join('，')
  const correctionSentence = correctionText ? `纠偏模块：${correctionText}。` : ''
  const summary = `${profile} 五个维度最高项为：${dimensionText}。${correctionSentence}结果只表示思想倾向组合，不是科学心理测量或高低排名。`

  return summary.length > 250 ? `${summary.slice(0, 247)}...` : summary
}

export const calculateResults = (answers: AnswerMap): ScoringResult => {
  const scoreState = new Map<
    SchoolId,
    {
      rawScore: number
      minPossible: number
      maxPossible: number
    }
  >()

  schools.forEach((school) => {
    scoreState.set(school.id, {
      rawScore: 0,
      minPossible: 0,
      maxPossible: 0,
    })
  })

  questions.forEach((question) => {
    schools.forEach((school) => {
      const optionScores = question.options.map((option) => scoreOptionForSchool(option, school.id))
      const state = scoreState.get(school.id)

      if (!state) {
        return
      }

      state.minPossible += Math.min(0, ...optionScores)
      state.maxPossible += Math.max(0, ...optionScores)
    })

    const selectedOption = getSelectedOption(question, answers)
    if (!selectedOption) {
      return
    }

    selectedOption.weights.forEach((weight) => {
      const state = scoreState.get(weight.school)
      if (!state) {
        return
      }

      state.rawScore += weight.weight
    })
  })

  const schoolScores = schools.map<SchoolScore>((school) => {
    const state = scoreState.get(school.id)
    const rawScore = state?.rawScore ?? 0
    const minPossible = state?.minPossible ?? 0
    const maxPossible = state?.maxPossible ?? 0
    const possibleRange = maxPossible - minPossible
    const percentage =
      possibleRange > 0 ? clampPercent(((rawScore - minPossible) / possibleRange) * 100) : 0

    return {
      school,
      rawScore,
      minPossible,
      maxPossible,
      percentage,
      isCovered: maxPossible > 0 || minPossible < 0,
    }
  })

  const schoolScoresById = Object.fromEntries(
    schoolScores.map((score) => [score.school.id, score]),
  ) as Record<SchoolId, SchoolScore>

  const dimensionResults = dimensions.map<DimensionResult>((dimension) => {
    const allSchools = sortScores(
      schoolScores.filter((score) => schoolById[score.school.id].dimension === dimension.id),
    )
    const topSchools = allSchools.slice(0, 3)

    return {
      dimensionId: dimension.id,
      dimensionName: dimension.name,
      description: dimension.description,
      summary: buildDimensionSummary(dimension.name, topSchools),
      topSchools,
      allSchools,
    }
  })

  const globalTopSchools = sortScores(schoolScores)
    .filter((score) => score.isCovered && score.percentage > 0)
    .slice(0, 5)
  const profile = buildProfile(dimensionResults, schoolScoresById)
  const correctionModules = buildCorrectionModules(schoolScoresById).filter(
    (module) => module.score.percentage >= 45,
  )
  const seenInsightSchools = new Set<SchoolId>()
  const highScoresForInsights = dimensionResults
    .flatMap((dimensionResult) => dimensionResult.topSchools.slice(0, 2))
    .filter((score) => {
      if (!score.isCovered || score.percentage <= 0 || seenInsightSchools.has(score.school.id)) {
        return false
      }

      seenInsightSchools.add(score.school.id)
      return true
    })

  const strengths = uniqueLimit(
    highScoresForInsights.flatMap((score) => score.school.profile.strengths),
    6,
  )
  const blindspots = uniqueLimit(
    highScoresForInsights.flatMap((score) => score.school.profile.blindspots),
    6,
  )
  const communicationStyles = uniqueLimit(
    highScoresForInsights.flatMap((score) => score.school.profile.fit),
    6,
  )
  const frictions = buildFrictions(highScoresForInsights)
  const summaryText = buildShortSummary(profile, dimensionResults, correctionModules)

  return {
    answeredCount: questions.filter((question) => answers[question.id]).length,
    schoolScores,
    dimensionResults,
    globalTopSchools,
    correctionModules,
    strengths,
    blindspots,
    communicationStyles,
    frictions,
    profile,
    summaryText,
  }
}
