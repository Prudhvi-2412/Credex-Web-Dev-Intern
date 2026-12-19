import { useEffect, useMemo, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, CircleHelp, Plus, Sparkles, Trash2, Zap } from 'lucide-react'
import { models, providers } from './catalog'
import { currentModel, formatMoney, lineCost, totalCost } from './costEngine'
import type { QualityRequirement, TaskType, Workload } from './types'

const tasks: TaskType[] = ['Chat', 'Classification / extraction', 'Summarisation', 'Code generation', 'RAG / Q&A', 'Agentic / multi-step']
const qualities: QualityRequirement[] = ['Must stay frontier', 'Good enough is fine', 'Cheapest that works']
const initial: Workload[] = [{ id: crypto.randomUUID(), name: 'Customer support assistant', provider: 'OpenAI', model: 'openai-frontier', requests: 40000, inputTokens: 1800, outputTokens: 350, task: 'Chat', quality: 'Good enough is fine', repeatedPrefix: 40, batchShare: 0 }]

function App() {
  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    try { const saved = localStorage.getItem('meterline-workloads'); return saved ? JSON.parse(saved) as Workload[] : initial }
    catch { return initial }
  })
  const [intake, setIntake] = useState('')
  useEffect(() => localStorage.setItem('meterline-workloads', JSON.stringify(workloads)), [workloads])

  const currentSpend = useMemo(() => totalCost(workloads), [workloads])
  const suggestedSpend = useMemo(() => workloads.reduce((sum, item) => {
    const alternatives = models.filter((model) => model.provider === item.provider && model.tier !== 'Frontier')
    const cheapest = alternatives.sort((a, b) => lineCost(item, a) - lineCost(item, b))[0]
    return sum + lineCost(item, cheapest ?? currentModel(item))
  }, 0), [workloads])
  const savings = Math.max(0, currentSpend - suggestedSpend)
  const update = (id: string, patch: Partial<Workload>) => setWorkloads((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item))
  const add = () => setWorkloads((items) => [...items, { ...initial[0], id: crypto.randomUUID(), name: 'New workload', model: 'openai-balanced' }])

  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#top"><span className="brand-mark"><Zap size={17} fill="currentColor" /></span>meterline<span className="brand-dot">.</span></a><span className="top-note">LLM COST OPTIMIZER <span className="live-dot" /> BETA</span><a className="top-link" href="#how">How it works <ArrowUpRight size={14} /></a></header>
    <main id="top">
      <section className="hero"><div className="eyebrow"><span /> YOUR AI BILL, DECODED</div><h1>Make your AI spend<br /><span>work harder.</span></h1><p className="hero-copy">Find the right models and pricing levers for every workload.<br className="desktop-break" /> See what you could save before changing a thing.</p><div className="trust-line"><span><i>✓</i> No account needed</span><span><i>✓</i> Your inputs stay in this browser</span><span><i>✓</i> Takes about 2 minutes</span></div></section>
      <section className="workspace">
        <div className="section-heading"><div><div className="step-label"><span>01</span> YOUR WORKLOADS</div><h2>What are you running?</h2><p>Add a line for each distinct workload you want to optimize.</p></div><button className="button button-outline" onClick={add}><Plus size={16} /> Add workload</button></div>
        <div className="intake-card"><div className="intake-icon"><Sparkles size={18} /></div><div className="intake-content"><div className="intake-title">Describe it in plain English <span className="soon">AI INTAKE · COMING NEXT</span></div><p>Tell us what your team runs. We’ll help estimate the tokens and structure the workload.</p><div className="intake-row"><input aria-label="Describe your workload" placeholder="e.g. We run a support bot for 40k chats a month…" value={intake} onChange={(event) => setIntake(event.target.value)} /><button className="button button-dark" disabled><Sparkles size={15} /> Structure it</button></div></div></div>
        <div className="workload-list">{workloads.map((item, index) => <article className="workload-card" key={item.id}><div className="card-top"><div className="workload-title"><span className="line-number">0{index + 1}</span><input className="name-input" aria-label="Workload name" value={item.name} onChange={(event) => update(item.id, { name: event.target.value })} /></div><button className="icon-button" aria-label={`Remove ${item.name}`} onClick={() => setWorkloads((items) => items.filter((line) => line.id !== item.id))} disabled={workloads.length < 2}><Trash2 size={16} /></button></div>
          <div className="field-grid"><label>Provider<select value={item.provider} onChange={(event) => { const provider = event.target.value; const next = models.find((model) => model.provider === provider)!; update(item.id, { provider, model: next.id }) }}>{providers.map((provider) => <option key={provider}>{provider}</option>)}</select></label><label>Current model<select value={item.model} onChange={(event) => update(item.id, { model: event.target.value })}>{models.filter((model) => model.provider === item.provider).map((model) => <option value={model.id} key={model.id}>{model.name}</option>)}</select></label><label>Requests / month<div className="input-unit"><input type="number" min="0" value={item.requests} onChange={(event) => update(item.id, { requests: Number(event.target.value) })} /><span>req</span></div></label><label>Avg input tokens<div className="input-unit"><input type="number" min="0" value={item.inputTokens} onChange={(event) => update(item.id, { inputTokens: Number(event.target.value) })} /><span>tok</span></div></label><label>Avg output tokens<div className="input-unit"><input type="number" min="0" value={item.outputTokens} onChange={(event) => update(item.id, { outputTokens: Number(event.target.value) })} /><span>tok</span></div></label><label>Task type<select value={item.task} onChange={(event) => update(item.id, { task: event.target.value as TaskType })}>{tasks.map((task) => <option key={task}>{task}</option>)}</select></label><label>Quality requirement<select value={item.quality} onChange={(event) => update(item.id, { quality: event.target.value as QualityRequirement })}>{qualities.map((quality) => <option key={quality}>{quality}</option>)}</select></label><label>Repeated prompt prefix <div className="input-unit"><input type="number" min="0" max="100" value={item.repeatedPrefix} onChange={(event) => update(item.id, { repeatedPrefix: Number(event.target.value) })} /><span>%</span></div></label><label>Can wait up to 24 hours <div className="input-unit"><input type="number" min="0" max="100" value={item.batchShare} onChange={(event) => update(item.id, { batchShare: Number(event.target.value) })} /><span>%</span></div></label></div>
          <div className="line-summary"><span>ESTIMATED CURRENT COST</span><strong>{formatMoney(lineCost(item, currentModel(item)))}/mo</strong><span className="model-tag">{currentModel(item).tier}</span></div>
        </article>)}</div>
        <section className="results-card"><div className="results-main"><div className="step-label"><span>02</span> YOUR FIRST LOOK</div><h2>There may be room to save.</h2><p>A quick estimate based on a smaller model from the same provider. A complete analysis will account for quality, caching, batch, and routing.</p><div className="estimate-note"><CircleHelp size={15} /> Preview estimate only. Model prices and quality tiers need verification before launch.</div></div><div className="savings-box"><span>ESTIMATED MONTHLY SAVINGS</span><strong>{formatMoney(savings)}</strong><small>{formatMoney(savings * 12)} annualized</small><div className="savings-divider" /><div className="spend-row"><span>Current spend</span><b>{formatMoney(currentSpend)}</b></div><div className="spend-row"><span>Same-provider estimate</span><b>{formatMoney(suggestedSpend)}</b></div><div className="savings-bar"><span style={{ width: `${currentSpend ? Math.min(100, savings / currentSpend * 100) : 0}%` }} /></div><span className="bar-caption"><ArrowDownRight size={13} /> preliminary estimate</span></div></section>
        <div className="next-note" id="how"><span className="number-badge">03</span><div><strong>Next: an explainable, shareable report</strong><p>We’ll add verified pricing, evidence-backed model tiers, and savings by lever before making recommendations.</p></div></div>
      </section>
    </main>
    <footer><a className="brand footer-brand" href="#top"><span className="brand-mark"><Zap size={14} fill="currentColor" /></span>meterline<span className="brand-dot">.</span></a><span>Estimate thoughtfully. Spend intentionally.</span><span>Built for teams shipping with AI.</span></footer>
  </div>
}

export default App
