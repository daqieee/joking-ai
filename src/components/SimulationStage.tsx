import { Bird, Coffee, Dices, Moon, Fish, Cat, ChevronRight } from 'lucide-react'
import type { SimulationStage as Stage } from '../types'

const icons = { pelican: Bird, random: Dices, teapot: Coffee, acedia: Moon, guppy: Fish, miso: Cat }
const scenes = {
  pelican: '鹈鹕骑行模拟',
  random: '数字抽签模拟',
  teapot: '茶壶升温模拟',
  acedia: '摸鱼休假模拟',
  guppy: '鱼缸冒泡模拟',
  miso: '纸箱巡逻模拟',
}

function OganessonScene({ stepCount }: { stepCount: number }) {
  return (
    <div className="stage-scene og-scene">
      <span className="og-tile" role="img" aria-label="118 号元素 Og，Oganesson">
        <span className="og-number">118</span>
        <strong lang="en">Og</strong>
        <span className="og-name" lang="en">
          Oganesson
        </span>
      </span>
      <dl className="og-readout">
        <div>
          <dt>模拟步数</dt>
          <dd>{stepCount}</dd>
        </div>
        <div>
          <dt>反应次数</dt>
          <dd>0</dd>
        </div>
      </dl>
    </div>
  )
}

function StageScene({ stage }: { stage: Stage }) {
  if (stage.kind === 'oganesson') return <OganessonScene stepCount={stage.steps.length} />
  const Icon = icons[stage.kind]
  return (
    <div className="stage-scene" aria-hidden="true">
      <span className="stage-orbit" />
      <span className="stage-character">
        <Icon size={34} strokeWidth={1.4} />
      </span>
      <span className="stage-particles">
        <i />
        <i />
        <i />
      </span>
      <span className="stage-caption">{scenes[stage.kind]}</span>
    </div>
  )
}

export default function SimulationStage({
  stage,
  active = false,
  clean = false,
}: {
  stage: Stage
  active?: boolean
  clean?: boolean
}) {
  if (clean)
    return (
      <details className="clean-stage" aria-label="模拟演出 · 非真实推理">
        <summary>
          <ChevronRight size={15} aria-hidden="true" />
          <span>{active ? '正在模拟分析' : '已完成模拟分析'}</span>
        </summary>
        <div className="clean-stage-body">
          <p className="clean-stage-note">模拟演出 · 非真实推理 · 强度 {stage.level} / 6</p>
          {stage.steps.map((step, index) => (
            <p key={index}>{step}</p>
          ))}
          <p className="clean-stage-note">以上为预设娱乐台词，不是模型思维链。</p>
        </div>
      </details>
    )
  return (
    <section
      className={`simulation-stage ${stage.kind} level-${stage.level}${active ? ' is-active' : ''}`}
      data-kind={stage.kind}
      data-level={stage.level}
      aria-label="模拟演出 · 非真实推理"
    >
      <div className="stage-heading">
        <strong>模拟演出 · 非真实推理</strong>
        <span>假装推理 {stage.level} / 6</span>
      </div>
      <StageScene stage={stage} />
      {active ? (
        <ol className="stage-steps">
          {stage.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      ) : (
        <details className="stage-transcript">
          <summary>查看模拟过程 · {stage.steps.length} 个阶段</summary>
          <ol className="stage-steps">
            {stage.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </details>
      )}
      <p className="stage-note">本站预设的娱乐台词与动画，不是模型思维链。</p>
    </section>
  )
}
