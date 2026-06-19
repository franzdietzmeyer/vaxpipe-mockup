import { useEffect, useState } from 'react'

const MODULE_ICONS = [
  // ProteinMPNN — branching network nodes
  <svg key="mpnn" className="w-5 h-5 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 10V11" />
  </svg>,
  // InterfaceDesign — link / binding
  <svg key="iface" className="w-5 h-5 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>,
  // ESM — filter / funnel
  <svg key="esm" className="w-5 h-5 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
  </svg>,
  // ProliNNator — ranked list
  <svg key="prol" className="w-5 h-5 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>,
]

const MODULES = [
  {
    id: 'ProteinMPNN',
    desc: 'Designing sequence variants via message-passing neural network',
    outputs: '500 sequences generated',
  },
  {
    id: 'InterfaceDesign',
    desc: 'Optimising antibody–antigen binding interfaces with Rosetta',
    outputs: '312 interfaces scored',
  },
  {
    id: 'ESM',
    desc: 'Filtering variants by evolutionary plausibility with ESM-2',
    outputs: '204 variants passed filter',
  },
  {
    id: 'ProliNNator',
    desc: 'Ranking immunogen candidates by predicted immunogenicity',
    outputs: '20 final candidates ranked',
  },
]

const TOTAL_MS = 15000
const STEP_MS = TOTAL_MS / MODULES.length

export default function VaxpipeRunning({ onComplete, onBack }) {
  const [elapsed, setElapsed] = useState(0)
  const [completedSteps, setCompletedSteps] = useState([])

  useEffect(() => {
    const start = Date.now()

    const tick = setInterval(() => {
      setElapsed(Math.min(Date.now() - start, TOTAL_MS))
    }, 80)

    const timers = MODULES.map((_, i) =>
      setTimeout(() => setCompletedSteps(prev => [...prev, i]), (i + 1) * STEP_MS)
    )

    const done = setTimeout(() => {
      clearInterval(tick)
      onComplete()
    }, TOTAL_MS)

    return () => {
      clearInterval(tick)
      timers.forEach(clearTimeout)
      clearTimeout(done)
    }
  }, [onComplete])

  const pct = Math.round((elapsed / TOTAL_MS) * 100)
  const activeStep = Math.min(Math.floor(elapsed / STEP_MS), MODULES.length - 1)

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Vaxpipe is running</h2>
            <p className="text-sm text-slate-500 mt-0.5">Sequentially executing design pipeline modules</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold" style={{color: '#00244F'}}>{pct}%</div>
            <div className="text-xs text-slate-400">complete</div>
          </div>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, transition: 'width 0.08s linear', backgroundColor: '#00244F' }}
          />
        </div>

        <div className="flex justify-between text-[10px] text-slate-400 mt-1.5">
          {MODULES.map((m, i) => (
            <span key={m.id} style={{ width: '25%' }} className={i === 0 ? 'text-left' : i === MODULES.length - 1 ? 'text-right' : 'text-center'}>
              {Math.round(((i + 1) / MODULES.length) * 100)}%
            </span>
          ))}
        </div>
      </div>

      {/* Module steps */}
      <div className="flex flex-col gap-3">
        {MODULES.map((mod, i) => {
          const isDone = completedSteps.includes(i)
          const isActive = !isDone && i === activeStep
          const isPending = !isDone && !isActive

          return (
            <div
              key={mod.id}
              className={`rounded-2xl border-2 p-5 transition-all duration-500 ${
                isDone
                  ? 'border-slate-300 bg-slate-50'
                  : isActive
                  ? 'border-slate-300 bg-slate-50 shadow-md'
                  : 'border-slate-200 bg-white opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Status icon */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-lg transition-all ${
                  isDone
                    ? ''
                    : isActive
                    ? ''
                    : 'bg-slate-200'
                }`} style={isDone ? {backgroundColor: '#FF5F58'} : isActive ? {backgroundColor: '#00244F'} : {}}>
                  {isDone ? (
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : isActive ? (
                    <svg className="w-5 h-5 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : (
                    <span className="text-slate-400 text-sm font-bold">{i + 1}</span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className={isDone ? 'text-slate-600' : isActive ? 'text-slate-600' : 'text-slate-400'} style={isDone ? {color: '#FF5F58'} : isActive ? {color: '#00244F'} : {}}>
                        {MODULE_ICONS[i]}
                      </span>
                      <span className={`font-bold text-base ${
                        isDone ? 'text-slate-700' : isActive ? 'text-slate-700' : 'text-slate-500'
                      }`} style={isDone ? {color: '#FF5F58'} : isActive ? {color: '#00244F'} : {}}>
                        {mod.id}
                      </span>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      isDone
                        ? 'bg-slate-100 text-slate-700'
                        : isActive
                        ? 'bg-slate-100 text-slate-700 animate-pulse'
                        : 'bg-slate-100 text-slate-400'
                    }`}>
                      {isDone ? 'Complete' : isActive ? 'Running…' : 'Pending'}
                    </span>
                  </div>

                  <p className={`text-sm mt-1 ${
                    isDone ? 'text-slate-600' : isActive ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                    {mod.desc}
                  </p>

                  {isDone && (
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      {mod.outputs}
                    </div>
                  )}
                </div>
              </div>

              {/* Per-module progress bar when active */}
              {isActive && (
                <div className="mt-4 ml-14">
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${((elapsed % STEP_MS) / STEP_MS) * 100}%`,
                        transition: 'width 0.08s linear',
                        backgroundColor: '#00244F'
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Cancel button */}
      <div className="flex justify-center">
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
