import type { ModelPrice } from './types'

// Initial catalog uses illustrative values until every model is checked against its official pricing page.
// Do not present these as verified prices in a public release.
export const models: ModelPrice[] = [
  { id: 'openai-frontier', provider: 'OpenAI', name: 'GPT-4.1', tier: 'Frontier', inputPerMillion: 2, outputPerMillion: 8 },
  { id: 'openai-balanced', provider: 'OpenAI', name: 'GPT-4.1 mini', tier: 'Balanced', inputPerMillion: 0.4, outputPerMillion: 1.6 },
  { id: 'openai-small', provider: 'OpenAI', name: 'GPT-4.1 nano', tier: 'Small', inputPerMillion: 0.1, outputPerMillion: 0.4 },
  { id: 'anthropic-frontier', provider: 'Anthropic', name: 'Claude Sonnet', tier: 'Frontier', inputPerMillion: 3, outputPerMillion: 15 },
  { id: 'anthropic-balanced', provider: 'Anthropic', name: 'Claude Haiku', tier: 'Balanced', inputPerMillion: 0.8, outputPerMillion: 4 },
  { id: 'google-frontier', provider: 'Google', name: 'Gemini Pro', tier: 'Frontier', inputPerMillion: 1.25, outputPerMillion: 5 },
  { id: 'google-balanced', provider: 'Google', name: 'Gemini Flash', tier: 'Balanced', inputPerMillion: 0.1, outputPerMillion: 0.4 },
  { id: 'mistral-frontier', provider: 'Mistral', name: 'Mistral Large', tier: 'Frontier', inputPerMillion: 2, outputPerMillion: 6 },
  { id: 'deepseek-frontier', provider: 'DeepSeek', name: 'DeepSeek Chat', tier: 'Balanced', inputPerMillion: 0.27, outputPerMillion: 1.1 },
  { id: 'groq-small', provider: 'Groq', name: 'Llama hosted on Groq', tier: 'Small', inputPerMillion: 0.15, outputPerMillion: 0.3 },
]

export const providers = [...new Set(models.map((model) => model.provider))]
