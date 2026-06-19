import { useEffect, useState } from 'react'

const STEPS = [
  'Fetching sequence alignments (MSA)…',
  'Building initial residue graph…',
  'Running neural network pass 1 / 3…',
  'Running neural network pass 2 / 3…',
  'Running neural network pass 3 / 3…',
  'Refining atomic coordinates…',
  'Computing pLDDT confidence scores…',
  'Generating 3D structure output…',
]

export default function StructureLoading({ engine, onComplete, onBack }) {
  const [elapsed, setElapsed] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const total = 10000

  useEffect(() => {
    const start = Date.now()

    const tick = setInterval(() => {
      const ms = Date.now() - start
      setElapsed(Math.min(ms, total))
      const idx = Math.floor((ms / total) * STEPS.length)
      setStepIndex(Math.min(idx, STEPS.length - 1))
    }, 80)

    const done = setTimeout(() => {
      clearInterval(tick)
      onComplete()
    }, total)

    return () => {
      clearInterval(tick)
      clearTimeout(done)
    }
  }, [onComplete])

  const pct = Math.round((elapsed / total) * 100)

  return (
    <div className="flex flex-col items-center justify-center min-h-96 gap-8">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-10 w-full max-w-lg text-center">
        {/* Spinner */}
        <div className="relative w-20 h-20 mx-auto mb-6">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="#e2e8f0" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="34"
              fill="none"
              stroke="#00244F"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 34}`}
              strokeDashoffset={`${2 * Math.PI * 34 * (1 - pct / 100)}`}
              style={{ transition: 'stroke-dashoffset 0.08s linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold" style={{color: '#00244F'}}>{pct}%</span>
          </div>
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-1">
          Running {engine} prediction…
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          Estimating 3D structure from your protein sequence
        </p>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 rounded-full h-2 mb-5 overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, transition: 'width 0.08s linear', backgroundColor: '#00244F' }}
          />
        </div>

        {/* Current step */}
        <div className="bg-slate-50 rounded-lg px-4 py-2.5 text-xs font-mono text-slate-600 text-left flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full animate-pulse shrink-0" style={{backgroundColor: '#FF5F58'}} />
          {STEPS[stepIndex]}
        </div>
      </div>

      {/* Step log */}
      <div className="w-full max-w-lg space-y-1">
        {STEPS.slice(0, stepIndex + 1).map((step, i) => (
          <div key={i} className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg transition-all ${
            i < stepIndex ? 'text-slate-500' : 'font-medium'
          }`} style={i === stepIndex ? {color: '#00244F'} : {}}>
            <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0 ${
              i < stepIndex ? 'bg-slate-100 text-slate-600' : 'bg-slate-100'
            }`} style={i === stepIndex ? {color: '#00244F'} : {}}>
              {i < stepIndex ? '✓' : '›'}
            </span>
            {step}
          </div>
        ))}
      </div>

      {/* Cancel button */}
      <div className="w-full max-w-lg flex justify-center">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2.5 text-slate-600 hover:text-slate-700 hover:bg-slate-50 rounded-xl font-medium text-sm transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Cancel & Go Back
        </button>
      </div>
    </div>
  )
}
