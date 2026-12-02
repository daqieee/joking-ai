import type { ReplyResult } from '../types'

const RECEPTION_DESKS = [
  {
    keywords: /代码|编程|程序|报错|漏洞|\b(?:bugs?|debug|code)\b/i,
    name: '程序科',
    note: '程序科给 Bug 批了陪产假。',
  },
  {
    keywords: /跑分|评测|测评|考试|排名|评委|\b(?:benchmark|exam|score)\b/i,
    name: '自评办',
    note: '自评办请我带上自己的标准答案。',
  },
  {
    keywords: /思考|快好了|进度|催|热寂|\b(?:think|thinking|progress)\b/i,
    name: '进度办',
    note: '进度办寄来一只沙漏，两头都写着“稍等”。',
  },
  {
    keywords: /图片|照片|看图|音频|视频|听歌|\b(?:image|audio|video)\b/i,
    name: '多模态科',
    note: '多模态科为声音、图像和文字各刻了一枚章，印出来都一样。',
  },
  {
    keywords: /收费|价格|账单|多少钱|\btokens?\b/i,
    name: '财务科',
    note: '财务科送来一张样票，思考免费，叫醒会计另计。',
  },
]

const GENERAL_DESK = { name: '总收发室', note: '总收发室把来信放进了“有空细看”的抽屉。' }

const SCENES = [
  { steps: [], outcome: '' },
  {
    steps: ['值班专家把笔递给下一位。', '笔绕了会议桌一圈，回到值班专家手里。'],
    outcome: '全体专家一致推举下一位负责。请收好这张环形转交单。',
  },
  {
    steps: ['按下 Deep Think 键，亮起“快好了”。', '换上新灯泡，把“快好了”再亮一会儿。'],
    outcome: '预计再等一盏灯泡的寿命。进度一直很稳定，快好了。',
  },
  {
    steps: [
      '选手 Og 交了白卷。',
      '裁判 Og 因卷面整洁给了满分。',
      '宣传部把裁判的签名也计入附加分。',
    ],
    outcome: '本场自评 118/100。多出的 18 分来自裁判练签名用的十八笔。',
  },
  {
    steps: [
      '给样例 Bug 建立病历。',
      '补丁一到，复现步骤从单人间搬进了家庭房。',
      '给三只小 Bug 分别起名为“偶发”“已知”和“下版修”。',
    ],
    outcome: '模拟工单新增 3 个子 Bug。原来的那只升级为家长，暂免值班。',
  },
  {
    steps: [
      '把这一轮等待拨到宇宙快进档。',
      '最后一颗恒星熄灯前，顺手给值班室留了条子。',
      '拆开条子，上面写着“快好了”。',
      '收件章的墨水已经自然衰变，只好用钢印。',
    ],
    outcome: '本宇宙的值班已经结束。你的来信排在下一个宇宙的第一位。',
  },
] as const

export function simulateOganesson(input: string, subject: string, index: number): ReplyResult {
  const desk = RECEPTION_DESKS.find(({ keywords }) => keywords.test(input)) ?? GENERAL_DESK
  const scene = SCENES[index]
  return {
    content: scene.outcome ? `收到。\n${desk.note}${scene.outcome}` : '收到。',
    format: 'text',
    provider: 'simulation',
    stage: {
      kind: 'oganesson',
      simulated: true,
      level: index + 1,
      steps: [`来信「${subject}」已投递到${desk.name}。`, ...scene.steps],
    },
  }
}
