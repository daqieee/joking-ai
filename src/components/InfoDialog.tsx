import { ArrowUpRight, Check, FlaskConical, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { MODELS } from '../config/models'
import { ModelMark } from './Brand'

export default function InfoDialog({
  kind,
  modelId,
  onModel,
  onClose,
}: {
  kind: 'lab' | 'help'
  modelId: string
  onModel: (id: string) => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      className={`info-dialog ${kind}-dialog`}
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-heading">
          <span className="dialog-eyebrow">
            <FlaskConical size={14} /> JOKING AI LAB
          </span>
          <button className="icon-button" onClick={onClose} aria-label="关闭弹窗" autoFocus>
            <X size={20} />
          </button>
        </div>
        <h2 id="dialog-title">
          {kind === 'lab' ? '每一种离谱，都有专属模型。' : '三步，开始你的整活之旅。'}
        </h2>
        <p className="dialog-description">
          {kind === 'lab'
            ? `严选 ${MODELS.length} 位不太正经的搭子，总有一位懂你的脑回路。`
            : '不需要注册，也不需要 API Key。带上你的奇思妙想就好。'}
        </p>
        {kind === 'lab' ? (
          <>
            <div className="lab-model-grid">
              {MODELS.map((model) => (
                <article
                  className={`lab-model-card${model.id === modelId ? ' is-selected' : ''}`}
                  key={model.id}
                >
                  <div className="lab-card-top">
                    <ModelMark model={model} />
                    <span>{model.tag}</span>
                    {model.id === modelId && <Check size={16} />}
                  </div>
                  <h3>
                    {model.name}
                    <span>{model.version}</span>
                  </h3>
                  <p>{model.description}</p>
                  <div className="lab-card-source">
                    {model.upstream ? (
                      <>
                        <a
                          href={model.upstream.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`查看 ${model.name} 原项目（新标签页）`}
                        >
                          原项目 <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                        <span>上游 · {model.upstream.license}</span>
                      </>
                    ) : (
                      <span>本站原创 · MITNC-1.0（权重 MIT）</span>
                    )}
                  </div>
                  <button
                    className="lab-card-cta"
                    type="button"
                    aria-label={`${model.name}：${model.id === modelId ? '当前搭子' : '和 TA 聊聊'}`}
                    onClick={() => {
                      onModel(model.id)
                      onClose()
                    }}
                  >
                    {model.id === modelId ? '当前搭子' : '和 TA 聊聊'}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
            <p className="dialog-note">
              前六档在本地演出。选择拟真并发送消息，浏览器会下载并运行权重。 TeapotGPT 和 Gemini 4
              Og 使用本站手写的微型 GGUF。Acedia、小鱼和猫猫适合用英文聊天。
            </p>
          </>
        ) : (
          <>
            <ol className="help-steps">
              <li>
                <span>01</span>
                <div>
                  <h3>挑一个搭子</h3>
                  <p>
                    在输入区右下角选择搭子。试试找茶壶煮咖啡，或请 Gemini 4 Og 修个
                    Bug。模型实验室里能查看每款模型的玩法和来源。
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>调一点强度</h3>
                  <p>
                    前六档会分阶段演出。试试把 Gemini 4 Og
                    从「签收」调到「宇宙热寂」，看看一张回执要走多少道手续。第七档「拟真」会在浏览器运行
                    GGUF 或 ONNX 权重。
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>把话题抛过来</h3>
                  <p>
                    输入消息后按 Enter 发送，Shift + Enter
                    换行。也可以点击首页灵感卡片，获得一个开场白。
                  </p>
                </div>
              </li>
            </ol>
            <div className="privacy-note">
              <strong>你的脑洞，留在你的设备。</strong>
              <p>
                聊天记录仅保存在当前浏览器，最多保留 50 段对话、每段 100
                条消息。清除浏览器数据会删除记录，暂不支持跨设备同步。生成时可以点击停止；切换或新建对话也会停止当前生成。
              </p>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
