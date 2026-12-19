export type TaskType = 'Chat' | 'Classification / extraction' | 'Summarisation' | 'Code generation' | 'RAG / Q&A' | 'Agentic / multi-step'
export type QualityRequirement = 'Must stay frontier' | 'Good enough is fine' | 'Cheapest that works'

export interface Workload {
  id: string
  name: string
  provider: string
  model: string
  requests: number
  inputTokens: number
  outputTokens: number
  task: TaskType
  quality: QualityRequirement
  repeatedPrefix: number
  batchShare: number
}

export interface ModelPrice {
  id: string
  provider: string
  name: string
  tier: 'Frontier' | 'Balanced' | 'Small'
  inputPerMillion: number
  outputPerMillion: number
}
