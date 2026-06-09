export type DimensionId =
  | 'methodology'
  | 'language'
  | 'ethics'
  | 'subject'
  | 'epistemology'

export type SchoolId =
  | 'pragmatic_method'
  | 'intuitive_romantic'
  | 'aristotelian_phronesis'
  | 'confucian_practice'
  | 'daoist_wuwei'
  | 'psychoanalytic_method'
  | 'critical_theory_method'
  | 'analytic_clarification'
  | 'phenomenology'
  | 'hermeneutics'
  | 'narrativism'
  | 'pragmatics_rhetoric'
  | 'kantian_ethics'
  | 'utilitarian_ethics'
  | 'virtue_ethics'
  | 'care_ethics'
  | 'confucian_ethics'
  | 'nietzschean_creation'
  | 'existentialism'
  | 'essentialism'
  | 'buddhist_no_self'
  | 'stoicism'
  | 'hegelian_recognition'
  | 'confucian_role_subject'
  | 'realism_truth_first'
  | 'pragmatic_epistemology'
  | 'skepticism'
  | 'constructivism'
  | 'comforting_narrative'
  | 'strategic_not_knowing'

export interface Dimension {
  id: DimensionId
  name: string
  shortName: string
  description: string
}

export interface SchoolProfile {
  definition: string
  why: string
  strengths: string[]
  blindspots: string[]
  fit: string[]
  frictions: SchoolId[]
}

export interface School {
  id: SchoolId
  dimension: DimensionId
  name: string
  shortName: string
  description: string
  profile: SchoolProfile
}

export interface AnswerWeight {
  school: SchoolId
  weight: number
}

export interface AnswerOption {
  id: string
  label: string
  description?: string
  weights: AnswerWeight[]
}

export type QuestionType =
  | 'single'
  | 'likert'
  | 'forced_choice'
  | 'multi_select'
  | 'ranking'

export interface Question {
  id: string
  type: QuestionType
  title: string
  prompt: string
  dimensionFocus: DimensionId[]
  options: AnswerOption[]
}
