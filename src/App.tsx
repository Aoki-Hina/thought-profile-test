import { useMemo, useState } from 'react'
import { Home } from './components/Home'
import { Quiz } from './components/Quiz'
import { Result } from './components/Result'
import { questions, type AnswerMap } from './data/questions'

type View = 'home' | 'quiz' | 'result'

function App() {
  const [view, setView] = useState<View>('home')
  const [answers, setAnswers] = useState<AnswerMap>({})

  const answeredCount = useMemo(
    () => questions.filter((question) => answers[question.id]).length,
    [answers],
  )

  const startQuiz = () => {
    setAnswers({})
    setView('quiz')
  }

  const updateAnswer = (questionId: string, optionId: string) => {
    setAnswers((current) => ({
      ...current,
      [questionId]: optionId,
    }))
  }

  return (
    <main className="app-shell">
      {view === 'home' && <Home onStart={startQuiz} />}

      {view === 'quiz' && (
        <Quiz
          answers={answers}
          answeredCount={answeredCount}
          onAnswer={updateAnswer}
          onFinish={() => setView('result')}
          onRestart={startQuiz}
        />
      )}

      {view === 'result' && (
        <Result answers={answers} onRestart={startQuiz} onBack={() => setView('quiz')} />
      )}
    </main>
  )
}

export default App
