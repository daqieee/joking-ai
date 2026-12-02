import { buildLinkedTokenGguf } from './linked-token-gguf.mjs'

await buildLinkedTokenGguf({
  output: new URL('../public/models/joking-og-v1-f32.gguf', import.meta.url),
  name: 'Joking AI Og v1 - handcrafted, untrained',
  description: 'Independent parody by Joking AI. Handwritten weights acknowledge every input.',
  chunks: ['收', '到', '。'],
  check: process.argv.includes('--check'),
})
