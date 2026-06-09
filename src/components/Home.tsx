import { dimensions } from '../data/schools'
import { questions } from '../data/questions'

interface HomeProps {
  onStart: () => void
}

export function Home({ onStart }: HomeProps) {
  return (
    <section className="home-page page-section">
      <div className="eyebrow">60 题 · 多维度 · 本地计分</div>
      <div className="hero-layout">
        <div className="hero-copy">
          <h1>思想倾向测试</h1>
          <p className="lead">
            通过一组生活化情境，了解你在做决定、沟通表达、价值判断、自我理解和信息判断上的常见偏好。结果会以多维度组合呈现，而不是生成单一人格类型。
          </p>
          <div className="hero-actions">
            <button type="button" className="primary-button" onClick={onStart}>
              开始测试
            </button>
            <span className="muted-text">{questions.length} 道题，约 10 到 15 分钟</span>
          </div>
        </div>

        <aside className="notice-panel" aria-label="测试说明">
          <h2>开始前请注意</h2>
          <p>
            这不是科学心理测量，也不是临床诊断。分数只表示你在这组题目中更常选择的判断方式，不代表能力、成熟度或价值高低。
          </p>
          <p>
            题目没有标准答案。请尽量按真实反应作答，不必选择看起来更正确、更理性或更好听的选项。
          </p>
        </aside>
      </div>

      <section className="dimension-grid" aria-label="测试维度">
        {dimensions.map((dimension) => (
          <article className="info-card" key={dimension.id}>
            <span className="card-kicker">{dimension.shortName}</span>
            <h2>{dimension.name}</h2>
            <p>{dimension.description}</p>
          </article>
        ))}
      </section>
    </section>
  )
}
