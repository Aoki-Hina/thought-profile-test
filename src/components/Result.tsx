import { useMemo, useState } from 'react'
import { calculateResults } from '../lib/scoring'
import type { AnswerMap } from '../data/questions'

interface ResultProps {
  answers: AnswerMap
  onRestart: () => void
  onBack: () => void
}

const copyText = async (text: string) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textArea = document.createElement('textarea')
  textArea.value = text
  textArea.setAttribute('readonly', 'true')
  textArea.style.position = 'fixed'
  textArea.style.left = '-9999px'
  document.body.appendChild(textArea)
  textArea.select()
  document.execCommand('copy')
  document.body.removeChild(textArea)
}

export function Result({ answers, onRestart, onBack }: ResultProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const result = useMemo(() => calculateResults(answers), [answers])

  const handleCopy = async () => {
    try {
      await copyText(result.summaryText)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 1800)
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <section className="result-page page-section">
      <header className="result-hero">
        <div>
          <div className="eyebrow">结果草图 · 已答 {result.answeredCount} 题</div>
          <h1>你的思想倾向配置</h1>
          <p className="profile-text">{result.profile}</p>
        </div>
        <div className="result-actions">
          <button type="button" className="secondary-button" onClick={onBack}>
            返回修改
          </button>
          <button type="button" className="secondary-button" onClick={handleCopy}>
            {copyState === 'copied'
              ? '已复制'
              : copyState === 'failed'
                ? '复制失败'
                : '复制分享摘要'}
          </button>
          <button type="button" className="primary-button" onClick={onRestart}>
            重新测试
          </button>
        </div>
      </header>

      <section className="summary-panel">
        <h2>总体画像</h2>
        <p>
          这不是单一人格类型，也不是高低排名。结果只说明在本次题库中，你更常把哪些思想工具带入方法、语言、道德、主体性和认识判断里。
          一个人也可能在科研、工作、亲密关系和日常生活中采用不同配置。
        </p>
        <div className="share-box">
          <span className="card-kicker">分享用短摘要</span>
          <p>{result.summaryText}</p>
        </div>
      </section>

      <section className="dimension-results" aria-label="五大维度学派百分比">
        <h2>五大维度学派百分比</h2>
        <p className="section-intro">
          每个维度内部按归一化百分比排序。分数表示你在本维度题目中更常调用哪类判断方式，不表示学派之间的高低。
        </p>
        <div className="score-groups">
          {result.dimensionResults.map((dimensionResult) => (
            <article className="score-group" key={dimensionResult.dimensionId}>
              <div className="score-group-header">
                <div>
                  <span className="card-kicker">{dimensionResult.dimensionName}</span>
                  <h3>
                    最高倾向：
                    {dimensionResult.topSchools
                      .map((score) => score.school.shortName)
                      .slice(0, 3)
                      .join(' / ')}
                  </h3>
                </div>
                <p>{dimensionResult.summary}</p>
              </div>
              <div className="bar-list">
                {dimensionResult.allSchools.map((score) => (
                  <div className="bar-item" key={score.school.id}>
                    <div className="bar-meta">
                      <span>{score.school.name}</span>
                      <strong>{score.percentage}%</strong>
                    </div>
                    <div className="bar-track" aria-hidden="true">
                      <div className="bar-fill" style={{ width: `${score.percentage}%` }} />
                    </div>
                    <p>{score.school.description}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {result.correctionModules.length > 0 && (
        <section className="correction-section" aria-label="纠偏模块">
          <h2>结果中的纠偏倾向</h2>
          <div className="correction-grid">
            {result.correctionModules.map((module) => (
              <article className="info-card" key={module.id}>
                <span className="card-kicker">{module.label}</span>
                <h3>{module.score.percentage}%</h3>
                <div className="bar-track" aria-hidden="true">
                  <div className="bar-fill" style={{ width: `${module.score.percentage}%` }} />
                </div>
                <p>{module.score.school.profile.definition}</p>
                <p>{module.influence}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="insight-grid" aria-label="结果解释">
        <article className="insight-panel">
          <h2>可能优势</h2>
          <ul>
            {result.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="insight-panel">
          <h2>可能盲点</h2>
          <ul>
            {result.blindspots.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="insight-panel">
          <h2>可能喜欢的沟通 / 学习方式</h2>
          <ul>
            {result.communicationStyles.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="insight-panel">
          <h2>可能发生摩擦的倾向</h2>
          <ul>
            {result.frictions.map((friction) => (
              <li key={`${friction.source.id}-${friction.target.id}`}>
                <strong>{friction.source.shortName}</strong> 和偏{' '}
                <strong>{friction.target.shortName}</strong> 的人可能摩擦：{friction.reason}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="disclaimer">
        <h2>阅读方式</h2>
        <p>
          这是一份思想倾向和自我理解工具，不是科学心理测量、临床诊断或稳定人格标签。分数高不代表更高级，只表示你在这些题目中更常调用相应的判断方式。
          请把它当作讨论入口，而不是给自己或别人下定论。
        </p>
      </section>
    </section>
  )
}
