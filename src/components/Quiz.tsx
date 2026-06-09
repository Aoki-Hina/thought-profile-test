import { useMemo, useState } from 'react'
import { dimensionById } from '../data/schools'
import { questions, type AnswerMap } from '../data/questions'
import type { QuestionType } from '../data/types'
import { ProgressBar } from './ProgressBar'

interface QuizProps {
  answers: AnswerMap
  answeredCount: number
  onAnswer: (questionId: string, optionId: string) => void
  onFinish: () => void
  onRestart: () => void
}

const questionTypeLabel: Record<QuestionType, string> = {
  single: '单选场景题',
  likert: 'Likert 量表',
  forced_choice: '强制取舍题',
  multi_select: '多选题',
  ranking: '排序题',
}

export function Quiz({ answers, answeredCount, onAnswer, onFinish, onRestart }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const question = questions[currentIndex]
  const selectedOptionId = answers[question.id]
  const isLastQuestion = currentIndex === questions.length - 1

  const focusLabels = useMemo(
    () => question.dimensionFocus.map((id) => dimensionById[id].shortName),
    [question.dimensionFocus],
  )

  const goNext = () => {
    if (!selectedOptionId) {
      return
    }

    if (!isLastQuestion) {
      setCurrentIndex((index) => index + 1)
      return
    }

    const firstUnansweredIndex = questions.findIndex((item) => !answers[item.id])
    if (firstUnansweredIndex >= 0) {
      setCurrentIndex(firstUnansweredIndex)
      return
    }

    onFinish()
  }

  return (
    <section className="quiz-page page-section">
      <header className="quiz-header">
        <div>
          <div className="eyebrow">第 {currentIndex + 1} 题</div>
        </div>
        <button type="button" className="ghost-button" onClick={onRestart}>
          重新开始
        </button>
      </header>

      <ProgressBar current={answeredCount} total={questions.length} label="已完成" />

      <article className="question-panel">
        <div className="tag-row">
          {focusLabels.map((label) => (
            <span className="tag" key={label}>
              {label}
            </span>
          ))}
          <span className="tag tag-quiet">{questionTypeLabel[question.type]}</span>
        </div>

        <div className="question-copy">
          <h1 className="question-title">{question.title}</h1>
          <p className="question-prompt">{question.prompt}</p>
        </div>

        <div className={question.type === 'likert' ? 'option-list likert-list' : 'option-list'}>
          {question.options.map((option) => {
            const isSelected = selectedOptionId === option.id

            return (
              <button
                type="button"
                className={isSelected ? 'option-button selected' : 'option-button'}
                key={option.id}
                onClick={() => onAnswer(question.id, option.id)}
                aria-pressed={isSelected}
              >
                <span className="option-title">{option.label}</span>
                {option.description && <span className="option-description">{option.description}</span>}
              </button>
            )
          })}
        </div>
      </article>

      <footer className="quiz-controls">
        <button
          type="button"
          className="secondary-button"
          onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
          disabled={currentIndex === 0}
        >
          上一题
        </button>
        <button type="button" className="primary-button" onClick={goNext} disabled={!selectedOptionId}>
          {isLastQuestion ? '查看结果' : '下一题'}
        </button>
      </footer>
    </section>
  )
}
