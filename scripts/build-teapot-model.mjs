import { buildLinkedTokenGguf } from './linked-token-gguf.mjs'

const chunks = ["418 · I'm a teapot.\n", '我是本站手写权重的小茶壶，', '只负责拒绝煮咖啡。']
export const TEAPOT_RESPONSE = chunks.join('')

await buildLinkedTokenGguf({
  output: new URL('../public/models/joking-teapot-v1-f32.gguf', import.meta.url),
  name: 'Joking AI Teapot v1 - handcrafted, untrained',
  description:
    'Independent Joking AI toy. Handwritten deterministic weights, no training, no general reasoning. Not an upstream TeapotGPT checkpoint.',
  chunks,
  check: process.argv.includes('--check'),
})
