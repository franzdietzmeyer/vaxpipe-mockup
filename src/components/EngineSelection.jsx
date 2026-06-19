const ENGINES = [
  {
    id: 'AlphaFold',
    badge: 'Recommended',
    org: 'Google DeepMind / EMBL-EBI',
    desc: 'State-of-the-art accuracy for single-chain and multimer prediction. Gold standard for vaccine antigen modelling.',
    accuracy: 95,
    speed: 60,
    color: 'blue',
  },
  {
    id: 'ChaiAI',
    badge: 'New',
    org: 'Chai Discovery',
    desc: 'Foundation model trained on all molecular modalities. Excellent for antibody–antigen complex prediction.',
    accuracy: 90,
    speed: 75,
    color: 'violet',
  },
  {
    id: 'RosettaFold',
    badge: null,
    org: 'Baker Lab · UW',
    desc: 'Deep-learning network combining multiple sequence alignments and distance predictions for robust fold detection.',
    accuracy: 85,
    speed: 55,
    color: 'emerald',
  },
  {
    id: 'Boltz',
    badge: 'Fast',
    org: 'MIT CSAIL',
    desc: 'Lightweight diffusion-based model optimised for high-throughput screening of large variant libraries.',
    accuracy: 78,
    speed: 95,
    color: 'amber',
  },
]

const COLOR_MAP = {
  blue: {
    border: 'border-slate-300',
    bg: 'bg-slate-50',
    badge: 'bg-slate-100 text-slate-700',
    bar: 'bg-slate-500',
    ring: 'ring-2 ring-offset-2',
    dot: '',
  },
  violet: {
    border: 'border-slate-300',
    bg: 'bg-slate-50',
    badge: 'bg-slate-100 text-slate-700',
    bar: 'bg-slate-500',
    ring: 'ring-2 ring-offset-2',
    dot: '',
  },
  emerald: {
    border: 'border-slate-300',
    bg: 'bg-slate-50',
    badge: 'bg-slate-100 text-slate-700',
    bar: 'bg-slate-500',
    ring: 'ring-2 ring-offset-2',
    dot: '',
  },
  amber: {
    border: 'border-slate-300',
    bg: 'bg-slate-50',
    badge: 'bg-slate-100 text-slate-700',
    bar: 'bg-slate-500',
    ring: 'ring-2 ring-offset-2',
    dot: '',
  },
}

function MiniBar({ value, colorClass }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs text-slate-500 w-7 text-right">{value}%</span>
    </div>
  )
}

export default function EngineSelection({ engine, setEngine, onNext, onBack }) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Select Prediction Engine</h2>
        <p className="text-slate-500 text-sm">
          Choose the structure prediction model to use for this run. AlphaFold is selected by default.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {ENGINES.map((e) => {
          const c = COLOR_MAP[e.color]
          const selected = engine === e.id
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => setEngine(e.id)}
              className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
                selected
                  ? `${c.border} ${c.bg} ${c.ring}`
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
              }`}
              style={selected ? {'--tw-ring-color': '#00244F'} : {}}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${selected ? 'bg-slate-300' : 'bg-slate-300'} transition-colors`} style={selected ? {backgroundColor: '#00244F'} : {}} />
                    <span className="font-bold text-slate-900 text-base">{e.id}</span>
                  </div>
                  <span className="text-xs text-slate-500">{e.org}</span>
                </div>
                {e.badge && (
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>
                    {e.badge}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">{e.desc}</p>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="w-16 shrink-0">Accuracy</span>
                  <MiniBar value={e.accuracy} colorClass={c.bar} />
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="w-16 shrink-0">Speed</span>
                  <MiniBar value={e.speed} colorClass={c.bar} />
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between bg-white rounded-xl border border-slate-200 px-5 py-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2.5 text-slate-600 hover:text-slate-700 hover:bg-slate-50 rounded-xl font-medium text-sm transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </button>
          <div className="text-sm text-slate-600">
            Selected: <span className="font-semibold text-slate-900">{engine}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-6 py-2.5 text-white rounded-xl font-semibold text-sm shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
          style={{backgroundColor: '#00244F'}}
        >
          Run Prediction
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
