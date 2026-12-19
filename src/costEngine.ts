import { models } from './catalog'
import type { ModelPrice, Workload } from './types'

export function lineCost(workload: Workload, model: ModelPrice): number {
  return workload.requests * (
    workload.inputTokens * model.inputPerMillion + workload.outputTokens * model.outputPerMillion
  ) / 1_000_000
}

export function currentModel(workload: Workload): ModelPrice {
  return models.find((model) => model.id === workload.model) ?? models[0]
}

export function totalCost(workloads: Workload[]): number {
  return workloads.reduce((sum, workload) => sum + lineCost(workload, currentModel(workload)), 0)
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value)
}
